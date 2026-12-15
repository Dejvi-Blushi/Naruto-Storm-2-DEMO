import {useLayoutEffect, useRef} from "react";
import {useGLTF, useAnimations} from "@react-three/drei";

import {PeOutline} from "@/src/shaders/postProcessing/PeOutlines.jsx";
import {ShaderF001} from "@/src/shaders/ShaderF001.jsx";
import {ShaderF00A} from "@/src/shaders/ShaderF00A.jsx";

import {useCharacterAnimations} from "@/src/hooks/useCharacterAnimations.js";

import {ANIMATIONS} from "../../lib/data/animations";

const MODEL = `${import.meta.env.BASE_URL}characters/2mdr/2mdrbod1.glb`;

const ANIMS = ANIMATIONS.char2mdr.animPath;

const FACIAL_ANIM = ANIMATIONS.char2mdr.facialAnim;

function Madara2mdrbod1({
  hiddenMeshes,
  animation,
  isFacialAnimDisabled,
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
      <primitive object={nodes["2mdr00t0_trall"]} />

      <skinnedMesh
        geometry={nodes["2mdr00t0mesh_eye_r"].geometry}
        skeleton={nodes["2mdr00t0mesh_eye_r"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["2mdr00t0mesh_eye_r"].material}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          celShade={false}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <group name="2mdr00t0mesh_body">
        <skinnedMesh
          geometry={nodes["2mdr00t0mesh_body"].geometry}
          skeleton={nodes["2mdr00t0mesh_body"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2mdr00t0mesh_body"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="2mdr00t0mesh_hood_off"
        visible={!hiddenMeshes.includes("2mdr00t0mesh_hood_off")}
      >
        <skinnedMesh
          geometry={nodes["2mdr00t0mesh_hood_off"].geometry}
          skeleton={nodes["2mdr00t0mesh_hood_off"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2mdr00t0mesh_hood_off"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="2mdr00t0mesh_hood_on"
        visible={!hiddenMeshes.includes("2mdr00t0mesh_hood_on")}
      >
        <skinnedMesh
          geometry={nodes["2mdr00t0mesh_hood_on"].geometry}
          skeleton={nodes["2mdr00t0mesh_hood_on"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2mdr00t0mesh_hood_on"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <skinnedMesh
        geometry={nodes["2mdr00t0mesh_kami"].geometry}
        skeleton={nodes["2mdr00t0mesh_kami"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2mdr00t0mesh_kami"].material} />
        <PeOutline id={2} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2mdr00t0mesh_kao"].geometry}
        skeleton={nodes["2mdr00t0mesh_kao"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2mdr00t0mesh_kao"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>
    </group>
  );
}

useGLTF.preload([ANIMS, MODEL]);

export default Madara2mdrbod1;
