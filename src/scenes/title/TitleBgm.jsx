import {forwardRef, useEffect, useImperativeHandle, useRef} from "react";

export const TitleBgm = forwardRef(function TitleBgm({src1, src2}, ref) {
  const ctxRef = useRef(null);
  const gain2Ref = useRef(null);
  const wantFadeRef = useRef(false);

  const fadeIn = () => {
    wantFadeRef.current = true;
    const ctx = ctxRef.current;
    if (ctx?.state === "suspended") ctx.resume(); // Enter is a user gesture
    const g = gain2Ref.current?.gain;
    if (!ctx || !g) return; // still loading, the mount effect will run the fade once ready

    const now = ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(1, now + 1.6);
  };

  useImperativeHandle(ref, () => ({fadeIn}));

  useEffect(() => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    ctxRef.current = ctx;

    (async () => {
      try {
        const [buf1, buf2] = await Promise.all(
          [src1, src2].map(async (src) => {
            const res = await fetch(src);
            return ctx.decodeAudioData(await res.arrayBuffer());
          })
        );
        if (ctx.state === "closed") return; // unmounted while loading

        // Track 1: full volume from the start
        const s1 = ctx.createBufferSource();
        s1.buffer = buf1;
        s1.loop = true;
        s1.connect(ctx.destination);

        // Track 2: runs silently in sync, faded in later
        const s2 = ctx.createBufferSource();
        s2.buffer = buf2;
        s2.loop = true;
        const gain2 = ctx.createGain();
        gain2.gain.setValueAtTime(0, ctx.currentTime);
        s2.connect(gain2).connect(ctx.destination);

        const startAt = ctx.currentTime;
        s1.start(startAt);
        s2.start(startAt);

        gain2Ref.current = gain2;
        if (wantFadeRef.current) fadeIn();
      } catch (err) {
        if (ctx.state !== "closed")
          console.error("TitleBgm failed to load:", err);
      }
    })();

    return () => {
      ctx.close();
      ctxRef.current = null;
      gain2Ref.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src1, src2]);

  return null;
});
