import "./TitleScreen.css";

import {useEffect, useRef, useState} from "react";

import {useGameSceneStore} from "@/src/stores/useGameSceneStore.js";
import {useDisableControls} from "@/src/stores/useDisableControls.js";

import {GAME_SCENES} from "@/src/lib/constants/gameScene.js";

import {cacheTexture, cacheAudio, playAudio} from "@/src/lib/utils.js";

import {Canvas} from "@react-three/fiber";
import {EffectComposer, Bloom} from "@react-three/postprocessing";

import Sky from "@/src/assets/mdsel/TitleSkyMesh.jsx";

import {
  title_logo,
  title_diamond,
  title_panel,
  title_copyright,
  back_key,
  enter_key,
  w_key,
  s_key,
  a_key,
  d_key,
  menu_option,
  menu_option_select,
  mouse_right,
  mouse_left,
  mouse_wheel,
  m_key,
  practice_bgm,
  menu_mode_select,
  menu_cancel,
  menu_window_popup,
  title_bgm1,
  title_bgm2,
  menu_background
} from "@/src/assets/index.js";

import {TitleBgm} from "./TitleBGM";

const preloadPracticeBattle = [
  m_key,
  mouse_left,
  mouse_right,
  mouse_wheel,
  s_key,
  w_key,
  a_key,
  d_key,
  enter_key,
  menu_background
];

