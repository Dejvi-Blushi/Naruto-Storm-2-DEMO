import {useState, useEffect} from "react";

import "./LoadingScreens.css";

import {percentageFormat} from "../lib/utils";

import {useGameSceneStore} from "../stores/useGameSceneStore";

import {cacheTexture, cacheVideo, cacheAudio} from "../lib/utils";
import {useDisableControls} from "../stores/useDisableControls.js";

export default function LoadingScreens({gameScene, textures, videos, audios}) {
  const [percentage, setPercentage] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const setDisableControls = useDisableControls(
    (bool) => bool.setDisableControls
  );

  const setGameScene = useGameSceneStore((state) => state.setGameScene);

  useEffect(() => {
    const timeoutId = new Promise((resolve) => {
      setTimeout(() => {
        const intervalId = setInterval(() => {
          setPercentage((prev) => {
            if (prev >= 100) {
              clearInterval(intervalId);
              resolve();
              return 100;
            }
            return prev + 1;
          });
        }, 20);
      }, 1000);
    });

    const assetDownloads = Promise.all([
      ...(textures || []).map(cacheTexture),
      ...(videos || []).map(cacheVideo),
      ...(audios || []).map(cacheAudio)
    ]);

    Promise.all([timeoutId, assetDownloads]).then(() => {
      setIsLoaded(true);
    });

    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      const timeoutId = setTimeout(() => {
        setDisableControls(true);
        setGameScene(gameScene);
      }, 1200);

      return () => clearTimeout(timeoutId);
    }
  }, [isLoaded]);

  return (
    <div className="loading-container2">
      <div className="loading-logo-container2">
        <span>L</span>
        <span>&nbsp;</span>
        <span>O</span>
        <span>&nbsp;</span>
        <span>A</span>
        <span>&nbsp;</span>
        <span>D</span>
        <span>&nbsp;</span>
        <span>I</span>
        <span>&nbsp;</span>
        <span>N</span>
        <span>&nbsp;</span>
        <span>G</span>
      </div>
      <div className="percentage-logo-container2">
        {percentageFormat(percentage)} %
      </div>
    </div>
  );
}
