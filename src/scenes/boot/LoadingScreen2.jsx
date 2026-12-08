import {GAME_SCENES} from "@/src/lib/constants/GameScene";

import LoadingScreens from "@/src/components/LoadingScreens";

import {
  title_logo,
  title_diamond,
  title_panel,
  title_copyright,
  back_key,
  menu_mode_select,
  menu_cancel,
  menu_window_popup,
  title_bgm1,
  title_bgm2,
  select_bar2,
  title_option,
  title_option2
} from "@/src/assets/index.js";

export default function LoadingScreen2() {
  const preloadTitleScreen = [
    title_logo,
    title_diamond,
    title_panel,
    title_copyright,
    back_key,
    select_bar2,
    title_option,
    title_option2
  ];

  const preloadTitleAudio = [
    menu_mode_select,
    menu_cancel,
    menu_window_popup,
    title_bgm1,
    title_bgm2
  ];

  return (
    <LoadingScreens
      gameScene={GAME_SCENES.TITLE_SCREEN}
      textures={preloadTitleScreen}
      audios={preloadTitleAudio}
    />
  );
}
