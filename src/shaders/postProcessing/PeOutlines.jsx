import * as THREE from "three";
import {useEffect, useLayoutEffect, useMemo, useRef} from "react";
import {useFrame} from "@react-three/fiber";
import {OUTLINE_CONFIG} from "@/src/lib/constants/outlineConfig";

const ID_LAYER = 31;

// Screen height (in device px) the line thickness values were tuned at.
// Lines scale up/down relative to this, so they look the same on any screen.
const REF_HEIGHT = 1080;
// Limits for the scaling: lines never get thinner than MIN_SCALE x or
// thicker than MAX_PIXEL_SCALE x (the max also protects performance at 4K).
const MIN_PIXEL_SCALE = 0.75;
const MAX_PIXEL_SCALE = 2;

const regions = new Map();
let regionsVersion = 0;

function rebuildStyles(tex) {
  const data = tex.image.data;
  data.fill(0);
  let maxThickness = 0;
  regions.forEach(({id, color, thickness}) => {
    if (id < 1 || id > 255) return;
    const i = id * 4;
    data[i] = color.r;
    data[i + 1] = color.g;
    data[i + 2] = color.b;
    data[i + 3] = thickness;
    maxThickness = Math.max(maxThickness, thickness);
  });
  tex.needsUpdate = true;
  return maxThickness;
}

// ---------------------------------------------------------------------------
// ID material: writes id/255 into red, keeps skinning, morphs and alpha cutout
// ---------------------------------------------------------------------------

function createIdMaterial(id, src) {
  const map = src?.map ?? src?.uniforms?.map?.value ?? null;
  const alphaTest =
    src?.alphaTest > 0 ? src.alphaTest : src?.transparent && map ? 0.5 : 0;

  const mat = new THREE.MeshBasicMaterial({
    side: src?.side ?? THREE.FrontSide,
    map: alphaTest > 0 ? map : null,
    alphaTest,
    toneMapped: false,
    fog: false
  });
  const uId = {value: id / 255};
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uId = uId;
    shader.fragmentShader =
      "uniform float uId;\n" +
      shader.fragmentShader.replace(
        /}\s*$/,
        "  gl_FragColor = vec4( uId, 0.0, 0.0, 1.0 );\n}"
      );
  };
  mat.customProgramCacheKey = () => "silhouette-id";
  return mat;
}

// ---------------------------------------------------------------------------
// Fullscreen line pass (supersampled: SS x SS sub-pixels per screen pixel)
// ---------------------------------------------------------------------------

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4( position.xy, 0.0, 1.0 );
  }
