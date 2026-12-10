import {useLayoutEffect, useRef} from "react";
import {useGLTF, useAnimations} from "@react-three/drei";

import {PeOutline} from "@/src/shaders/postProcessing/PeOutlines.jsx";
import {ShaderF001} from "@/src/shaders/ShaderF001.jsx";
import {ShaderF00A} from "@/src/shaders/ShaderF00A.jsx";

import {useCharacterAnimations} from "@/src/hooks/useCharacterAnimations.js";
import {useUvAnimation} from "@/src/hooks/useUvAnimation.jsx";

import {ANIMATIONS} from "../../lib/data/animations";

const MODEL = `${import.meta.env.BASE_URL}characters/2nrt/2nrtbod1.glb`;
const ANIMS = ANIMATIONS.char2nrt.animPath;

const FACIAL_ANIM = ANIMATIONS.char2nrt.facialAnim;

function Naruto2nrtbod1({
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

  return (
    <group ref={group} {...props} dispose={null}>
      {empties}

      <primitive object={nodes["2nrt00t0_trall"]} />

      <skinnedMesh
        geometry={nodes["2nrt00t0mesh_eye_l"].geometry}
        skeleton={nodes["2nrt00t0mesh_eye_l"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={check2ndMaterial(
            "2nrt00t0material2_eye_l",
            "2nrt00t0mesh_eye_l"
          )}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          celShade={!secondMaterials.length}
          uvController={uvControl(
            check2ndMaterial("2nrt00t0material2_eye_l", "2nrt00t0mesh_eye_l")
          )}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2nrt00t0mesh_eye_r"].geometry}
        skeleton={nodes["2nrt00t0mesh_eye_r"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A
          source={check2ndMaterial(
            "2nrt00t0material2_eye_r",
            "2nrt00t0mesh_eye_r"
          )}
          uvOffset={[0.25, 0.25]}
          uvScale={[0.5, 0.5]}
          celShade={!secondMaterials.length}
          uvController={uvControl(
            check2ndMaterial("2nrt00t0material2_eye_r", "2nrt00t0mesh_eye_r")
          )}
        />
        <PeOutline id={1} />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2nrt00t0mesh_kami"].geometry}
        skeleton={nodes["2nrt00t0mesh_kami"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2nrt00t0mesh_kami"].material} />
        <PeOutline id={3} />
      </skinnedMesh>

      <group
        name={"2nrt00t0mesh_kami2"}
        visible={!hiddenMeshes.includes("2nrt00t0mesh_kami2")}
      >
        <skinnedMesh
          geometry={nodes["2nrt00t0mesh_kami2"].geometry}
          skeleton={nodes["2nrt00t0mesh_kami2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrt00t0mesh_kami2"].material} />
          <PeOutline id={3} />
        </skinnedMesh>
      </group>

      <skinnedMesh
        geometry={nodes["2nrt00t0mesh_lower_teeth"].geometry}
        skeleton={nodes["2nrt00t0mesh_lower_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2nrt00t0mesh_lower_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2nrt00t0mesh_tongue"].geometry}
        skeleton={nodes["2nrt00t0mesh_tongue"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2nrt00t0mesh_tongue"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <skinnedMesh
        geometry={nodes["2nrt00t0mesh_upper_teeth"].geometry}
        skeleton={nodes["2nrt00t0mesh_upper_teeth"].skeleton}
        frustumCulled={false}
      >
        <ShaderF00A source={nodes["2nrt00t0mesh_upper_teeth"].material} />
        <PeOutline id={1} />
        <ShaderF001 />
      </skinnedMesh>

      <group name="2nrt00t0mesh_body">
        <skinnedMesh
          geometry={nodes["2nrt00t0mesh_body_1"].geometry}
          skeleton={nodes["2nrt00t0mesh_body_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrt00t0mesh_body_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2nrt00t0mesh_body_2"].geometry}
          skeleton={nodes["2nrt00t0mesh_body_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrt00t0mesh_body_2"].material} />
          <PeOutline id={2} />
        </skinnedMesh>
      </group>

      <group
        name="2nrt00t0mesh_kami1"
        visible={!hiddenMeshes.includes("2nrt00t0mesh_kami1")}
      >
        <skinnedMesh
          geometry={nodes["2nrt00t0mesh_kami1_1"].geometry}
          skeleton={nodes["2nrt00t0mesh_kami1_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrt00t0mesh_kami1_1"].material} />
          <PeOutline id={1} />
          <ShaderF001 />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2nrt00t0mesh_kami1_2"].geometry}
          skeleton={nodes["2nrt00t0mesh_kami1_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrt00t0mesh_kami1_2"].material} />
          <PeOutline id={2} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2nrt00t0mesh_kami1_3"].geometry}
          skeleton={nodes["2nrt00t0mesh_kami1_3"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A source={nodes["2nrt00t0mesh_kami1_3"].material} />
          <PeOutline id={3} />
        </skinnedMesh>
      </group>

      <group name="2nrt00t0mesh_kao">
        <skinnedMesh
          geometry={nodes["2nrt00t0mesh_kao_1"].geometry}
          skeleton={nodes["2nrt00t0mesh_kao_1"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A
            source={check2ndMaterial(
              "2nrt00t0material2_body",
              "2nrt00t0mesh_kao_1"
            )}
          />
          <PeOutline id={1} />
        </skinnedMesh>

        <skinnedMesh
          geometry={nodes["2nrt00t0mesh_kao_2"].geometry}
          skeleton={nodes["2nrt00t0mesh_kao_2"].skeleton}
          frustumCulled={false}
        >
          <ShaderF00A
            source={check2ndMaterial(
              "2nrt00t0material2_body",
              "2nrt00t0mesh_kao_2"
            )}
          />
          <PeOutline id={1} />

          <ShaderF001 />
        </skinnedMesh>
      </group>
    </group>
  );
}

useGLTF.preload([ANIMS, MODEL]);

export default Naruto2nrtbod1;
