import {useLayoutEffect, useRef} from "react";
import {useGLTF, useAnimations} from "@react-three/drei";

import {PeOutline} from "@/src/shaders/postProcessing/PeOutlines.jsx";
import {ShaderF001} from "@/src/shaders/ShaderF001.jsx";
import {ShaderF00A} from "@/src/shaders/ShaderF00A.jsx";

import {useCharacterAnimations} from "@/src/hooks/useCharacterAnimations.js";
import {useHideUnusedArmatures} from "@/src/hooks/useHideUnusedArmatures";

import {ANIMATIONS} from "../../lib/data/animations";

const MODEL = `${import.meta.env.BASE_URL}characters/1mdr/1mdzbod1.glb`;
const WEAPON3 = `${import.meta.env.BASE_URL}characters/1mdr/1mdracc3.glb`;

const ANIMS = ANIMATIONS.char1mdr.animPath;

const FACIAL_ANIM = ANIMATIONS.char1mdr.facialAnim;

function Madara1mdzbod1({animation, isFacialAnimDisabled, ...props}) {
  const group = useRef();
  const {nodes} = useGLTF(MODEL);
  const animations = useCharacterAnimations(ANIMS);
  const {actions} = useAnimations(animations, group);
  const {nodes: weapon3Nodes} = useGLTF(WEAPON3);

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
      <primitive object={nodes["1mdr00t0_trall"]} />

      <primitive object={weapon3Nodes["1mdr00t0_bigfan01_trall"]} />

      <group name="1mdr00t0mesh_bigfan01">
        <skinnedMesh
          geometry={weapon3Nodes["1mdr00t0mesh_bigfan01_1"].geometry}
          skeleton={weapon3Nodes["1mdr00t0mesh_bigfan01_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A
            source={weapon3Nodes["1mdr00t0mesh_bigfan01_1"].material}
          />
          <PeOutline id={2} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={weapon3Nodes["1mdr00t0mesh_bigfan01_2"].geometry}
          skeleton={weapon3Nodes["1mdr00t0mesh_bigfan01_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A
            source={weapon3Nodes["1mdr00t0mesh_bigfan01_2"].material}
          />
          <PeOutline id={3} />
        </skinnedMesh>
      </group>

      <skinnedMesh
        geometry={nodes["1mdr00t0mesh_eye_l"].geometry}
        skeleton={nodes["1mdr00t0mesh_eye_l"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["1mdr00t0mesh_eye_l"].material}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          celShade={false}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["1mdr00t0mesh_eye_r"].geometry}
        skeleton={nodes["1mdr00t0mesh_eye_r"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["1mdr00t0mesh_eye_r"].material}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          celShade={false}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <group name="1mdr00t0mesh_body">
        <skinnedMesh
          geometry={nodes["1mdr00t0mesh_body_1"].geometry}
          skeleton={nodes["1mdr00t0mesh_body_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1mdr00t0mesh_body_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["1mdr00t0mesh_body_2"].geometry}
          skeleton={nodes["1mdr00t0mesh_body_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1mdr00t0mesh_body_2"].material} />
          <PeOutline id={2} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group name="1mdr00t0mesh_kami">
        <skinnedMesh
          geometry={nodes["1mdr00t0mesh_kami_1"].geometry}
          skeleton={nodes["1mdr00t0mesh_kami_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1mdr00t0mesh_kami_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["1mdr00t0mesh_kami_2"].geometry}
          skeleton={nodes["1mdr00t0mesh_kami_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1mdr00t0mesh_kami_2"].material} />
          <PeOutline id={2} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["1mdr00t0mesh_kami_3"].geometry}
          skeleton={nodes["1mdr00t0mesh_kami_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1mdr00t0mesh_kami_3"].material} />
          <PeOutline id={2} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group name="1mdr00t0mesh_kao">
        <skinnedMesh
          geometry={nodes["1mdr00t0mesh_kao_1"].geometry}
          skeleton={nodes["1mdr00t0mesh_kao_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1mdr00t0mesh_kao_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["1mdr00t0mesh_kao_2"].geometry}
          skeleton={nodes["1mdr00t0mesh_kao_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["1mdr00t0mesh_kao_2"].material} />
          <PeOutline id={1} />
        </skinnedMesh>
      </group>

      <skinnedMesh
        geometry={nodes["1mdr00t0mesh_lower_teeth"].geometry}
        skeleton={nodes["1mdr00t0mesh_lower_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["1mdr00t0mesh_lower_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["1mdr00t0mesh_tongue"].geometry}
        skeleton={nodes["1mdr00t0mesh_tongue"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["1mdr00t0mesh_tongue"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["1mdr00t0mesh_upper_teeth"].geometry}
        skeleton={nodes["1mdr00t0mesh_upper_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["1mdr00t0mesh_upper_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>
    </group>
  );
}

useGLTF.preload([ANIMS, MODEL, WEAPON3]);

export default Madara1mdzbod1;
