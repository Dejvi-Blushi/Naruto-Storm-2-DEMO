import { PLAYER_ICONS } from "@/src/lib/data/playerIcons.js"
import Naruto2nrxbod1 from "@/src/characters/2nrx/Naruto2nrxbod1.jsx";
import Naruto2nrzbod1 from "../../characters/2nrx/Naruto2nrzbod1.jsx";

import Sasuke2ssybod1 from "@/src/characters/2ssy/Sasuke2ssybod1.jsx";

import Naruto2nrtbod1 from "@/src/characters/2nrt/Naruto2nrtbod1.jsx";

import Sasuke2sskbod1 from "@/src/characters/2ssk/Sasuke2sskbod1.jsx";
import Sasuke2ssxbod1 from "@/src/characters/2ssk/Sasuke2ssxbod1.jsx";


export const MODELS = Object.freeze({
    char2nrx: {
        normal: {
            name: "Normal",
            icon: PLAYER_ICONS.char2nrx.normal,
            Component: Naruto2nrxbod1
        },
        hokage: {
            name: "Hokage",
            icon: PLAYER_ICONS.char2nrx.normal,
            Component: Naruto2nrzbod1
        },
    },

    char2ssy: {
        normal: {
            name: "Normal",
            icon: PLAYER_ICONS.char2ssy.normal,
            Component: Sasuke2ssybod1
        },
    },

    char2nrt: {
        normal: {
            name: "Normal",
            icon: PLAYER_ICONS.char2nrt.normal,
            hiddenMeshes: ["2nrt00t0mesh_kami2"],
            Component: Naruto2nrtbod1
        },
    },

    char2ssk: {
        normal: {
            name: "Normal",
            icon: PLAYER_ICONS.char2ssk.normal,
            hiddenMeshes: ["2ssk00t0mesh_jacket02"],
            Component: Sasuke2sskbod1,
        },
        jacketDown: {
            name: "Jacket Down",
            icon: PLAYER_ICONS.char2ssk.normal,
            hiddenMeshes: ["2ssk00t0mesh_jacket01"],
            Component: Sasuke2sskbod1,
        },
        blackRobe: {
            name: "Black Robe",
            icon: PLAYER_ICONS.char2ssk.blackRobe,
            Component: Sasuke2ssxbod1,
        },
    },
});