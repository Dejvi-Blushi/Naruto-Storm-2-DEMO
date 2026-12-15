import {useLayoutEffect, useRef} from "react";
import {useGLTF, useAnimations} from "@react-three/drei";

import {PeOutline} from "@/src/shaders/postProcessing/PeOutlines.jsx";
import {ShaderF001} from "@/src/shaders/ShaderF001.jsx";
import {ShaderF00A} from "@/src/shaders/ShaderF00A.jsx";

import {useCharacterAnimations} from "@/src/hooks/useCharacterAnimations.js";
import {useUvAnimation} from "@/src/hooks/useUvAnimation.jsx";

import {ANIMATIONS} from "../../lib/data/animations";

const ANIMS = ANIMATIONS.char1fir.animPath;

const FACIAL_ANIM = ANIMATIONS.char1fir.facialAnim;

const MODEL = `${import.meta.env.BASE_URL}characters/1fir/1hsmbod1.glb`;

function Hashirama1hsmbod1({
  hiddenMeshes,
  animation,
  isFacialAnimDisabled,
  ...props
}) {
  const group = useRef();
  const {nodes} = useGLTF(MODEL);
  const animations = useCharacterAnimations(ANIMS);
  const {actions} = useAnimations(animations, group);

  const {empties, uvControl} = useUvAnimation(ANIMS, animations, [
    animation,
    !isFacialAnimDisabled && FACIAL_ANIM
  ]);

  useLayoutEffect(() => {
    const action = actions[animation];

    if (!action) return;
    action.reset().play();

    if (isFacialAnimDisabled) actions[FACIAL_ANIM]?.stop();
    else actions[FACIAL_ANIM]?.reset().play();

    return () => {
      action.stop();
    };
  }, [actions, animation, isFacialAnimDisabled]);

  return (
    <group ref={group} {...props} dispose={null}>
      {empties}

      <primitive object={nodes["1fir00t0_trall"]} />

      <skinnedMesh
        geometry={nodes["1fir00t0mesh_eye_l"].geometry}
        skeleton={nodes["1fir00t0mesh_eye_l"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["1fir00t0mesh_eye_l"].material}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          uvController={uvControl(nodes["1fir00t0mesh_eye_l"].material)}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["1fir00t0mesh_eye_r"].geometry}
        skeleton={nodes["1fir00t0mesh_eye_r"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["1fir00t0mesh_eye_r"].material}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          uvController={uvControl(nodes["1fir00t0mesh_eye_r"].material)}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <group name="1fir00t0mesh_body">
        <skinnedMesh
          geometry={nodes["1fir00t0mesh_body"].geometry}
          skeleton={nodes["1fir00t0mesh_body"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_body"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="1fir00t0mesh_wraps1"
        visible={!hiddenMeshes.includes("1fir00t0mesh_wraps1")}
      >
        <skinnedMesh
          geometry={nodes["1fir00t0mesh_wraps1"].geometry}
          skeleton={nodes["1fir00t0mesh_wraps1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_wraps1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="1fir00t0mesh_wraps2"
        visible={!hiddenMeshes.includes("1fir00t0mesh_wraps2")}
      >
        <skinnedMesh
          geometry={nodes["1fir00t0mesh_wraps2"].geometry}
          skeleton={nodes["1fir00t0mesh_wraps2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_wraps2"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="1fir00t0mesh_kami_b"
        visible={!hiddenMeshes.includes("1fir00t0mesh_kami_b")}
      >
        <skinnedMesh
          geometry={nodes["1fir00t0mesh_kami_b_1"].geometry}
          skeleton={nodes["1fir00t0mesh_kami_b_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_kami_b_1"].material} />
          <PeOutline id={2} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["1fir00t0mesh_kami_b_2"].geometry}
          skeleton={nodes["1fir00t0mesh_kami_b_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_kami_b_2"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="1fir00t0mesh_kami_a"
        visible={!hiddenMeshes.includes("1fir00t0mesh_kami_a")}
      >
        <skinnedMesh
          geometry={nodes["1fir00t0mesh_kami_a_1"].geometry}
          skeleton={nodes["1fir00t0mesh_kami_a_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_kami_a_1"].material} />
          <PeOutline id={2} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["1fir00t0mesh_kami_a_2"].geometry}
          skeleton={nodes["1fir00t0mesh_kami_a_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_kami_a_2"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group name="1fir00t0mesh_kao">
        <skinnedMesh
          geometry={nodes["1fir00t0mesh_kao_1"].geometry}
          skeleton={nodes["1fir00t0mesh_kao_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_kao_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["1fir00t0mesh_kao_2"].geometry}
          skeleton={nodes["1fir00t0mesh_kao_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_kao_2"].material} />
          <PeOutline id={1} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["1fir00t0mesh_kao_3"].geometry}
          skeleton={nodes["1fir00t0mesh_kao_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1fir00t0mesh_kao_3"].material} />
          <PeOutline id={1} />
        </skinnedMesh>
      </group>

      <skinnedMesh
        geometry={nodes["1fir00t0mesh_lower_teeth"].geometry}
        skeleton={nodes["1fir00t0mesh_lower_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["1fir00t0mesh_lower_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["1fir00t0mesh_tongue"].geometry}
        skeleton={nodes["1fir00t0mesh_tongue"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["1fir00t0mesh_tongue"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["1fir00t0mesh_upper_teeth"].geometry}
        skeleton={nodes["1fir00t0mesh_upper_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["1fir00t0mesh_upper_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>
    </group>
  );
}

useGLTF.preload([ANIMS, MODEL]);

export default Hashirama1hsmbod1;
