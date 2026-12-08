import {useEffect} from "react";

import {GAME_SCENES} from "@/src/lib/constants/gameScene";
import {useGameSceneStore} from "@/src/stores/useGameSceneStore";

import game_boot_screen from "@/src/assets/game_boot_screen/game_boot_screen.png";

export default function GameBootScreen() {
  const setGameScene = useGameSceneStore((state) => state.setGameScene);

  useEffect(() => {
    setTimeout(() => {
      setGameScene(GAME_SCENES.LOADING_SCREEN_1);
    }, 2500);
  }, []);

  return <img src={game_boot_screen} />;
}
