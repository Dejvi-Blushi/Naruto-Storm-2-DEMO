import { PLAYER_ICONS } from "@/src/lib/data/playerIcons.js"
import Naruto2nrxbod1 from "@/src/characters/2nrx/Naruto2nrxbod1.jsx";
import Naruto2nrzbod1 from "../../characters/2nrx/Naruto2nrzbod1.jsx";
import Naruto2nrwbod1 from "@/src/characters/2nrx/Naruto2nrwbod1.jsx";
import Naruto3nrzbod1 from "@/src/characters/2nrx/Naruto3nrzbod1.jsx";

import Sasuke2ssybod1 from "@/src/characters/2ssy/Sasuke2ssybod1.jsx";

import Naruto2nrtbod1 from "@/src/characters/2nrt/Naruto2nrtbod1.jsx";

import Sasuke2sskbod1 from "@/src/characters/2ssk/Sasuke2sskbod1.jsx";
import Sasuke2ssxbod1 from "@/src/characters/2ssk/Sasuke2ssxbod1.jsx";
import Sasuke2ssbbod1 from "@/src/characters/2ssk/Sasuke2ssbbod1.jsx";

import Kakashi2kksbod1 from "@/src/characters/2kks/Kakashi2kksbod1.jsx";
import Kakashiokkkbod1 from "@/src/characters/2kks/Kakashiokkkbod1.jsx";
import Kakashi2kkkbod1 from "@/src/characters/2kks/Kakashi2kkkbod1.jsx";
import Kakashidkkabod1 from "@/src/characters/2kks/Kakashidkkabod1.jsx";

import Itachi2itcbod1 from "@/src/characters/2itc/Itachi2itcbod1.jsx";
import Itachi2itxbod1 from "@/src/characters/2itc/Itachi2itxbod1.jsx";
import Itachiditabod1 from "@/src/characters/2itc/Itachiditabod1.jsx";

import Pain2peabod1 from "@/src/characters/2pea/Pain2peabod1.jsx";
import Paindpeabod1 from "@/src/characters/2pea/Paindpeabod1.jsx";

import Minato2foubod1 from "@/src/characters/2fou/Minato2foubod1.jsx";
import Minato2folbod1 from "@/src/characters/2fou/Minato2folbod1.jsx";

import Madara2mdrbod1 from "@/src/characters/2mdr/Madara2mdrbod1.jsx";
import Madara2mdzbod1 from "@/src/characters/2mdr/Madara2mdzbod1.jsx";
import Madara2mdxbod1 from "@/src/characters/2mdr/Madara2mdxbod1.jsx";

import Hashirama1firbod1 from "@/src/characters/1fir/Hashirama1firbod1.jsx";
import Hashirama1hsmbod1 from "@/src/characters/1fir/Hashirama1hsmbod1.jsx";

import Madara1mdrbod1 from "@/src/characters/1mdr/Madara1mdrbod1.jsx";
import Madara1mdzbod1 from "@/src/characters/1mdr/Madara1mdzbod1.jsx";

import Sasuke2sszbod1 from "@/src/characters/2ssz/Sasuke2sszbod1.jsx";

