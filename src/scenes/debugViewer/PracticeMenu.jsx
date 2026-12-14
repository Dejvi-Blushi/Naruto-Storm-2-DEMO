import "./styles/PracticeMenu.css";

import {useState, useEffect} from "react";

import {
  ROWS,
  LIGHT_DIRECTIONS,
  BG_COLORS,
  CHAR_LIST
} from "@/src/lib/constants/practiceMenu";

import {
  navigateMenu,
  getDefaultCostume,
  getDefaultAnimation
} from "@/src/lib/utils";

const bar = "___________________________________";

export default function PracticeMenu({menuState, setMenuState}) {
  const [row, setRow] = useState("character");

  const [menuLabels, setMenuLabels] = useState({
    character: CHAR_LIST[0],
    costume: getDefaultCostume(CHAR_LIST[0]),
    animation: getDefaultAnimation(CHAR_LIST[0]),
    lightDir: Object.values(LIGHT_DIRECTIONS)[0],
    bgCol: Object.values(BG_COLORS)[0],
    grid: true,
    music: true
  });

  useEffect(() => {
    const handleKeyUpDown = (event) => {
      const key = event.key.toLowerCase();

      if (key === "w") {
        setRow((prev) => navigateMenu(ROWS, prev, -1));
      }
      if (key === "s") {
        setRow((prev) => navigateMenu(ROWS, prev, 1));
      }
    };

    window.addEventListener("keydown", handleKeyUpDown);

    return () => window.removeEventListener("keydown", handleKeyUpDown);
  }, []);

  useEffect(() => {
    const handleKeyLeftRight = (event) => {
      const key = event.key.toLowerCase();
      if (key !== "a" && key !== "d") return;
      const direction = key === "d" ? 1 : -1;

      setMenuLabels((prev) => {
        if (row === "character") {
          const nextChar = navigateMenu(CHAR_LIST, prev.character, direction);

          return {
            ...prev,
            character: nextChar,
            costume: getDefaultCostume(nextChar),
            animation: getDefaultAnimation(nextChar)
          };
        }

        if (row === "costume") {
          const nextCostume = navigateMenu(
            Object.values(prev.character.models),
            prev.costume,
            direction
          );

          return {...prev, costume: nextCostume};
        }

        if (row === "animation") {
          const nextAnimation = navigateMenu(
            Object.values(prev.character.animations.clips),
            prev.animation,
            direction
          );

          return {...prev, animation: nextAnimation};
        }

        if (row === "bgCol") {
          return {
            ...prev,
            bgCol: navigateMenu(Object.values(BG_COLORS), prev.bgCol, direction)
          };
        }

        if (row === "lightDir") {
          return {
            ...prev,
            lightDir: navigateMenu(
              Object.values(LIGHT_DIRECTIONS),
              prev.lightDir,
              direction
            )
          };
        }

        if (row === "grid") {
          return {
            ...prev,
            grid: !prev.grid
          };
        }

        if (row === "music") {
          return {
            ...prev,
            music: !prev.music
          };
        }

        return prev;
      });
    };

    window.addEventListener("keydown", handleKeyLeftRight);
    return () => window.removeEventListener("keydown", handleKeyLeftRight);
  }, [row]);

  useEffect(() => {
    const handleKeyUpDown = (event) => {
      if (event.key !== "Enter") return;

      if (row === "character") {
        setMenuState((prev) => {
          return {
            ...prev,
            character: menuLabels.character,
            costume: menuLabels.costume,
            animation: menuLabels.animation
          };
        });
      }

      if (row === "costume") {
        setMenuState((prev) => {
          return {
            ...prev,
            character: menuLabels.character,
            costume: menuLabels.costume,
            animation: menuLabels.animation
          };
        });
      }

      if (row === "animation") {
        setMenuState((prev) => {
          return {
            ...prev,
            character: menuLabels.character,
            costume: menuLabels.costume,
            animation: menuLabels.animation
          };
        });
      }

      if (row === "lightDir") {
        setMenuState((prev) => {
          return {...prev, lightDir: menuLabels.lightDir};
        });
      }

      if (row === "bgCol") {
        setMenuState((prev) => {
          return {...prev, bgCol: menuLabels.bgCol};
        });
      }

      if (row === "grid") {
        setMenuState((prev) => {
          return {...prev, grid: menuLabels.grid};
        });
      }

      if (row === "music") {
        setMenuState((prev) => {
          return {...prev, music: menuLabels.music};
        });
      }
    };

    window.addEventListener("keydown", handleKeyUpDown);

    return () => window.removeEventListener("keydown", handleKeyUpDown);
  }, [menuLabels, row]);

  return (
    <div className="practice-menu-container">
      <h3>Scene Menu</h3>

      <span className="practice-menu-bar8">{bar}</span>

      <div className="practice-menu-img8">
        {menuState.costume.icon && <img src={menuState.costume.icon} />}
      </div>

      <div>
        <p
          className={
            row === "character"
              ? "practice-menu-label-red"
              : "practice-menu-label"
          }
        >
          Character: {menuLabels.character.name}
        </p>

        <p
          className={
            row === "costume"
              ? "practice-menu-label-red"
              : "practice-menu-label"
          }
        >
          Costume: {menuLabels.costume.name}
        </p>

        <p
          className={
            row === "animation"
              ? "practice-menu-label-red"
              : "practice-menu-label"
          }
        >
          Animation: {menuLabels.animation.name}
        </p>

        <p
          className={
            row === "lightDir"
              ? "practice-menu-label-red"
              : "practice-menu-label"
          }
        >
          Light Direction:{" "}
          {Object.keys(LIGHT_DIRECTIONS).find(
            (val) => LIGHT_DIRECTIONS[val] === menuLabels.lightDir
          )}
        </p>
      </div>

      <div>
        <p
          className={
            row === "bgCol" ? "practice-menu-label-red" : "practice-menu-label"
          }
        >
          Background Color:{" "}
          {Object.keys(BG_COLORS).find(
            (val) => BG_COLORS[val] === menuLabels.bgCol
          )}
        </p>

        <p
          className={
            row === "grid" ? "practice-menu-label-red" : "practice-menu-label"
          }
        >
          Grid: {menuLabels.grid ? "On" : "Off"}
        </p>

        <p
          className={
            row === "music" ? "practice-menu-label-red" : "practice-menu-label"
          }
        >
          Music: {menuLabels.music ? "On" : "Off"}
        </p>
      </div>
    </div>
  );
}
