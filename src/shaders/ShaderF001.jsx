import * as THREE from "three";
import {useEffect, useLayoutEffect, useMemo, useRef} from "react";
import {OUTLINE_CONFIG} from "@/src/lib/constants/outlineConfig";

/**
 * Normal-based (inverted hull) inner lines for skinned meshes.
 *
 *   <skinnedMesh ...>
 *     <InnerOutline thickness={1.5} color="#000000" />
 *   </skinnedMesh>
 *
 * thickness in device pixels, scaled by OUTLINE_CONFIG and by screen height.
 */

// Keep these three identical to the ones in PeOutlines.jsx, otherwise the two
// kinds of lines will have different weights on big/small screens.
const REF_HEIGHT = 1080;
const MIN_PIXEL_SCALE = 0.75;
const MAX_PIXEL_SCALE = 2;

// Average normals of vertices sharing a position, so hard edges don't open gaps
function bakeOutlineNormals(geo) {
  if (geo.getAttribute("outlineNormal")) return;
  if (!geo.getAttribute("normal")) geo.computeVertexNormals();

  const pos = geo.getAttribute("position");
  const nor = geo.getAttribute("normal");
  const count = pos.count;
  const key = (i) =>
    `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;

  const acc = new Map();
  const keys = new Array(count);
  const tmp = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    const k = (keys[i] = key(i));
    let v = acc.get(k);
    if (!v) acc.set(k, (v = new THREE.Vector3()));
    v.add(tmp.fromBufferAttribute(nor, i));
  }

  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const v = acc.get(keys[i]);
    if (v.lengthSq() > 1e-12) tmp.copy(v).normalize();
    else tmp.fromBufferAttribute(nor, i);
    out[i * 3] = tmp.x;
    out[i * 3 + 1] = tmp.y;
    out[i * 3 + 2] = tmp.z;
  }
  geo.setAttribute("outlineNormal", new THREE.BufferAttribute(out, 3));
}

function createHullMaterial() {
  const uniforms = {
    uThickness: {value: 2},
    uPixelScale: {value: 1},
    uResolution: {value: new THREE.Vector2(1, 1)},
    uDistanceScaling: {value: 1},
    uRefDistance: {value: 3},
    uMinScale: {value: 0.3},
    uMaxScale: {value: 1}
  };

  const mat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.BackSide,
    toneMapped: false,
    fog: false
  });

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        /* glsl */ `#include <common>
        uniform float uThickness;
        uniform float uPixelScale;
        uniform vec2 uResolution;
        uniform float uDistanceScaling;
        uniform float uRefDistance;
        uniform float uMinScale;
        uniform float uMaxScale;
        attribute vec3 outlineNormal;`
      )
      .replace(
        "#include <project_vertex>",
        /* glsl */ `#include <project_vertex>
        vec3 oN = ( skinMatrix * vec4( outlineNormal, 0.0 ) ).xyz;

        float px = uThickness * uPixelScale;
        if ( uDistanceScaling > 0.5 ) {
          px *= clamp( uRefDistance / max( -mvPosition.z, 1e-4 ), uMinScale, uMaxScale );
        }

        vec4 clipN = projectionMatrix * vec4( normalize( normalMatrix * oN ), 0.0 );
        vec2 dir = clipN.xy * uResolution;
        float dirLen = length( dir );
        if ( dirLen > 1e-5 ) {
          gl_Position.xy += ( dir / dirLen ) * ( px * 2.0 / uResolution ) * gl_Position.w;
        }`
      );
  };
  mat.customProgramCacheKey = () => "inner-outline";

  return {mat, uniforms};
}

export function ShaderF001({thickness = 1, color = "#000000"}) {
  const anchor = useRef(null);
  const {mat, uniforms} = useMemo(createHullMaterial, []);
  useEffect(() => () => mat.dispose(), [mat]);

  useEffect(() => void mat.color.set(color), [mat, color]);
  useEffect(
    () => void (uniforms.uThickness.value = thickness),
    [uniforms, thickness]
  );
  useLayoutEffect(() => {
    const target = anchor.current.parent;
    if (!target?.isSkinnedMesh) {
      console.warn("<InnerOutline> must be placed inside a <skinnedMesh>");
      return;
    }

    bakeOutlineNormals(target.geometry);

    // hull sharing geometry + skeleton + morphs, so it follows every animation
    const hull = new THREE.SkinnedMesh(target.geometry, mat);
    hull.bindMode = target.bindMode;
    hull.bind(target.skeleton, target.bindMatrix);
    hull.morphTargetInfluences = target.morphTargetInfluences;
    hull.morphTargetDictionary = target.morphTargetDictionary;
    hull.frustumCulled = target.frustumCulled;
    hull.renderOrder = Math.max(target.renderOrder, 0) + 1000;
    hull.castShadow = false;
    hull.receiveShadow = false;
    hull.raycast = () => {};

    // keep in sync with the shared config
    hull.onBeforeRender = (renderer) => {
      // set right before drawing, so it is never the (1, 1) placeholder
      renderer.getDrawingBufferSize(uniforms.uResolution.value);
      // lines grow/shrink with screen height, same as PeOutlines
      uniforms.uPixelScale.value = Math.min(
        Math.max(uniforms.uResolution.value.y / REF_HEIGHT, MIN_PIXEL_SCALE),
        MAX_PIXEL_SCALE
      );
      const c = OUTLINE_CONFIG;
      uniforms.uDistanceScaling.value = c.distanceScaling ? 1 : 0;
      uniforms.uRefDistance.value = c.referenceDistance;
      uniforms.uMinScale.value = c.minScale;
      uniforms.uMaxScale.value = c.maxScale;
    };

    anchor.current.add(hull);
    return () => hull.removeFromParent();
  }, [mat, uniforms]);

  return <group ref={anchor} />;
}
