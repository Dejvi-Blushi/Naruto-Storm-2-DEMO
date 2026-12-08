import { CHARACTERS } from "@/src/lib/data/characters";

export const ROWS = Object.freeze([
    "character",
    "costume",
    "animation",
    "lightDir",
    "bgCol",
    "grid",
    "music"
]);

export const BG_COLORS = Object.freeze({
    Gray: "#404040",
    Black: "#000000",
    White: "#ffffff",
    Green: "#00ff00"
});

export const LIGHT_DIRECTIONS = Object.freeze({
    Right: [10, 5, 12],
    Left: [-10, 5, 12],
    Front: [0, 0, 12],
    Back: [0, 5, -12]
});

export const CHAR_LIST = Object.values(CHARACTERS);