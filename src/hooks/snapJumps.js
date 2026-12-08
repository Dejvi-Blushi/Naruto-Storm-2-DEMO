import { AnimationClip, QuaternionKeyframeTrack } from "three";

/**
 * Where a bone's rotation jumps by more than `thresholdDeg` between two
 * consecutive keys (a cut, e.g. the sword snapping into the hand), hold the
 * previous pose until just before the next key instead of interpolating.
 * Only bones whose name starts with `prefix` are touched.
 */
export function snapJumps(clip, prefix, thresholdDeg = 90, eps = 1e-3) {
    const jumps = {}; // node name -> [[t0, t1], ...]

    clip.tracks.forEach((t) => {
        if (!(t instanceof QuaternionKeyframeTrack)) return;
        const node = t.name.slice(0, t.name.lastIndexOf("."));
        if (!node.startsWith(prefix)) return;
        const v = t.values;
        for (let i = 1; i < t.times.length; i++) {
            const o = i * 4;
            const p = o - 4;
            const dot = Math.abs(v[o] * v[p] + v[o + 1] * v[p + 1] + v[o + 2] * v[p + 2] + v[o + 3] * v[p + 3]);
            const deg = (2 * Math.acos(Math.min(1, dot)) * 180) / Math.PI;
            if (deg > thresholdDeg) (jumps[node] ??= []).push([t.times[i - 1], t.times[i]]);
        }
    });

    if (!Object.keys(jumps).length) return clip;

    const tracks = clip.tracks.map((track) => {
        const node = track.name.slice(0, track.name.lastIndexOf("."));
        const list = jumps[node];
        if (!list) return track;

        const size = track.getValueSize();
        const interp = track.createInterpolant();
        const keys = [];
        for (let i = 0; i < track.times.length; i++) {
            keys.push([track.times[i], Array.from(track.values.slice(i * size, i * size + size))]);
        }
        list.forEach(([t0, t1]) => {
            const tHold = t1 - Math.min(eps, (t1 - t0) / 2);
            if (keys.some(([t]) => Math.abs(t - tHold) < 1e-9)) return;
            keys.push([tHold, Array.from(interp.evaluate(t0))]);
        });
        keys.sort((a, b) => a[0] - b[0]);

        return new track.constructor(
            track.name,
            keys.map(([t]) => t),
            keys.flatMap(([, v]) => v),
            track.getInterpolation()
        );
    });

    return new AnimationClip(clip.name, clip.duration, tracks);
}