import {GAME_SCENES} from "@/src/lib/constants/gameScene";

import LoadingScreens from "@/src/components/LoadingScreens";

import {
  enter_key,
  w_key,
  s_key,
  menu_option,
  menu_option_select,
  key_bar,
  select_bar,
  background_img,
  bng,
  cc2,
  criware,
  opening,
  opening_bgm,
  opening_en,
  opening_jp
} from "@/src/assets/index.js";

const preloadLangTextures = [
  enter_key,
  w_key,
  s_key,
  key_bar,
  select_bar,
  background_img,
  bng,
  cc2,
  criware
];

const preloadLangAudio = [
  menu_option,
  menu_option_select,
  opening_bgm,
  opening_en,
  opening_jp
];

const openingMp4 = [opening];

export default function LoadingScreen1() {
  return (
    <LoadingScreens
      gameScene={GAME_SCENES.LANGUAGE_SELECTOR}
      textures={preloadLangTextures}
      audios={preloadLangAudio}
      videos={openingMp4}
    />
  );
}
