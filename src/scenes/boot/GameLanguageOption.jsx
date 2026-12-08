import "./styles/GameLanguageOption.css";

import {useState, useEffect, useRef} from "react";
import {useDisableControls} from "@/src/stores/useDisableControls.js";
import {useGameSceneStore} from "@/src/stores/useGameSceneStore.js";
import {useAudioLanguageStore} from "@/src/stores/useAudioLanguageStore.js";

import {AUDIO_LANGUGAES} from "@/src/lib/constants/audioLanguages.js";
import {GAME_SCENES} from "@/src/lib/constants/gameScene.js";

import {playAudio} from "@/src/lib/utils.js";

import {
  enter_key,
  w_key,
  s_key,
  menu_option,
  menu_option_select
} from "@/src/assets/index.js";

export default function GameLanguageOption() {
  const [selectBarState, setSelectBarState] = useState(true);

  const menuOptionAudioRef = useRef(null);
  const menuOptionSelectAudioRef = useRef(null);

  const setGameScene = useGameSceneStore((state) => state.setGameScene);
  const setAudioLanguage = useAudioLanguageStore(
    (state) => state.setAudioLanguage
  );

  const setDisableControls = useDisableControls(
    (bool) => bool.setDisableControls
  );
  const disableControls = useDisableControls((bool) => bool.disableControls);

  useEffect(() => {
    if (disableControls) return;

    const handleKeyDown = (event) => {
      if (event.repeat) return;

      const key = event.key.toLowerCase();

      if (key === "w" || key === "s") {
        playAudio(menuOptionAudioRef);

        setSelectBarState((prevBar) => !prevBar);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [disableControls]);

  useEffect(() => {
    if (disableControls) return;

    const handleLanguageSelect = (event) => {
      if (event.key === "Enter") {
        menuOptionSelectAudioRef.current.play();

        if (selectBarState) {
          setAudioLanguage(AUDIO_LANGUGAES.JAPANESE);
        } else {
          setAudioLanguage(AUDIO_LANGUGAES.ENGLISH);
        }

        setDisableControls(true);

        const timeoutId = setTimeout(() => {
          setGameScene(GAME_SCENES.SPLASH_SCREENS);
        }, 2000);

        return () => clearTimeout(timeoutId);
      }
    };

    window.addEventListener("keydown", handleLanguageSelect);

    return () => {
      window.removeEventListener("keydown", handleLanguageSelect);
    };
  }, [disableControls]);

  return (
    <div className="language-scene-container3">
      <div className="option-container3">
        <div className="option-label3">Voice Language</div>
        <div className="option-select3">
          <div
            className={
              selectBarState ? "language-option-wo-effect3" : "language-option3"
            }
            data-text="English"
          >
            English
          </div>
          <div
            className={
              selectBarState ? "language-option3" : "language-option-wo-effect3"
            }
            data-text="Japanese"
          >
            Japanese
          </div>
          <div
            className={
              selectBarState
                ? "select-bar-effect-down3"
                : "select-bar-effect-up3"
            }
          ></div>
        </div>
      </div>
      <div className="button-bar-container3">
        <div className="confirm-btn-container3">
          <img src={enter_key} className="key-all3" />
          <div>Confirm</div>
        </div>
        <div className="down-btn-container3">
          <img src={w_key} className="key-all3" />
          <div>Up</div>
        </div>
        <div className="up-btn-container3">
          <img src={s_key} className="key-all3" />
          <div>Down</div>
        </div>
      </div>
      <div className={disableControls ? "language-scene-container-end3" : ""} />
      <div className="audio-container3">
        <audio src={menu_option} ref={menuOptionAudioRef} type="audio/wav" />
        <audio
          src={menu_option_select}
          ref={menuOptionSelectAudioRef}
          type="audio/wav"
        />
      </div>
    </div>
  );
}
