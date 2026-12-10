import {useLayoutEffect, useRef} from "react";
import {useGLTF, useAnimations} from "@react-three/drei";

import {PeOutline} from "@/src/shaders/postProcessing/PeOutlines.jsx";
import {ShaderF001} from "@/src/shaders/ShaderF001.jsx";
import {ShaderF00A} from "@/src/shaders/ShaderF00A.jsx";

import {useHideUnusedArmatures} from "@/src/hooks/useHideUnusedArmatures";
import {useCharacterAnimations} from "@/src/hooks/useCharacterAnimations.js";
import {useUvAnimation} from "@/src/hooks/useUvAnimation.jsx";

import {ANIMATIONS} from "../../lib/data/animations";

const MODEL = `${import.meta.env.BASE_URL}characters/2kks/2kksbod1.glb`;
const WEAPON3 = `${import.meta.env.BASE_URL}characters/2kks/2kksacc3.glb`;
const ANIMS = ANIMATIONS.char2kks.animPath;

const FACIAL_ANIM = ANIMATIONS.char2kks.facialAnim;

function Kakashi2kksbod1({
  animation,
  isFacialAnimDisabled,
  hiddenMeshes,
  ...props
}) {
  const group = useRef();
  const {nodes} = useGLTF(MODEL);
  const animations = useCharacterAnimations(ANIMS);
  const {actions} = useAnimations(animations, group);
  const {nodes: weapon3Nodes} = useGLTF(WEAPON3);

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

  useHideUnusedArmatures(group, animations, animation);

  return (
    <group ref={group} {...props} dispose={null}>
      {empties}

      <primitive object={nodes["2kks00t0_trall"]} />

      <primitive object={weapon3Nodes["2kks00t0_itt_trall"]} />

      <skinnedMesh
        geometry={weapon3Nodes["2kks00t0mesh_itt1"].geometry}
        skeleton={weapon3Nodes["2kks00t0mesh_itt1"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={weapon3Nodes["2kks00t0mesh_itt1"].material} />
        <PeOutline id={0} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={weapon3Nodes["2kks00t0mesh_itt2"].geometry}
        skeleton={weapon3Nodes["2kks00t0mesh_itt2"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={weapon3Nodes["2kks00t0mesh_itt2"].material} />
        <PeOutline id={0} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2kks00t0mesh_eye_l"].geometry}
        skeleton={nodes["2kks00t0mesh_eye_l"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["2kks00t0mesh_eye_l"].material}
          uvOffset={[0.125, 0.125]}
          uvScale={[0.75, 0.75]}
          celShade={false}
          uvController={uvControl(nodes["2kks00t0mesh_eye_l"].material)}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2kks00t0mesh_eye_r"].geometry}
        skeleton={nodes["2kks00t0mesh_eye_r"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["2kks00t0mesh_eye_r"].material}
          uvOffset={[0.125, 0.125]}
          uvScale={[0.75, 0.75]}
          celShade={false}
          uvController={uvControl(nodes["2kks00t0mesh_eye_r"].material)}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <group name="2kks00t0mesh_body">
        <skinnedMesh
          geometry={nodes["2kks00t0mesh_body_1"].geometry}
          skeleton={nodes["2kks00t0mesh_body_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_body_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2kks00t0mesh_body_2"].geometry}
          skeleton={nodes["2kks00t0mesh_body_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_body_2"].material} />
          <PeOutline id={2} />
        </skinnedMesh>
      </group>

      <group name="2kks00t0mesh_kami">
        <skinnedMesh
          geometry={nodes["2kks00t0mesh_kami_1"].geometry}
          skeleton={nodes["2kks00t0mesh_kami_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_kami_1"].material} />
          <PeOutline id={3} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2kks00t0mesh_kami_2"].geometry}
          skeleton={nodes["2kks00t0mesh_kami_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_kami_2"].material} />
          <PeOutline id={1} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2kks00t0mesh_kami_3"].geometry}
          skeleton={nodes["2kks00t0mesh_kami_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_kami_3"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="2kks00t0mesh_hatigane01"
        visible={!hiddenMeshes.includes("2kks00t0mesh_hatigane01")}
      >
        <skinnedMesh
          geometry={nodes["2kks00t0mesh_hatigane01_1"].geometry}
          skeleton={nodes["2kks00t0mesh_hatigane01_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_hatigane01_1"].material} />
          <PeOutline id={2} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2kks00t0mesh_hatigane01_2"].geometry}
          skeleton={nodes["2kks00t0mesh_hatigane01_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_hatigane01_2"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2kks00t0mesh_hatigane01_3"].geometry}
          skeleton={nodes["2kks00t0mesh_hatigane01_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_hatigane01_3"].material} />
          <PeOutline id={3} />
        </skinnedMesh>
      </group>

      <group
        name="2kks00t0mesh_hatigane02"
        visible={!hiddenMeshes.includes("2kks00t0mesh_hatigane02")}
      >
        <skinnedMesh
          geometry={nodes["2kks00t0mesh_hatigane02_1"].geometry}
          skeleton={nodes["2kks00t0mesh_hatigane02_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_hatigane02_1"].material} />
          <PeOutline id={2} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2kks00t0mesh_hatigane02_2"].geometry}
          skeleton={nodes["2kks00t0mesh_hatigane02_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_hatigane02_2"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2kks00t0mesh_hatigane02_3"].geometry}
          skeleton={nodes["2kks00t0mesh_hatigane02_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_hatigane02_3"].material} />
          <PeOutline id={3} />
        </skinnedMesh>
      </group>

      <group name="2kks00t0mesh_kao">
        <skinnedMesh
          geometry={nodes["2kks00t0mesh_kao_1"].geometry}
          skeleton={nodes["2kks00t0mesh_kao_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_kao_1"].material} />
          <PeOutline id={1} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2kks00t0mesh_kao_2"].geometry}
          skeleton={nodes["2kks00t0mesh_kao_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_kao_2"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2kks00t0mesh_kao_3"].geometry}
          skeleton={nodes["2kks00t0mesh_kao_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2kks00t0mesh_kao_3"].material} />
          <PeOutline id={3} />
        </skinnedMesh>
      </group>
    </group>
  );
}

useGLTF.preload([ANIMS, MODEL, WEAPON3]);

export default Kakashi2kksbod1;
