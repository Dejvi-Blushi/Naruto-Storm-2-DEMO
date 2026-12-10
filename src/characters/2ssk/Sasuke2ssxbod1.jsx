import {useLayoutEffect, useRef} from "react";
import {useGLTF, useAnimations} from "@react-three/drei";

import {PeOutline} from "@/src/shaders/postProcessing/PeOutlines.jsx";
import {ShaderF001} from "@/src/shaders/ShaderF001.jsx";
import {ShaderF00A} from "@/src/shaders/ShaderF00A.jsx";

import {useHideUnusedArmatures} from "@/src/hooks/useHideUnusedArmatures";
import {useCharacterAnimations} from "@/src/hooks/useCharacterAnimations.js";
import {useUvAnimation} from "@/src/hooks/useUvAnimation.jsx";

import {ANIMATIONS} from "../../lib/data/animations";

const MODEL = `${import.meta.env.BASE_URL}characters/2ssk/2ssxbod1.glb`;
const WEAPON = `${import.meta.env.BASE_URL}characters/2ssk/2sskacc1.glb`;
const ANIMS = ANIMATIONS.char2ssk.animPath;

const FACIAL_ANIM = ANIMATIONS.char2ssk.facialAnim;

function Sasuke2ssxbod1({
  animation,
  isFacialAnimDisabled,
  hiddenMeshes,
  secondMaterials,
  ...props
}) {
  const group = useRef();
  const {nodes} = useGLTF(MODEL);
  const animations = useCharacterAnimations(ANIMS);
  const {actions} = useAnimations(animations, group);
  const {nodes: weaponNodes} = useGLTF(WEAPON);

  const check2ndMaterial = (material, mesh) =>
    nodes[secondMaterials.includes(material) ? material : mesh].material;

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
      <primitive object={weaponNodes["2ssk00t0_sword01trall"]} />

      <primitive object={nodes["2ssk00t0_trall"]} />

      <skinnedMesh
        geometry={weaponNodes["2ssk00t0mesh_sword01"].geometry}
        skeleton={weaponNodes["2ssk00t0mesh_sword01"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={weaponNodes["2ssk00t0mesh_sword01"].material} />
        <PeOutline id={0} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2ssk00t0mesh_eye_l"].geometry}
        skeleton={nodes["2ssk00t0mesh_eye_l"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={check2ndMaterial(
            "2ssk00t0material2_eye_l",
            "2ssk00t0mesh_eye_l"
          )}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          celShade={!secondMaterials.length}
          uvController={uvControl(
            check2ndMaterial("2ssk00t0material2_eye_l", "2ssk00t0mesh_eye_l")
          )}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2ssk00t0mesh_eye_r"].geometry}
        skeleton={nodes["2ssk00t0mesh_eye_r"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={check2ndMaterial(
            "2ssk00t0material2_eye_r",
            "2ssk00t0mesh_eye_r"
          )}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          celShade={!secondMaterials.length}
          uvController={uvControl(
            check2ndMaterial("2ssk00t0material2_eye_r", "2ssk00t0mesh_eye_r")
          )}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2ssk00t0mesh_lower_teeth"].geometry}
        skeleton={nodes["2ssk00t0mesh_lower_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2ssk00t0mesh_lower_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2ssk00t0mesh_sword02"].geometry}
        skeleton={nodes["2ssk00t0mesh_sword02"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2ssk00t0mesh_sword02"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2ssk00t0mesh_tongue"].geometry}
        skeleton={nodes["2ssk00t0mesh_tongue"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2ssk00t0mesh_tongue"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2ssk00t0mesh_upper_teeth"].geometry}
        skeleton={nodes["2ssk00t0mesh_upper_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2ssk00t0mesh_upper_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <group name="2ssk00t0mesh_body">
        <skinnedMesh
          geometry={nodes["2ssk00t0mesh_body_1"].geometry}
          skeleton={nodes["2ssk00t0mesh_body_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2ssk00t0mesh_body_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2ssk00t0mesh_body_2"].geometry}
          skeleton={nodes["2ssk00t0mesh_body_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2ssk00t0mesh_body_2"].material} />
          <PeOutline id={2} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group
        name="2ssk00t0mesh_body2"
        visible={!hiddenMeshes.includes("2ssk00t0mesh_body2")}
      >
        <skinnedMesh
          geometry={nodes["2ssk00t0mesh_body2_1"].geometry}
          skeleton={nodes["2ssk00t0mesh_body2_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2ssk00t0mesh_body2_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2ssk00t0mesh_body2_2"].geometry}
          skeleton={nodes["2ssk00t0mesh_body2_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2ssk00t0mesh_body2_2"].material} />
          <PeOutline id={3} />
        </skinnedMesh>
      </group>

      <group
        name="2ssk00t0mesh_body3"
        visible={!hiddenMeshes.includes("2ssk00t0mesh_body3")}
      >
        <skinnedMesh
          geometry={nodes["2ssk00t0mesh_body3"].geometry}
          skeleton={nodes["2ssk00t0mesh_body3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2ssk00t0mesh_body3"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group name="2ssk00t0mesh_kami">
        <skinnedMesh
          geometry={nodes["2ssk00t0mesh_kami_1"].geometry}
          skeleton={nodes["2ssk00t0mesh_kami_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2ssk00t0mesh_kami_1"].material} />
          <PeOutline id={2} />
        </skinnedMesh>
        <skinnedMesh
          geometry={nodes["2ssk00t0mesh_kami_2"].geometry}
          skeleton={nodes["2ssk00t0mesh_kami_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2ssk00t0mesh_kami_2"].material} />
          <PeOutline id={2} />
          <ShaderF001 />
        </skinnedMesh>
      </group>

      <group name="2ssk00t0mesh_kao">
        <skinnedMesh
          geometry={nodes["2ssk00t0mesh_kao_1"].geometry}
          skeleton={nodes["2ssk00t0mesh_kao_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2ssk00t0mesh_kao_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2ssk00t0mesh_kao_2"].geometry}
          skeleton={nodes["2ssk00t0mesh_kao_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2ssk00t0mesh_kao_2"].material} />
          <PeOutline id={1} />
        </skinnedMesh>
      </group>
    </group>
  );
}

useGLTF.preload([ANIMS, MODEL, WEAPON]);

export default Sasuke2ssxbod1;
