import {useLayoutEffect, useRef} from "react";
import {useGLTF, useAnimations} from "@react-three/drei";

import {PeOutline} from "@/src/shaders/postProcessing/PeOutlines.jsx";
import {ShaderF001} from "@/src/shaders/ShaderF001.jsx";
import {ShaderF00A} from "@/src/shaders/ShaderF00A.jsx";

import {useHideUnusedArmatures} from "@/src/hooks/useHideUnusedArmatures";
import {useCharacterAnimations} from "@/src/hooks/useCharacterAnimations.js";
import {useUvAnimation} from "@/src/hooks/useUvAnimation.jsx";

import {ANIMATIONS} from "../../lib/data/animations";

const ANIMS = ANIMATIONS.char2fou.animPath;

const FACIAL_ANIM = ANIMATIONS.char2fou.facialAnim;

const MODEL = `${import.meta.env.BASE_URL}characters/2fou/2foubod1.glb`;
const WEAPON = `${import.meta.env.BASE_URL}characters/2fou/2fouacc1.glb`;

function Minato2foubod1({
  hiddenMeshes,
  animation,
  isFacialAnimDisabled,
  ...props
}) {
  const group = useRef();
  const {nodes} = useGLTF(MODEL);
  const animations = useCharacterAnimations(ANIMS);
  const {actions} = useAnimations(animations, group);
  const {nodes: weaponNodes} = useGLTF(WEAPON);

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

      <primitive object={nodes["2fou00t0_trall"]} />

      <primitive object={weaponNodes["2jgn00t0_trall"]} />

      <primitive object={weaponNodes["2jgn01t0_trall2"]} />

      <skinnedMesh
        geometry={weaponNodes["2jgnbodymesh"].geometry}
        skeleton={weaponNodes["2jgnbodymesh"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={weaponNodes["2jgnbodymesh"].material} />
        <PeOutline id={9} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={weaponNodes["2jgnbody2mesh"].geometry}
        skeleton={weaponNodes["2jgnbody2mesh"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={weaponNodes["2jgnbody2mesh"].material} />
        <PeOutline id={9} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2fou00t0mesh_eye_l"].geometry}
        skeleton={nodes["2fou00t0mesh_eye_l"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["2fou00t0mesh_eye_l"].material}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          uvController={uvControl(nodes["2fou00t0mesh_eye_l"].material)}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2fou00t0mesh_eye_r"].geometry}
        skeleton={nodes["2fou00t0mesh_eye_r"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={nodes["2fou00t0mesh_eye_r"].material}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          uvController={uvControl(nodes["2fou00t0mesh_eye_r"].material)}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <group name="2fou00t0mesh_body">
        <skinnedMesh
          geometry={nodes["2fou00t0mesh_body_1"].geometry}
          skeleton={nodes["2fou00t0mesh_body_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_body_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2fou00t0mesh_body_2"].geometry}
          skeleton={nodes["2fou00t0mesh_body_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_body_2"].material} />
          <PeOutline id={4} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2fou00t0mesh_body_3"].geometry}
          skeleton={nodes["2fou00t0mesh_body_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_body_3"].material} />
          <PeOutline id={1} />
        </skinnedMesh>
      </group>

      <group
        name="2fou00t0mesh_cape"
        visible={!hiddenMeshes.includes("2fou00t0mesh_cape")}
      >
        <skinnedMesh
          geometry={nodes["2fou00t0mesh_cape_1"].geometry}
          skeleton={nodes["2fou00t0mesh_cape_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_cape_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2fou00t0mesh_cape_2"].geometry}
          skeleton={nodes["2fou00t0mesh_cape_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_cape_2"].material} />
          <PeOutline id={4} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="2fou00t0mesh_jacket"
        visible={!hiddenMeshes.includes("2fou00t0mesh_jacket")}
      >
        <skinnedMesh
          geometry={nodes["2fou00t0mesh_jacket"].geometry}
          skeleton={nodes["2fou00t0mesh_jacket"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_jacket"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group name="2fou00t0mesh_kami">
        <skinnedMesh
          geometry={nodes["2fou00t0mesh_kami_1"].geometry}
          skeleton={nodes["2fou00t0mesh_kami_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_kami_1"].material} />
          <PeOutline id={2} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2fou00t0mesh_kami_2"].geometry}
          skeleton={nodes["2fou00t0mesh_kami_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_kami_2"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2fou00t0mesh_kami_3"].geometry}
          skeleton={nodes["2fou00t0mesh_kami_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_kami_3"].material} />
          <PeOutline id={4} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group name="2fou00t0mesh_kao">
        <skinnedMesh
          geometry={nodes["2fou00t0mesh_kao_1"].geometry}
          skeleton={nodes["2fou00t0mesh_kao_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_kao_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2fou00t0mesh_kao_2"].geometry}
          skeleton={nodes["2fou00t0mesh_kao_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2fou00t0mesh_kao_2"].material} />
          <PeOutline id={1} />
        </skinnedMesh>
      </group>

      <skinnedMesh
        geometry={nodes["2fou00t0mesh_lower_teeth"].geometry}
        skeleton={nodes["2fou00t0mesh_lower_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2fou00t0mesh_lower_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2fou00t0mesh_tongue"].geometry}
        skeleton={nodes["2fou00t0mesh_tongue"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2fou00t0mesh_tongue"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2fou00t0mesh_upper_teeth"].geometry}
        skeleton={nodes["2fou00t0mesh_upper_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2fou00t0mesh_upper_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>
    </group>
  );
}

useGLTF.preload([ANIMS, MODEL, WEAPON]);

export default Minato2foubod1;
