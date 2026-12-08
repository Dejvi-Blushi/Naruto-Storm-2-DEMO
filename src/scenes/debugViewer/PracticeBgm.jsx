import {useEffect, useRef} from "react";

// src: the imported audio file.
// loopStartMs: the track plays from 0 once, then loops from loopStartMs to the end of the file.
export function PracticeBgm({src, muted, loopStartMs = 0}) {
  const ctxRef = useRef(null);
  const gainRef = useRef(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  useEffect(() => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    ctxRef.current = ctx;

    (async () => {
      try {
        const res = await fetch(src);
        const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
        if (ctx.state === "closed") return; // unmounted while loading

        const gain = ctx.createGain();
        gain.gain.value = mutedRef.current ? 0 : 1;
        gain.connect(ctx.destination);
        gainRef.current = gain;

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.loopStart = loopStartMs / 1000; // loopEnd left unset = end of the track
        source.connect(gain);
        source.start();
      } catch (err) {
        if (ctx.state !== "closed")
          console.error("PracticeBgm failed to load:", err);
      }
    })();

    return () => {
      ctx.close();
      ctxRef.current = null;
      gainRef.current = null;
    };
  }, [src, loopStartMs]);

  // The track keeps running while muted, so unmuting picks up exactly where it is
  useEffect(() => {
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    if (!ctx || !gain) return;
    gain.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.05); // short smoothing, no click
  }, [muted]);

  return null;
}