export const MODELS = Object.freeze({
    char2nrx: {
        normal: {
            name: "Normal",
            icon: PLAYER_ICONS.char2nrx.normal,
            Component: Naruto2nrxbod1
        },
        woScroll: {
            name: "w/o Scroll",
            icon: PLAYER_ICONS.char2nrx.normal,
            hiddenMeshes: ["2nrx00t0mesh_scroll"],
            Component: Naruto2nrxbod1,

        },
        woCloak: {
            name: "w/o Cloak",
            icon: PLAYER_ICONS.char2nrx.normal,
            Component: Naruto2nrwbod1,

        },
        hokage: {
            name: "Hokage",
            icon: PLAYER_ICONS.char2nrx.normal,
            Component: Naruto2nrzbod1
        },
        roadToNinja: {
            name: "Road To Ninja Hokage",
            icon: PLAYER_ICONS.char2nrx.normal,
            Component: Naruto3nrzbod1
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
        nineTailsChakra: {
            name: "Nine Tails Chakra",
            icon: PLAYER_ICONS.char2nrt.normal,
            hiddenMeshes: ["2nrt00t0mesh_kami2"],
            secondMaterials: [
                "2nrt00t0material2_body",
                "2nrt00t0material2_eye_l",
                "2nrt00t0material2_eye_r"
            ],
            Component: Naruto2nrtbod1
        },

        woHeadband: {
            name: "w/o Headband",
            icon: PLAYER_ICONS.char2nrt.normal,
            hiddenMeshes: ["2nrt00t0mesh_kami1"],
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
            hiddenMeshes: ["2ssk00t0mesh_body3"],
            secondMaterials: ["2ssk00t0material2_eye_l", "2ssk00t0material2_eye_r"],
            Component: Sasuke2ssxbod1,
        },
        withBandages: {
            name: "with Bandages",
            icon: PLAYER_ICONS.char2ssk.blackRobe,
            Component: Sasuke2ssbbod1,
        },
        woRobe: {
            name: "w/o Robe",
            icon: PLAYER_ICONS.char2ssk.blackRobe,
            hiddenMeshes: ["2ssk00t0mesh_body2"],
            Component: Sasuke2ssxbod1,
        },
    },

    char2kks: {
        headbandDown: {
            name: "Headband Down",
            icon: PLAYER_ICONS.char2kks.headbandDown,
            hiddenMeshes: ["2kks00t0mesh_hatigane02"],
            Component: Kakashi2kksbod1,
        },
        headbandUp: {
            name: "Headband Up",
            icon: PLAYER_ICONS.char2kks.headbandUp,
            hiddenMeshes: ["2kks00t0mesh_hatigane01"],
            Component: Kakashi2kksbod1,
        },
        kakuzuBattle: {
            name: "Kakuzu Battle",
            icon: PLAYER_ICONS.char2kks.headbandUp,
            Component: Kakashiokkkbod1,
        },
        woHeadband: {
            name: "w/o Headband",
            icon: PLAYER_ICONS.char2kks.headbandUp,
            Component: Kakashi2kkkbod1,
        },
        anbu: {
            name: "Anbu",
            icon: PLAYER_ICONS.char2kks.headbandUp,
            Component: Kakashidkkabod1,
        },
    },

    char2itc: {
        normal: {
            name: "Normal",
            icon: PLAYER_ICONS.char2itc.normal,
            Component: Itachi2itcbod1,
        },
        woCloak: {
            name: "w/o Cloak",
            icon: PLAYER_ICONS.char2itc.normal,
            Component: Itachi2itxbod1,
        },
        anbu: {
            name: "Anbu",
            icon: PLAYER_ICONS.char2itc.normal,
            Component: Itachiditabod1,
        },
    },

    char2pea: {
        normal: {
            name: "Normal",
            icon: PLAYER_ICONS.char2pea.normal,
            Component: Pain2peabod1,
        },
        tornClothes: {
            name: "Torn Clothes",
            icon: PLAYER_ICONS.char2pea.normal,
            Component: Paindpeabod1,
        },
    },

    char2fou: {
        hokage: {
            name: "Hokage",
            icon: PLAYER_ICONS.char2fou.hokage,
            hiddenMeshes: ["2fou00t0mesh_jacket"],
            Component: Minato2foubod1,
        },
        jonin: {
            name: "Jonin",
            icon: PLAYER_ICONS.char2fou.jonin,
            hiddenMeshes: ["2fou00t0mesh_cape"],
            Component: Minato2foubod1,
        },
        woVest: {
            name: "w/o Vest Jacket",
            icon: PLAYER_ICONS.char2fou.jonin,
            Component: Minato2folbod1,
        },
    },

    char2mdr: {
        normal: {
            name: "Normal",
            icon: PLAYER_ICONS.char2mdr.normal,
            Component: Madara2mdzbod1,
        },
        nineTailsAttackHoodOff: {
            name: "Nine Tails Attack (Hood Off)",
            icon: PLAYER_ICONS.char2mdr.nineTailsAttack,
            hiddenMeshes: ["2mdr00t0mesh_hood_on"],
            Component: Madara2mdrbod1,
        },
        nineTailsAttackHoodOn: {
            name: "Nine Tails Attack (Hood On)",
            icon: PLAYER_ICONS.char2mdr.nineTailsAttack,
            hiddenMeshes: ["2mdr00t0mesh_hood_off"],
            Component: Madara2mdrbod1,
        },
        brokenMask: {
            name: "Broken Mask",
            icon: PLAYER_ICONS.char2mdr.normal,
            Component: Madara2mdxbod1,
        },
    },

    char1fir: {
        finalBattle: {
            name: "Final Battle",
            icon: PLAYER_ICONS.char1fir.normal,
            hiddenMeshes: ["1fir00t0mesh_kami_a", "1fir00t0mesh_wraps2"],
            Component: Hashirama1hsmbod1,
        },
        withHeadband: {
            name: "with Headband",
            icon: PLAYER_ICONS.char1fir.normal,
            Component: Hashirama1firbod1,
        },
        warringStatesPeriod: {
            name: "Warring States Period",
            icon: PLAYER_ICONS.char1fir.normal,
            hiddenMeshes: ["1fir00t0mesh_kami_b", "1fir00t0mesh_wraps1"],
            Component: Hashirama1hsmbod1,
        },
    },

    char1mdr: {
        finalBattle: {
            name: "Final Battle",
            icon: PLAYER_ICONS.char1mdr.normal,
            Component: Madara1mdrbod1,
        },
        withHeadband: {
            name: "with Headband",
            icon: PLAYER_ICONS.char1mdr.normal,
            Component: Madara1mdzbod1,
        },
    },

    char2ssz: {
        normal: {
            name: "Normal",
            icon: PLAYER_ICONS.char2ssz.normal,
            Component: Sasuke2sszbod1,
        },
    },
});