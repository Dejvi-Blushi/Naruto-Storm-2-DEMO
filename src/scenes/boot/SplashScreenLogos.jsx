import "./styles/SplashScreenLogos.css";

import {useEffect, useState} from "react";

import {useGameSceneStore} from "@/src/stores/useGameSceneStore";

import {GAME_SCENES} from "@/src/lib/constants/gameScene";

import {bng, cc2, criware} from "@/src/assets/index.js";

const logoArr = [bng, cc2, criware];

const setClassName = (cssState) => {
  if (cssState === 0) return "logo-fade-in4";
  if (cssState === 1) return "logo-stay4";
  if (cssState === 2) return "logo-fade-out4";
};

export default function SplashScreenLogos() {
  const [logoState, setLogoState] = useState(0);
  const [cssState, setCssState] = useState(0);

  const setGameScene = useGameSceneStore((state) => state.setGameScene);

  useEffect(() => {
    const intervalId = setInterval(
      () => {
        if (logoState === logoArr.length - 1 && cssState === 2) {
          clearInterval(intervalId);
          setGameScene(GAME_SCENES.OPENING_INTRO);
          return;
        }

        setCssState((prevCssState) => {
          if (prevCssState === 2) {
            setLogoState((prevLogoState) => {
              if (prevLogoState === logoArr.length - 1) {
                return prevLogoState;
              }

              return prevLogoState + 1;
            });

            return 0;
          }
          return prevCssState + 1;
        });
      },
      cssState === 1 ? 3000 : 500
    );

    return () => {
      clearInterval(intervalId);
    };
  }, [cssState]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Enter" && cssState === 1) {
        setCssState((prevCssState) => prevCssState + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [cssState]);

  return (
    <div className="splash-logos-container4">
      <img className={setClassName(cssState)} src={logoArr[logoState]}></img>
    </div>
  );
}
