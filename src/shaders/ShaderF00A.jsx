import {useMemo, useEffect, useLayoutEffect} from "react";
import * as THREE from "three";

// Cel shading as a component you put inside <skinnedMesh>:
//
//   <skinnedMesh geometry={...} skeleton={...}>
//     <ShaderF00A source={nodes["..."].material} />
//     <PostProcessingOutline id={1} />   // must come after ShaderF00A
//   </skinnedMesh>
//
// Give each mesh only one material: no material prop on the mesh, and no
// other material child, or whichever is applied last wins.
//
// Extra props:
//   uvOffset  [x, y]  texture offset (g_uvOffset0.xy)
//   uvScale   [x, y]  texture scale  (g_uvOffset0.zw)
//   celShade  bool    false = flat unlit albedo, no cel ramp
//   softAlpha bool    true = blended transparency instead of a hard cutout

// UV animation: put <UvEmpties nodes={nodes} /> inside the animated group, and
// give each ShaderF00A  uvController={uvFor(nodes, nodes["..."].material)}
export const uvFor = (nodes, material) =>
  nodes[THREE.PropertyBinding.sanitizeNodeName(`UV_${material?.name}`)];

export function UvEmpties({nodes}) {
  return Object.values(nodes)
    .filter((n) => n.name.startsWith("UV_"))
    .map((n) => <primitive key={n.uuid} object={n} />);
}

const TONE_HEADER = /* glsl */ `
uniform vec4 uShadeColor;
uniform float uTonePower;
uniform float uAmbientInfluence;
uniform float uToneDebug;
uniform float uGammaSpace;
uniform float uEdgeSoftness;
uniform float uCelShade;
vec3 f00aToSRGB(vec3 c){ c = max(c, 0.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
vec3 f00aToLinear(vec3 c){ c = max(c, 0.0); return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
`;

const TONE_GLSL = /* glsl */ `
{
  const vec3 LUMA = vec3(0.299, 0.587, 0.114);
  vec3 albedo = diffuseColor.rgb;
  if (uGammaSpace > 0.5) albedo = f00aToSRGB(albedo);

  // The two ramp texels (65,64,65 and 255,255,255)
  vec3 rampShadow = texture2D(gradientMap, vec2(0.25, 0.5)).rgb;
  vec3 rampLit    = texture2D(gradientMap, vec2(0.75, 0.5)).rgb;

  vec3 lit = ambientLightColor;
  vec3 fullLight = ambientLightColor;
  float tone = 1.0;
  float litAmt = 1.0;
  #if NUM_DIR_LIGHTS > 0
    for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
      // Same step as getGradientIrradiance, blended over ~1 pixel
      float d = dot(normal, directionalLights[i].direction);
      float w = max(fwidth(d) * uEdgeSoftness, 1e-4);
      float s = smoothstep(-w, w, d);
      vec3 ramp = mix(rampShadow, rampLit, s);

      lit += ramp * directionalLights[i].color;
      fullLight += directionalLights[i].color;
      if (i == 0) { tone = ramp.r; litAmt = s; }
    }
  #endif

  float norm = max(max(fullLight.r, max(fullLight.g, fullLight.b)), 1e-4);
  lit = clamp(lit / norm, 0.0, 1.0);
  vec3 amb = ambientLightColor / norm;

  float aMax = max(albedo.r, max(albedo.g, albedo.b));
  float aMin = min(albedo.r, min(albedo.g, albedo.b));
  float albedoSat = aMax > 0.0 ? (aMax - aMin) / aMax : 0.0;

  float bMax = max(amb.r, max(amb.g, amb.b));
  float bMin = min(amb.r, min(amb.g, amb.b));
  float ambSat = bMax > 0.0 ? (bMax - bMin) / bMax : 0.0;
  float ambLuma = dot(amb, LUMA);

  float keepMul = clamp(
    max(albedoSat, max(ambLuma, ambSat) * uAmbientInfluence),
    0.0, 1.0
  );

  vec3 mulCol = lit * albedo;
  vec3 powCol = pow(max(lit, vec3(1e-6)), uTonePower * (1.0 - albedo));
  float shadowAmt = dot(albedo, LUMA) != 0.0 ? 1.0 - litAmt : 0.0;

  vec3 col = mix(mix(mulCol, powCol, shadowAmt), mulCol, keepMul);

  vec3 shaded = mix(col, uShadeColor.rgb, uShadeColor.a);
  col = mix(shaded, col, tone);

  if (uGammaSpace > 0.5) col = f00aToLinear(col);
  outgoingLight = col + totalEmissiveRadiance;

  // Cel shading off: flat albedo, no lighting
  if (uCelShade < 0.5) outgoingLight = diffuseColor.rgb + totalEmissiveRadiance;

  if (uToneDebug > 0.5) {
    outgoingLight = mix(vec3(0.0, 0.3, 0.0), vec3(1.0, 0.0, 1.0) * (1.0 - keepMul), shadowAmt);
  }
}
`;

