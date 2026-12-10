import { useLayoutEffect } from "react";
import { PropertyBinding } from "three";

export function useHideUnusedArmatures(group, animations, animation) {
    useLayoutEffect(() => {
        const clip = animations.find((a) => a.name === animation);
        if (!clip) return; // unknown clip name: hide nothing

        const animated = new Set(
            clip.tracks.map((t) => PropertyBinding.parseTrackName(t.name).nodeName)
        );

        group.current?.traverse((o) => {
            if (o.isSkinnedMesh) {
                o.visible = o.skeleton.bones.some((b) => animated.has(b.name));
            }
        });
    }, [group, animations, animation]);
}