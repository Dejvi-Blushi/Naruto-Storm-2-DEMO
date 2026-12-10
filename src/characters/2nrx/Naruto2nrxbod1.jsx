import {useLayoutEffect, useRef} from "react";
import {useGLTF, useAnimations} from "@react-three/drei";

import {PeOutline} from "@/src/shaders/postProcessing/PeOutlines.jsx";
import {ShaderF001} from "@/src/shaders/ShaderF001.jsx";
import {ShaderF00A} from "@/src/shaders/ShaderF00A.jsx";

import {useCharacterAnimations} from "@/src/hooks/useCharacterAnimations.js";

import {ANIMATIONS} from "../../lib/data/animations";

const MODEL = `${import.meta.env.BASE_URL}characters/2nrx/2nrxbod1.glb`;
const ANIMS = ANIMATIONS.char2nrx.animPath;

const FACIAL_ANIM = ANIMATIONS.char2nrx.facialAnim;

function Naruto2nrxbod1({
  animation,
  isFacialAnimDisabled,
  hiddenMeshes,
  ...props
}) {
  const group = useRef();
  const {nodes} = useGLTF(MODEL);
  const animations = useCharacterAnimations(ANIMS);
  const {actions} = useAnimations(animations, group);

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
      <primitive object={nodes["2nrx00t0_trall"]} />

      <group name="2nrx00t0mesh_body">
        <skinnedMesh
          geometry={nodes["2nrx00t0mesh_body_1"].geometry}
          skeleton={nodes["2nrx00t0mesh_body_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrx00t0mesh_body_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2nrx00t0mesh_body_2"].geometry}
          skeleton={nodes["2nrx00t0mesh_body_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrx00t0mesh_body_2"].material} />
          <PeOutline id={2} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2nrx00t0mesh_body_3"].geometry}
          skeleton={nodes["2nrx00t0mesh_body_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrx00t0mesh_body_3"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="2nrx00t0mesh_scroll"
        visible={!hiddenMeshes.includes("2nrx00t0mesh_scroll")}
      >
        <skinnedMesh
          geometry={nodes["2nrx00t0mesh_scroll"].geometry}
          skeleton={nodes["2nrx00t0mesh_scroll"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrx00t0mesh_scroll"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <skinnedMesh
        geometry={nodes["2nrx00t0mesh_eye_l"].geometry}
        skeleton={nodes["2nrx00t0mesh_eye_l"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["2nrx00t0mesh_eye_l"].material}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2nrx00t0mesh_eye_r"].geometry}
        skeleton={nodes["2nrx00t0mesh_eye_r"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["2nrx00t0mesh_eye_r"].material}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2nrx00t0mesh_kami"].geometry}
        skeleton={nodes["2nrx00t0mesh_kami"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2nrx00t0mesh_kami"].material} />
        <PeOutline id={3} />
      </skinnedMesh>

      <group name="2nrx00t0mesh_kami1">
        <skinnedMesh
          geometry={nodes["2nrx00t0mesh_kami1_1"].geometry}
          skeleton={nodes["2nrx00t0mesh_kami1_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrx00t0mesh_kami1_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2nrx00t0mesh_kami1_2"].geometry}
          skeleton={nodes["2nrx00t0mesh_kami1_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrx00t0mesh_kami1_2"].material} />
          <PeOutline id={2} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2nrx00t0mesh_kami1_3"].geometry}
          skeleton={nodes["2nrx00t0mesh_kami1_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrx00t0mesh_kami1_3"].material} />
          <PeOutline id={3} />
        </skinnedMesh>
      </group>

      <group name="2nrx00t0mesh_kao">
        <skinnedMesh
          geometry={nodes["2nrx00t0mesh_kao_1"].geometry}
          skeleton={nodes["2nrx00t0mesh_kao_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrx00t0mesh_kao_1"].material} />
          <PeOutline id={1} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2nrx00t0mesh_kao_2"].geometry}
          skeleton={nodes["2nrx00t0mesh_kao_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrx00t0mesh_kao_2"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <skinnedMesh
        geometry={nodes["2nrx00t0mesh_lower_teeth"].geometry}
        skeleton={nodes["2nrx00t0mesh_lower_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2nrx00t0mesh_lower_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2nrx00t0mesh_tongue"].geometry}
        skeleton={nodes["2nrx00t0mesh_tongue"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2nrx00t0mesh_tongue"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2nrx00t0mesh_upper_teeth"].geometry}
        skeleton={nodes["2nrx00t0mesh_upper_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2nrx00t0mesh_upper_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>
    </group>
  );
}

useGLTF.preload([ANIMS, MODEL]);

export default Naruto2nrxbod1;