`;

const fragmentShader = /* glsl */ `
  #include <packing>

  #define SUB ( SS * SS )

  uniform sampler2D uIdTex;
  uniform sampler2D uDepthTex;
  uniform sampler2D uStyleTex;
  uniform vec2 uResolution;      // screen resolution (ID buffer is SS times this)
  uniform float uMaxRadius;      // largest thickness in screen px
  uniform float uPixelScale;     // buffer height / reference height (clamped)
  uniform float uEnabled;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uIsOrtho;
  uniform float uDistanceScaling;
  uniform float uRefDistance;
  uniform float uMinScale;
  uniform float uMaxScale;

  varying vec2 vUv;

  int readId( ivec2 p ) {
    return int( texelFetch( uIdTex, p, 0 ).r * 255.0 + 0.5 );
  }

  // same formula as InnerOutline: refDistance / viewDistance, clamped
  float thicknessScale( float depth ) {
    if ( uDistanceScaling < 0.5 ) return 1.0;
    float vz = uIsOrtho > 0.5
      ? orthographicDepthToViewZ( depth, uCameraNear, uCameraFar )
      : perspectiveDepthToViewZ( depth, uCameraNear, uCameraFar );
    return clamp( uRefDistance / max( -vz, 1e-4 ), uMinScale, uMaxScale );
  }

  void main() {
    if ( uEnabled < 0.5 ) discard;

    ivec2 outMax = ivec2( uResolution ) - 1;
    ivec2 p = clamp( ivec2( vUv * uResolution ), ivec2( 0 ), outMax );
    ivec2 hiMax = ivec2( uResolution ) * SS - 1;
    ivec2 base = p * SS;
    float ssf = float( SS );

    int myId[ SUB ];
    float myDepth[ SUB ];
    int bestId[ SUB ];
    float bestDepth[ SUB ];
    float bestCov[ SUB ];

    for ( int k = 0; k < SUB; k++ ) {
      ivec2 hp = base + ivec2( k - ( k / SS ) * SS, k / SS );
      myId[ k ] = readId( hp );
      myDepth[ k ] = texelFetch( uDepthTex, hp, 0 ).r; // 1.0 where nothing was drawn
      bestId[ k ] = 0;
      bestDepth[ k ] = 1.0;
      bestCov[ k ] = 0.0;
    }

    int R = int( ceil( uMaxRadius * ssf + 1.0 ) );

    for ( int y = -R; y < SS + R; y++ ) {
      for ( int x = -R; x < SS + R; x++ ) {
        ivec2 q = base + ivec2( x, y );
        if ( any( lessThan( q, ivec2( 0 ) ) ) || any( greaterThan( q, hiMax ) ) ) continue;

        int qId = readId( q );
        if ( qId == 0 ) continue;

        // Inside a region (every sub-pixel here has the same id as q) there
        // is nothing to draw: skip before any more texture reads.
        // This is the common case and removes most of the cost.
        bool differs = false;
        for ( int k = 0; k < SUB; k++ ) differs = differs || qId != myId[ k ];
        if ( !differs ) continue;

        float baseThick = texelFetch( uStyleTex, ivec2( qId, 0 ), 0 ).a;
        if ( baseThick <= 0.0 ) continue;

        float qDepth = texelFetch( uDepthTex, q, 0 ).r;
        // thickness in sub-pixels
        float thick = baseThick * thicknessScale( qDepth ) * uPixelScale * ssf;

        // Too far from this pixel's sub-pixel block to reach it: skip the
        // per-sub-pixel loop (cuts the corners of the square search area)
        float dx = max( 0.0, max( float( -x ), float( x - ( SS - 1 ) ) ) );
        float dy = max( 0.0, max( float( -y ), float( y - ( SS - 1 ) ) ) );
        float reach = thick + 1.0;
        if ( dx * dx + dy * dy >= reach * reach ) continue;

        for ( int k = 0; k < SUB; k++ ) {
          if ( qId == myId[ k ] || qDepth >= myDepth[ k ] ) continue; // only regions in front

          vec2 off = vec2( x - ( k - ( k / SS ) * SS ), y - k / SS );
          // edge sits ~0.5 sub-px from q's center: full until thick past the
          // edge, fading over the next sub-pixel
          float cov = clamp( thick + 1.0 - length( off ), 0.0, 1.0 );
          if ( cov <= 0.0 ) continue;

          if ( qId == bestId[ k ] ) {
            bestDepth[ k ] = min( bestDepth[ k ], qDepth );
            bestCov[ k ] = max( bestCov[ k ], cov );
          } else if ( qDepth < bestDepth[ k ] ) {
            bestId[ k ] = qId;
            bestDepth[ k ] = qDepth;
            bestCov[ k ] = cov;
          }
        }
      }
    }

    // resolve sub-pixels -> one anti-aliased screen pixel
    vec3 color = vec3( 0.0 );
    float cov = 0.0;
    float depth = 1.0;
    for ( int k = 0; k < SUB; k++ ) {
      if ( bestId[ k ] == 0 ) continue;
      color += texelFetch( uStyleTex, ivec2( bestId[ k ], 0 ), 0 ).rgb * bestCov[ k ];
      cov += bestCov[ k ];
      depth = min( depth, bestDepth[ k ] );
    }
    if ( cov <= 0.0 ) discard;

    gl_FragColor = vec4( color / cov, cov / float( SUB ) );
    gl_FragDepth = depth;

    #include <colorspace_fragment>
  }
