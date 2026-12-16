

export const ANIMATIONS = Object.freeze({
    char2nrx: {
        animPath: `${import.meta.env.BASE_URL}characters/2nrx/anims/2nrxbod1c.glb`,

        facialAnim: "2nrxnut0f",

        clips: {
            idle: { name: "Idle", animClip: "2nrxnut0" },
            run: { name: "Run", animClip: "2nrxrun1" },
            guard: { name: "Guard", animClip: "2nrxgrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2nrxinn0" },
            dashCharge: { name: "Dash Charge", animClip: "2nrxteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2nrxteam_fin" },
            taunt: { name: "Taunt", animClip: "2nrxwin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2nrxwin11", isFacialAnimDisabled: true },
        },
    },

    char2ssy: {
        animPath: `${import.meta.env.BASE_URL}characters/2ssy/anims/2ssybod1c.glb`,

        facialAnim: "2ssynut0f",

        clips: {
            idle: { name: "Idle", animClip: "2ssynut0" },
            run: { name: "Run", animClip: "2ssyrun1" },
            guard: { name: "Guard", animClip: "2ssygrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2ssyinn0" },
            dashCharge: { name: "Dash Charge", animClip: "2ssyteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2ssyteam_fin", isFacialAnimDisabled: true },
            taunt: { name: "Taunt", animClip: "2ssywin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2ssywin11", isFacialAnimDisabled: true },
        },
    },

    char2nrt: {
        animPath: `${import.meta.env.BASE_URL}characters/2nrt/anims/2nrtbod1c.glb`,

        facialAnim: "2nrtnut0f",

        clips: {
            idle: { name: "Idle", animClip: "2nrtnut0" },
            run: { name: "Run", animClip: "2nrtrun1" },
            guard: { name: "Guard", animClip: "2nrtgrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2nrtinn0" },
            dashCharge: { name: "Dash Charge", animClip: "2nrtteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2nrtteam_fin" },
            taunt: { name: "Taunt", animClip: "2nrtwin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2nrtwin11", isFacialAnimDisabled: true },
            taunt2: { name: "Taunt 2", animClip: "2nrtwin20", isFacialAnimDisabled: true },
            taunt2Loop: { name: "Taunt 2 Loop", animClip: "2nrtwin21", isFacialAnimDisabled: true },
            taunt3: { name: "Taunt 3", animClip: "2nrgwin10", isFacialAnimDisabled: true },
            taunt3Loop: { name: "Taunt 3 Loop", animClip: "2nrgwin11", isFacialAnimDisabled: true },
            taunt4: { name: "Taunt 4", animClip: "3nrtwin10", isFacialAnimDisabled: true },
            taunt4Loop: { name: "Taunt 4 Loop", animClip: "3nrtwin11", isFacialAnimDisabled: true },
        },
    },

    char2ssk: {
        animPath: `${import.meta.env.BASE_URL}characters/2ssk/anims/2sskbod1c.glb`,

        facialAnim: "2ssknut0f",

        clips: {
            idle: { name: "Idle", animClip: "2ssknut0" },
            run: { name: "Run", animClip: "2sskrun1" },
            guard: { name: "Guard", animClip: "2sskgrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2sskinn0" },
            dashCharge: { name: "Dash Charge", animClip: "2sskteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2sskteam_fin", isFacialAnimDisabled: true },
            taunt: { name: "Taunt", animClip: "2sskwin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2sskwin11", isFacialAnimDisabled: true },
        },
    },

    char2kks: {
        animPath: `${import.meta.env.BASE_URL}characters/2kks/anims/2kksbod1c.glb`,

        facialAnim: "3kksnut0f",

        clips: {
            idle: { name: "Idle", animClip: "2kksnut0" },
            idle2: { name: "Idle 2", animClip: "3kksnut0" },
            run: { name: "Run", animClip: "2kksrun1" },
            guard: { name: "Guard", animClip: "2kksgrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2kksinn0" },
            dashCharge: { name: "Dash Charge", animClip: "2kksteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2kksteam_fin" },
            taunt: { name: "Taunt", animClip: "2kkswin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2kkswin11", isFacialAnimDisabled: true },
            taunt2: { name: "Taunt 2", animClip: "2kkswin20", isFacialAnimDisabled: true },
            taunt2Loop: { name: "Taunt 2 Loop", animClip: "2kkswin21", isFacialAnimDisabled: true },
            taunt3: { name: "Taunt 3", animClip: "3kkswin10", isFacialAnimDisabled: true },
            taunt3Loop: { name: "Taunt 3 Loop", animClip: "3kkswin11", isFacialAnimDisabled: true },
        },
    },

    char2itc: {
        animPath: `${import.meta.env.BASE_URL}characters/2itc/anims/2itcbod1c.glb`,

        facialAnim: "2itcnut0f",

        clips: {
            idle: { name: "Idle", animClip: "2itcnut0" },
            run: { name: "Run", animClip: "2itcrun1" },
            guard: { name: "Guard", animClip: "2itcgrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2itcinn0" },
            dashCharge: { name: "Dash Charge", animClip: "2itcteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2itcteam_fin", isFacialAnimDisabled: true },
            taunt: { name: "Taunt", animClip: "2itcwin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2itcwin11", isFacialAnimDisabled: true },
        },
    },

    char2pea: {
        animPath: `${import.meta.env.BASE_URL}characters/2pea/anims/2peabod1c.glb`,

        facialAnim: "2peanut0f",

        clips: {
            idle: { name: "Idle", animClip: "2peanut0" },
            run: { name: "Run", animClip: "2pearun1" },
            guard: { name: "Guard", animClip: "2peagrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2peainn0" },
            dashCharge: { name: "Dash Charge", animClip: "2peateam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2peateam_fin" },
            taunt: { name: "Taunt", animClip: "2peawin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2peawin11", isFacialAnimDisabled: true },
        },
    },

    char2fou: {
        animPath: `${import.meta.env.BASE_URL}characters/2fou/anims/2foubod1c.glb`,

        facialAnim: "2founut0f",

        clips: {
            idle: { name: "Idle", animClip: "2founut0" },
            run: { name: "Run", animClip: "2fourun1" },
            guard: { name: "Guard", animClip: "2fougrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2fouinn0" },
            dashCharge: { name: "Dash Charge", animClip: "2fouteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2fouteam_fin", isFacialAnimDisabled: true },
            taunt: { name: "Taunt", animClip: "2fouwin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2fouwin11", isFacialAnimDisabled: true },
            taunt2: { name: "Taunt 2", animClip: "2fouwin20", isFacialAnimDisabled: true },
            taunt2Loop: { name: "Taunt 2 Loop", animClip: "2fouwin21", isFacialAnimDisabled: true },
        },
    },

    char2mdr: {
        animPath: `${import.meta.env.BASE_URL}characters/2mdr/anims/2mdrbod1c.glb`,

        facialAnim: "2mdrnut0f",

        clips: {
            idle: { name: "Idle", animClip: "2mdrnut0" },
            run: { name: "Run", animClip: "2mdrrun1" },
            guard: { name: "Guard", animClip: "2mdrgrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2mdrinn0" },
            dashCharge: { name: "Dash Charge", animClip: "2mdrteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2mdrteam_fin" },
            taunt: { name: "Taunt", animClip: "2mdrwin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2mdrwin11", isFacialAnimDisabled: true },
        },
    },

    char1fir: {
        animPath: `${import.meta.env.BASE_URL}characters/1fir/anims/1firbod1c.glb`,

        facialAnim: "1firnut0f",

        clips: {
            idle: { name: "Idle", animClip: "1firnut0" },
            run: { name: "Run", animClip: "1firrun1" },
            guard: { name: "Guard", animClip: "1firgrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "1firinn0" },
            dashCharge: { name: "Dash Charge", animClip: "1firteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "1firteam_fin" },
            taunt: { name: "Taunt", animClip: "1firwin10" },
            tauntLoop: { name: "Taunt Loop", animClip: "1firwin11" },
            taunt2: { name: "Taunt 2", animClip: "1firwin20", isFacialAnimDisabled: true },
            taunt2Loop: { name: "Taunt 2 Loop", animClip: "1firwin21", isFacialAnimDisabled: true },
        },
    },

    char1mdr: {
        animPath: `${import.meta.env.BASE_URL}characters/1mdr/anims/1mdrbod1c.glb`,

        facialAnim: "1mdrnut0f_2",

        clips: {
            idle: { name: "Idle", animClip: "1mdrnut0_2" },
            run: { name: "Run", animClip: "1mdrrun1_2" },
            chakraCharge: { name: "Chakra Charge", animClip: "1mdrinn0_2" },
            dashCharge: { name: "Dash Charge", animClip: "1mdrteam_cut_wait_2" },
            appreciate: { name: "Appreciate", animClip: "1mdrteam_fin_2" },
            taunt: { name: "Taunt", animClip: "1mdrwin10_2", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "1mdrwin11_2", isFacialAnimDisabled: true },
        },
    },

    char2ssz: {
        animPath: `${import.meta.env.BASE_URL}characters/2ssz/anims/2sszbod1c.glb`,

        facialAnim: "2ssznut0f",

        clips: {
            idle: { name: "Idle", animClip: "2ssznut0" },
            run: { name: "Run", animClip: "2sszrun1" },
            guard: { name: "Guard", animClip: "2sszgrd0" },
            chakraCharge: { name: "Chakra Charge", animClip: "2sszinn0" },
            dashCharge: { name: "Dash Charge", animClip: "2sszteam_cut_wait" },
            appreciate: { name: "Appreciate", animClip: "2sszteam_fin" },
            taunt: { name: "Taunt", animClip: "2sszwin10", isFacialAnimDisabled: true },
            tauntLoop: { name: "Taunt Loop", animClip: "2sszwin11", isFacialAnimDisabled: true },
        },
    },
});