export function ShaderF00A({
  source, // the GLTF material, e.g. nodes["..."].material
  shadeColor = [0, 0, 0, 0], // g_shadeColor (rgb = color, a = blend amount)
  tonePower = 4.0, // exponent, 4 in the original
  ambientInfluence = 1.45, // 1.0 = original; lower = stronger curve
  edgeSoftness = 1.0, // edge width in pixels; 0 = hard (aliased)
  alphaTest = 0.5, // cutout threshold (g_commonParam.x in the game)
  softAlpha = false, // blended transparency: no cutout, no depth write
  uvOffset = [0, 0], // g_uvOffset0.xy
  uvScale = [1, 1], // g_uvOffset0.zw
  uvController, // animated UV_ Empty; overrides uvOffset and uvScale
  celShade = true, // false = flat unlit albedo
  debug = false, // show where the curve applies
  gammaSpace = true // do the tone math in gamma space like the game
}) {
  const material = useMemo(() => {
    const data = new Uint8Array([65, 64, 65, 255, 255, 255, 255, 255]);
    const gradientMap = new THREE.DataTexture(data, 2, 1, THREE.RGBAFormat);
    gradientMap.magFilter = THREE.NearestFilter;
    gradientMap.minFilter = THREE.NearestFilter;
    gradientMap.generateMipmaps = false;
    gradientMap.needsUpdate = true;

    const mat = new THREE.MeshToonMaterial({
      map: source?.map,
      color: source?.color,
      side: source?.side,
      // Hard cutout by default (no sorting problems, writes depth, and
      // PostProcessingOutline copies alphaTest for its ID pass).
      // softAlpha switches to real blending.
      transparent: softAlpha,
      alphaTest: softAlpha ? 0 : alphaTest,
      depthWrite: !softAlpha,
      gradientMap
    });
    mat.name = `Cel_${source?.name ?? ""}`;

    const toneUniforms = {
      uShadeColor: {value: new THREE.Vector4(...shadeColor)},
      uTonePower: {value: tonePower},
      uAmbientInfluence: {value: ambientInfluence},
      uToneDebug: {value: debug ? 1 : 0},
      uGammaSpace: {value: gammaSpace ? 1 : 0},
      uEdgeSoftness: {value: edgeSoftness},
      uCelShade: {value: celShade ? 1 : 0},
      uUvOffset: {value: new THREE.Vector2(...uvOffset)},
      uUvScale: {value: new THREE.Vector2(...uvScale)}
    };
    mat.userData.toneUniforms = toneUniforms;

    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, toneUniforms);

      // UV transform, same formula as the game: uv * scale + offset
      shader.vertexShader =
        "uniform vec2 uUvOffset;\nuniform vec2 uUvScale;\n" +
        shader.vertexShader.replace(
          "#include <uv_vertex>",
          `#include <uv_vertex>
           #ifdef USE_MAP
             vMapUv = vMapUv * uUvScale + uUvOffset;
           #endif`
        );

      const hook = shader.fragmentShader.includes("#include <opaque_fragment>")
        ? "#include <opaque_fragment>"
        : "#include <output_fragment>";
      shader.fragmentShader =
        TONE_HEADER +
        shader.fragmentShader.replace(hook, `${TONE_GLSL}\n${hook}`);
    };
    mat.customProgramCacheKey = () => "cel_f00a_tone_aa_uv";

    return mat;
  }, [source, alphaTest, softAlpha]);

  // Copy the animated Empty into the uniforms at draw time
  useLayoutEffect(() => {
    if (!uvController) return;
    const u = material.userData.toneUniforms;
    material.onBeforeRender = () => {
      u.uUvOffset.value.set(uvController.position.x, uvController.position.y);
      u.uUvScale.value.set(uvController.scale.x, uvController.scale.y);
    };
    return () => {
      material.onBeforeRender = () => {};
    };
  }, [material, uvController]);

  useEffect(() => {
    if (!source) console.error("[ShaderF00A] no source material passed");
  }, [source]);

  // Uniform updates, no recompile
  useEffect(() => {
    const u = material.userData.toneUniforms;
    u.uShadeColor.value.set(...shadeColor);
    u.uTonePower.value = tonePower;
    u.uAmbientInfluence.value = ambientInfluence;
    u.uEdgeSoftness.value = edgeSoftness;
    u.uToneDebug.value = debug ? 1 : 0;
    u.uGammaSpace.value = gammaSpace ? 1 : 0;
    u.uCelShade.value = celShade ? 1 : 0;
    u.uUvOffset.value.set(...uvOffset);
    u.uUvScale.value.set(...uvScale);
  }, [
    material,
    uvController,
    ...shadeColor,
    ...uvOffset,
    ...uvScale,
    tonePower,
    ambientInfluence,
    edgeSoftness,
    celShade,
    debug,
    gammaSpace
  ]);

  useEffect(
    () => () => {
      material.gradientMap?.dispose();
      material.dispose();
    },
    [material]
  );

  return <primitive object={material} attach="material" />;
}
