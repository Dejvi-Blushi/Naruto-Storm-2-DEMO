import "@/src/lib/constants/gameConfig.js";

import {useLayoutEffect, useState, useEffect} from "react";
import {useGameSceneStore} from "./stores/useGameSceneStore.js";
import {useDisableControls} from "./stores/useDisableControls.js";
import PracticeBattle from "./scenes/debugViewer/PracticeBattle.jsx";

export default function App() {
  const GameScene = useGameSceneStore((state) => state.gameScene);

  const setDisableControls = useDisableControls(
    (bool) => bool.setDisableControls
  );

  const [isTouchScreenOnly, setIsTouchScreenOnly] = useState(false);
  const [isSupportedRatio, setIsSupportedRatio] = useState(true);

  useLayoutEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: coarse)");
    const hoverQuery = window.matchMedia("(hover: none)");

    setIsTouchScreenOnly(pointerQuery.matches && hoverQuery.matches);
  }, []);

  useEffect(() => {
    const updateViewport = () => {
      document.documentElement.style.zoom = "1";
      const {innerWidth, innerHeight} = window;
      const currentRatio = innerWidth / innerHeight;
      setIsSupportedRatio(currentRatio >= 1.2 && currentRatio <= 2.2);

      const scale = Math.min(innerWidth / 1920, innerHeight / 1080);
      document.documentElement.style.zoom = String(scale);
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);

    return () => {
      window.removeEventListener("resize", updateViewport);
      document.documentElement.style.zoom = "1";
    };
  }, []);

  useLayoutEffect(() => {
    setDisableControls(false);
  }, [GameScene]);

  if (isTouchScreenOnly) {
    return (
      <div className="main-kb-ratio-detection">
        No keyboard and mouse detected. Please use a device with both.
      </div>
    );
  }

  return (
    <>
      {!isSupportedRatio && (
        <div className="main-kb-ratio-detection">
          Unsupported screen ratio. Please resize the window or try on another
          device.
        </div>
      )}

      <div className="game-scene-wrapper">
        <PracticeBattle />
      </div>
    </>
  );
}