export default function TitleScreen() {
  const [enterKeyPressed, setEnterKeyPressed] = useState(false);
  const [backKeyPressed, setBackKeyPressed] = useState(false);

  const [selectBarState, setSelectBarState] = useState(false);

  const bgmRef = useRef(null);

  const menuModeSelectSfxRef = useRef(null);
  const menuCancelSfxRef = useRef(null);
  const menuOptionSfxRef = useRef(null);
  const menuOptionSelectSfxRef = useRef(null);
  const menuWindowPopoutSfxRef = useRef(null);

  const setGameScene = useGameSceneStore((state) => state.setGameScene);

  const setDisableControls = useDisableControls(
    (bool) => bool.setDisableControls
  );
  const disableControls = useDisableControls((bool) => bool.disableControls);

  useEffect(() => {
    if (enterKeyPressed || backKeyPressed) return;

    const timeoutId = setTimeout(() => {
      setDisableControls(true);

      const timeoutId = setTimeout(() => {
        setGameScene(GAME_SCENES.OPENING_INTRO);
      }, 1900);

      return () => clearTimeout(timeoutId);
    }, 61260);

    return () => clearTimeout(timeoutId);
  }, [enterKeyPressed, backKeyPressed]);

  useEffect(() => {
    if (disableControls) return;

    if (!enterKeyPressed) {
      const handleBackKeyDown = (event) => {
        if (event.repeat) return;

        if (event.key === "Backspace") {
          setBackKeyPressed((prevState) => !prevState);

          playAudio(menuCancelSfxRef);
        }
      };

      window.addEventListener("keydown", handleBackKeyDown);

      return () => {
        window.removeEventListener("keydown", handleBackKeyDown);
      };
    }
  }, [enterKeyPressed, disableControls]);

  useEffect(() => {
    if (disableControls) return;

    if (backKeyPressed) {
      const handleKeyDown = (event) => {
        if (event.repeat) return;
        const key = event.key.toLowerCase();

        if (key === "w" || key === "s") {
          playAudio(menuOptionSfxRef);

          setSelectBarState((prevBar) => !prevBar);
        }
      };

      window.addEventListener("keydown", handleKeyDown);

      const handleQuitGame = (event) => {
        if (event.repeat) return;

        if (event.key === "Enter") {
          playAudio(menuOptionSelectSfxRef);

          if (selectBarState) {
            setDisableControls(true);

            const timeoutId = setTimeout(() => {
              setGameScene(GAME_SCENES.BOOT_SCREEN);
            }, 1900);

            return () => clearTimeout(timeoutId);
          } else {
            setBackKeyPressed(false);
          }
        }
      };

      window.addEventListener("keydown", handleQuitGame);

      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("keydown", handleQuitGame);
      };
    } else {
      setSelectBarState(false);
    }
  }, [backKeyPressed, selectBarState, disableControls]);

  useEffect(() => {
    if (disableControls) return;

    if (!backKeyPressed) {
      const handleEnterKeyDown = (event) => {
        if (event.repeat) return;

        if (event.key === "Enter") {
          setEnterKeyPressed(true);

          menuModeSelectSfxRef.current.play();
          bgmRef.current?.fadeIn();

          const timeoutId = setTimeout(() => {
            menuWindowPopoutSfxRef.current.play();
          }, 700);

          const timeoutId2 = setTimeout(() => {
            setDisableControls(true);
          }, 3000);

          return () => {
            clearTimeout(timeoutId);
            clearTimeout(timeoutId2);
          };
        }
      };

      window.addEventListener("keydown", handleEnterKeyDown);

      return () => {
        window.removeEventListener("keydown", handleEnterKeyDown);
      };
    }
  }, [disableControls, backKeyPressed]);

  useEffect(() => {
    if (!enterKeyPressed) return;

    const assetDownloads = Promise.all([
      ...preloadPracticeBattle.map(cacheTexture),
      cacheAudio(practice_bgm)
    ]);

    const timeoutId = assetDownloads.then(() => {
      setTimeout(() => {
        setGameScene(GAME_SCENES.PRACTICE_BATTLE);
      }, 4900);
    });

    return () => clearTimeout(timeoutId);
  }, [enterKeyPressed]);

  return (
    <>
      <div className="scene-fade-in5"></div>
      {disableControls && <div className="scene-fade-out5" />}
      <div className="main-ui-container5">
        <div className="logo-containers5">
          <div className="title-logo5">
            <img src={title_logo} />
          </div>
          <div className="title-panel-container5">
            <img
              src={title_panel}
              className={
                enterKeyPressed ? "panel-text-fadeout5" : "panel-text5"
              }
            ></img>
            <img
              src={title_diamond}
              className={
                enterKeyPressed ? "panel-diamond-fadeout5" : "panel-diamond5"
              }
            />
          </div>
          <div className="title-copyright5">
            <img src={title_copyright} />
          </div>
        </div>
        {enterKeyPressed ||
          (!disableControls && (
            <>
              {backKeyPressed ? (
                <div className="back-button-bar-container5">
                  <div className="confirm-btn-container5">
                    <img src={enter_key} className="key-all5" />
                    <div>Confirm</div>
                  </div>
                  <div className="back-btn-container5">
                    <img src={back_key} className="key-all5" />
                    <div>Back</div>
                  </div>
                  <div className="down-btn-container5">
                    <img src={w_key} className="key-all5" />
                    <div>Up</div>
                  </div>
                  <div className="up-btn-container5">
                    <img src={s_key} className="key-all5" />
                    <div>Down</div>
                  </div>
                </div>
              ) : (
                <div className="button-bar-container5">
                  <div className="quit-btn-container5">
                    <img src={back_key} className="key-all5" />
                    <div>Quit Game</div>
                  </div>
                </div>
              )}
            </>
          ))}
      </div>
      {backKeyPressed && (
        <div className="ui-option-backspace-container5">
          <div className="ui-option-backspace5">
            <div className="quit-option-label5">
              Do you really want to quit?
            </div>
            <div className="quit-option-select5">
              <div
                data-text="Yes"
                className={
                  !selectBarState ? "quit-option-wo-effect5" : "quit-option5"
                }
              >
                Yes
              </div>
              <div
                data-text="No"
                className={
                  selectBarState ? "quit-option-wo-effect5" : "quit-option5"
                }
              >
                No
              </div>
              <div
                className={
                  selectBarState
                    ? "select-bar-effect-up5"
                    : "select-bar-effect-down5"
                }
              ></div>
            </div>
          </div>
        </div>
      )}
      {enterKeyPressed && (
        <div className="ui-option-enter-container5">
          <div className="ui-option-enter5">Loading Model Viewer...</div>
        </div>
      )}
      <div className="audio-container5" hidden={true}>
        <TitleBgm ref={bgmRef} src1={title_bgm1} src2={title_bgm2} />

        <div className="bgm-container5"></div>
        <div className="sfx-container5">
          <audio
            ref={menuModeSelectSfxRef}
            src={menu_mode_select}
            type="audio/wav"
          />
          <audio ref={menuCancelSfxRef} src={menu_cancel} type="audio/wav" />
          <audio src={menu_option} ref={menuOptionSfxRef} type="audio/wav" />
          <audio
            src={menu_option_select}
            ref={menuOptionSelectSfxRef}
            type="audio/wav"
          />
          <audio
            src={menu_window_popup}
            ref={menuWindowPopoutSfxRef}
            type="audio/wav"
          />
        </div>
      </div>
      <Canvas flat resize={{offsetSize: true}}>
        <EffectComposer>
          <Bloom mipmapBlur luminanceThreshold={1} />
        </EffectComposer>
        <Sky />
      </Canvas>
    </>
  );
}