`;

// Sub-pixels per screen pixel, per axis. 2 = smooth lines (4 samples/pixel),
// 1 = fastest (aliased). Changing it recompiles the line shader.
const SS = 2;

export function PeOutlines() {
  const pass = useRef({
    size: new THREE.Vector2(),
    prevClear: new THREE.Color(),
    maxThickness: 0,
    builtVersion: -1
  });

  const {rt, styleTex, material, geometry} = useMemo(() => {
    const depthTexture = new THREE.DepthTexture(1, 1);
    depthTexture.type = THREE.FloatType;
    const rt = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      generateMipmaps: false,
      depthBuffer: true,
      depthTexture
    });

    const styleTex = new THREE.DataTexture(
      new Float32Array(256 * 4),
      256,
      1,
      THREE.RGBAFormat,
      THREE.FloatType
    );
    styleTex.minFilter = THREE.NearestFilter;
    styleTex.magFilter = THREE.NearestFilter;
    styleTex.needsUpdate = true;

    const material = new THREE.ShaderMaterial({
      defines: {SS},
      uniforms: {
        uIdTex: {value: rt.texture},
        uDepthTex: {value: rt.depthTexture},
        uStyleTex: {value: styleTex},
        uResolution: {value: new THREE.Vector2(1, 1)},
        uMaxRadius: {value: 0},
        uPixelScale: {value: 1},
        uEnabled: {value: 1},
        uCameraNear: {value: 0.1},
        uCameraFar: {value: 1000},
        uIsOrtho: {value: 0},
        uDistanceScaling: {value: 1},
        uRefDistance: {value: 3},
        uMinScale: {value: 0.3},
        uMaxScale: {value: 1}
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      toneMapped: false
    });

    return {rt, styleTex, material, geometry: new THREE.PlaneGeometry(2, 2)};
  }, []);

  useEffect(
    () => () => {
      rt.dispose();
      rt.depthTexture?.dispose();
      styleTex.dispose();
      material.dispose();
      geometry.dispose();
    },
    [rt, styleTex, material, geometry]
  );

  useFrame(({gl: renderer, scene, camera: cam}) => {
    const p = pass.current;
    const u = material.uniforms;

    if (p.builtVersion !== regionsVersion) {
      p.builtVersion = regionsVersion;
      p.maxThickness = rebuildStyles(styleTex);
    }

    // OUTLINE_CONFIG.post can override any setting for these lines only
    // (they're antialiased, so thin lines read heavier than the hull's).
    // Read values one by one instead of spreading into a new object every
    // frame, which avoids garbage and the stutters it causes.
    const post = OUTLINE_CONFIG.post;
    const pick = (k) => post?.[k] ?? OUTLINE_CONFIG[k];
    const distanceScaling = pick("distanceScaling");
    const maxScale = pick("maxScale");

    renderer.getDrawingBufferSize(p.size);

    // lines grow/shrink with the screen height so they look the same at any
    // resolution (4K, retina, small screens)
    const pixelScale = Math.min(
      Math.max(p.size.y / REF_HEIGHT, MIN_PIXEL_SCALE),
      MAX_PIXEL_SCALE
    );

    u.uDistanceScaling.value = distanceScaling ? 1 : 0;
    u.uRefDistance.value = pick("referenceDistance");
    u.uMinScale.value = pick("minScale");
    u.uMaxScale.value = maxScale;
    u.uPixelScale.value = pixelScale;
    // search window must include the pixel scale, or thick lines get clipped
    u.uMaxRadius.value =
      p.maxThickness *
      (distanceScaling ? Math.max(maxScale, 1) : 1) *
      pixelScale;
    u.uCameraNear.value = cam.near;
    u.uCameraFar.value = cam.far;
    u.uIsOrtho.value = cam.isOrthographicCamera ? 1 : 0;

    u.uResolution.value.copy(p.size);
    if (rt.width !== p.size.x * SS || rt.height !== p.size.y * SS) {
      rt.setSize(p.size.x * SS, p.size.y * SS);
    }

    // 1. ID pass into the offscreen target
    const prevAlpha = renderer.getClearAlpha();
    renderer.getClearColor(p.prevClear);
    const prevShadowUpdate = renderer.shadowMap.autoUpdate;
    const prevBackground = scene.background;
    const prevOverride = scene.overrideMaterial;
    const prevMask = cam.layers.mask;

    scene.background = null;
    scene.overrideMaterial = null;
    cam.layers.set(ID_LAYER);
    renderer.shadowMap.autoUpdate = false;
    renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(rt);
    renderer.render(scene, cam);

    renderer.setRenderTarget(null);
    renderer.setClearColor(p.prevClear, prevAlpha);
    renderer.shadowMap.autoUpdate = prevShadowUpdate;
    cam.layers.mask = prevMask;
    scene.overrideMaterial = prevOverride;
    scene.background = prevBackground;

    // 2. normal render to the screen, outline quad drawn last
    renderer.render(scene, cam);
  }, 1);

  return (
    <mesh
      geometry={geometry}
      material={material}
      frustumCulled={false}
      renderOrder={1e6}
      raycast={() => null}
    />
  );
}

export function PeOutline({id = 1, thickness = 0.75, color = "#000000"}) {
  const anchor = useRef(null);
  const key = useMemo(() => ({}), []);

  useEffect(() => {
    regions.set(key, {id, thickness, color: new THREE.Color(color)});
    regionsVersion++;
  }, [key, id, thickness, color]);

  useEffect(
    () => () => {
      regions.delete(key);
      regionsVersion++;
    },
    [key]
  );

  useLayoutEffect(() => {
    const target = anchor.current.parent;
    if (!target?.isSkinnedMesh) {
      console.warn("<PeOutline> must be placed inside a <skinnedMesh>");
      return;
    }

    const src = Array.isArray(target.material)
      ? target.material[0]
      : target.material;
    const mat = createIdMaterial(id, src);

    // invisible proxy sharing geometry + skeleton + morphs, rendered only in the ID pass
    const proxy = new THREE.SkinnedMesh(target.geometry, mat);
    proxy.bindMode = target.bindMode;
    proxy.bind(target.skeleton, target.bindMatrix);
    proxy.morphTargetInfluences = target.morphTargetInfluences;
    proxy.morphTargetDictionary = target.morphTargetDictionary;
    proxy.frustumCulled = target.frustumCulled;
    proxy.raycast = () => {};
    proxy.layers.set(ID_LAYER);
    anchor.current.add(proxy);

    return () => {
      proxy.removeFromParent();
      mat.dispose();
    };
  }, [id]);

  return <group ref={anchor} />;
}
