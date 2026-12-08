import { create } from 'zustand';
import { GAME_SCENES } from "@/src/lib/constants/gameScene";

export const useGameSceneStore = create((set) => ({
    gameScene: GAME_SCENES.BOOT_SCREEN,
    setGameScene: (scene) => set({ gameScene: scene }),
}));