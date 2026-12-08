import BootScreen from "@/src/scenes/boot/GameBootScreen.jsx";
import LoadingScreen1 from "@/src/scenes/boot/LoadingScreen1.jsx";
import LanguageSelector from "@/src/scenes/boot/GameLanguageOption.jsx";
import SplashScreens from "@/src/scenes/boot/SplashScreenLogos.jsx";
import OpeningIntro from "@/src/scenes/boot/OpeningIntro.jsx";

import LoadingScreen2 from "@/src/scenes/boot/LoadingScreen2.jsx";
import TitleScreen from "@/src/scenes/title/TitleScreen.jsx";
import PracticeBattle from "@/src/scenes/debugViewer/PracticeBattle.jsx";

export const GAME_SCENES = Object.freeze({
    BOOT_SCREEN: BootScreen,
    LOADING_SCREEN_1: LoadingScreen1,
    LANGUAGE_SELECTOR: LanguageSelector,
    SPLASH_SCREENS: SplashScreens,
    OPENING_INTRO: OpeningIntro,
    LOADING_SCREEN_2: LoadingScreen2,
    TITLE_SCREEN: TitleScreen,
    PRACTICE_BATTLE: PracticeBattle
});