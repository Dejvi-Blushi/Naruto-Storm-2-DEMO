import "./styles/PracticeBattle.css";

import {Suspense, useEffect, useState} from "react";

import {Canvas} from "@react-three/fiber";
import {OrbitControls} from "@react-three/drei";

import {
  CHAR_LIST,
  BG_COLORS,
  LIGHT_DIRECTIONS
} from "@/src/lib/constants/practiceMenu";

import {
  mouse_right,
  mouse_left,
  mouse_wheel,
  m_key,
  a_key,
  w_key,
  s_key,
  d_key,
  enter_key,
  practice_bgm
} from "@/src/assets/index.js";

import {getDefaultCostume, getDefaultAnimation} from "@/src/lib/utils";

import {PeOutlines} from "@/src/shaders/postProcessing/PeOutlines.jsx";

import PracticeMenu from "./PracticeMenu";
import {PracticeBgm} from "./PracticeBgm";

export default function PracticeBattle() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [menuState, setMenuState] = useState({
    character: CHAR_LIST[0],
    costume: getDefaultCostume(CHAR_LIST[0]),
    animation: getDefaultAnimation(CHAR_LIST[0]),
    bgCol: Object.values(BG_COLORS)[0],
    lightDir: Object.values(LIGHT_DIRECTIONS)[0],
    grid: true,
    music: true
  });

  const SelectedModel = menuState.costume.Component;

  useEffect(() => {
    const handleMenuToggle = (event) => {
      if (event.repeat) return;

      const key = event.key.toLowerCase();

      if (key === "m") {
        setIsMenuOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleMenuToggle);

    return () => {
      window.removeEventListener("keydown", handleMenuToggle);
    };
  }, []);

  return (
    <>
      <div className="scene-fadein6"></div>
      <div className="ui-container6">
        <div className="parctice-bar-container6">
          <div className="first-key-container6">
            {isMenuOpen ? (
              <>
                <img src={d_key} className="key-all6_2" />
                <div>Right</div>
              </>
            ) : (
              <>
                <img src={mouse_left} className="key-all6" />
                <div>Rotate Camera</div>
              </>
            )}
          </div>
          <div className="rest-keys-container6">
            {isMenuOpen ? (
              <>
                <img src={s_key} className="key-all6_2" />
                <div>Down</div>
              </>
            ) : (
              <>
                <img src={mouse_right} className="key-all6" />
                <div>Move Camera</div>
              </>
            )}
          </div>

          {isMenuOpen && (
            <div className="rest-keys-container6">
              <img src={w_key} className="key-all6_2" />
              <div>Up</div>
            </div>
          )}

          {isMenuOpen && (
            <div className="rest-keys-container6">
              <img src={a_key} className="key-all6_2" />
              <div>Left</div>
            </div>
          )}
          <div className="rest-keys-container6">
            {isMenuOpen ? (
              <>
                <img src={enter_key} className="key-all6_2" />
                <div>Select</div>
              </>
            ) : (
              <>
                <img src={mouse_wheel} className="key-all6" />
                <div>Zoom Camera</div>
              </>
            )}
          </div>

          <div className="rest-keys-container6">
            <img src={m_key} className="key-all6_2" />
            <div>{isMenuOpen ? "Hide" : "Show"} Menu</div>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <PracticeMenu menuState={menuState} setMenuState={setMenuState} />
      )}
      <PracticeBgm
        src={practice_bgm}
        muted={!menuState.music}
        loopStartMs={34720}
      />
      <Canvas
        resize={{offsetSize: true}}
        onCreated={({gl}) => {
          gl.domElement.style.filter = "blur(0.5px)";
        }}
        camera={{
          makeDefault: true,
          far: 1000,
          near: 0.1,
          fov: 22.895,
          position: [0, 1.2, 5.5]
        }}
        flat
      >
        <color attach="background" args={[menuState.bgCol]} />

        <PeOutlines />

        <Suspense fallback={null}>
          {SelectedModel && (
            <SelectedModel
              animation={menuState.animation.animClip}
              isFacialAnimDisabled={menuState.animation.isFacialAnimDisabled}
              hiddenMeshes={menuState.costume.hiddenMeshes ?? []}
              secondMaterials={menuState.costume.secondMaterials ?? []}
            />
          )}
        </Suspense>

        <ambientLight intensity={1} color="#ffffff" />

        <directionalLight
          position={menuState.lightDir}
          intensity={2}
          color="#ffffff"
        />
        <OrbitControls
          target={[0, 0.8, 0.8]}
          minDistance={0.5}
          maxDistance={20}
          enableDamping
        />
        <gridHelper visible={menuState.grid} args={[10, 27]} />
      </Canvas>
    </>
  );
}
