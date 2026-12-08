import {useEffect, useRef} from "react";

import {useGameSceneStore} from "@/src/stores/useGameSceneStore";
import {useAudioLanguageStore} from "@/src/stores/useAudioLanguageStore";

import {GAME_SCENES} from "@/src/lib/constants/gameScene";
import {AUDIO_LANGUGAES} from "@/src/lib/constants/audioLanguages";

import {
  opening,
  opening_bgm,
  opening_en,
  opening_jp
} from "@/src/assets/index.js";

export default function OpeningIntro() {
  const openingRef = useRef(null);
  const openingBgmRef = useRef(null);

  const setGameScene = useGameSceneStore((state) => state.setGameScene);
  const audioLanguage = useAudioLanguageStore((state) => state.audioLanguage);

  useEffect(() => {
    const handleSkip = (event) => {
      if (event.key === "Enter" && openingRef.current.currentTime >= 1) {
        setGameScene(GAME_SCENES.LOADING_SCREEN_2);
      }
    };

    const timeoutId = setTimeout(() => {
      openingBgmRef.current.play();
    }, 19500);

    openingRef.current.onended = () =>
      setGameScene(GAME_SCENES.LOADING_SCREEN_2);

    window.addEventListener("keydown", handleSkip);

    return () => {
      window.removeEventListener("keydown", handleSkip);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <video
        ref={openingRef}
        src={opening}
        type="video/mp4"
        width="1920px"
        height="1080px"
        autoPlay
        disablePictureInPicture
      />
      <audio
        src={
          audioLanguage === AUDIO_LANGUGAES.ENGLISH ? opening_en : opening_jp
        }
        autoPlay
        type="audio/wav"
      />
      <audio src={opening_bgm} ref={openingBgmRef} type="audio/wav" />
    </>
  );
}
