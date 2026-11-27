// fps-probe: measures frame timing while an animation runs.
// Usage (browser console or javascript_tool):
//   await fpsProbe(2000)            // measure 2s starting now
//   await fpsProbe(2000, () => el.click())  // start an animation, then measure
// Returns { frames, avgFps, p95FrameMs, maxFrameMs, droppedPct, longFrames, verdict }.
// A frame counts as dropped when it takes more than 1.5x the display's base frame time.
window.fpsProbe = async function fpsProbe(durationMs = 2000, start) {
  // Estimate the display's base frame time (60Hz -> ~16.7ms, 120Hz -> ~8.3ms).
  // Capped at 16.7ms: a throttled or backgrounded tab would otherwise report its own
  // slowness as the baseline and turn real jank into a false "SMOOTH".
  const measuredBase = await new Promise((resolve) => {
    const t = [];
    const tick = (ts) => { t.push(ts); t.length < 12 ? requestAnimationFrame(tick) : resolve(
      t.slice(1).map((v, i) => v - t[i]).sort((a, b) => a - b)[5]
    ); };
    requestAnimationFrame(tick);
  });
  const base = Math.min(measuredBase, 1000 / 60);

  const deltas = [];
  const longFrames = [];
  let observer;
  if ("PerformanceObserver" in window && PerformanceObserver.supportedEntryTypes?.includes("long-animation-frame")) {
    observer = new PerformanceObserver((list) => {
      for (const e of list.getEntries()) longFrames.push(Math.round(e.duration));
    });
    observer.observe({ type: "long-animation-frame", buffered: false });
  }

  if (typeof start === "function") start();

  await new Promise((resolve) => {
    let last = performance.now();
    const end = last + durationMs;
    const tick = (ts) => {
      deltas.push(ts - last);
      last = ts;
      ts < end ? requestAnimationFrame(tick) : resolve();
    };
    requestAnimationFrame(tick);
  });
  observer?.disconnect();

  const sorted = [...deltas].sort((a, b) => a - b);
  const p95 = sorted[Math.floor(sorted.length * 0.95)] ?? 0;
  const dropped = deltas.filter((d) => d > base * 1.5).length;
  const total = deltas.reduce((a, b) => a + b, 0);
  const result = {
    frames: deltas.length,
    baseFrameMs: +base.toFixed(1),
    avgFps: +(1000 / (total / deltas.length)).toFixed(1),
    p95FrameMs: +p95.toFixed(1),
    maxFrameMs: +Math.max(...deltas).toFixed(1),
    droppedPct: +((dropped / deltas.length) * 100).toFixed(1),
    longFrames,
  };
  result.verdict = result.p95FrameMs <= Math.max(20, base * 1.25) && result.droppedPct < 5 ? "SMOOTH" : "JANKY";
  return result;
};
