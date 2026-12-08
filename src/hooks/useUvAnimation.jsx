import { useMemo } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";

// Binds the UV_<material> nodes from the animation GLB(s) to materials.
//   empties        render inside the animated group so the mixer can drive them
//   uvControl(mat) the node for this material, only while a playing clip animates it
export function useUvAnimation(animPaths, clips, playing) {
    const files = useGLTF([animPaths].flat());

    const nodes = useMemo(
        () =>
            Object.fromEntries(
                files
                    .flatMap((file) => Object.entries(file.nodes))
                    .filter(([name]) => name.startsWith("UV_"))
            ),
        [files]
    );

    const animated = new Set(
        clips
            .filter((clip) => playing.includes(clip.name))
            .flatMap((clip) => clip.tracks.map((track) => track.name.split(".")[0]))
    );

    const empties = Object.values(nodes).map((node) => (
        <primitive key={node.uuid} object={node} />
    ));

    const uvControl = (material) => {
        const name = THREE.PropertyBinding.sanitizeNodeName(`UV_${material.name}`);
        return animated.has(name) ? nodes[name] : undefined;
    };

    return { empties, uvControl };
}