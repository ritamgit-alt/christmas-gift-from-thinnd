// Keep the original site’s opt-in music box.
export function musicBox(onChange) {
  const audio = { ctx: null, master: null, on: false, step: 0, nextT: 0, timer: null };
  const STEP = 0.22; // seconds per eighth note
  const midiFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

  // Jingle Bells lead: [midi note, length in eighth-steps]
  const MELODY = [
    [64, 2], [64, 2], [64, 2], [64, 2], [64, 2], [64, 2],
    [64, 2], [67, 1], [60, 1], [62, 2], [64, 4],
    [65, 2], [65, 2], [65, 2], [65, 2], [65, 2], [64, 2],
    [64, 2], [64, 2], [64, 2], [62, 2], [62, 2], [62, 2],
    [62, 2], [60, 2], [60, 2], [62, 1], [64, 1], [67, 4],
    [62, 2], [62, 2], [62, 2], [62, 2], [62, 2], [60, 2],
    [60, 2], [62, 1], [64, 1], [65, 4], [64, 2], [64, 2],
  ];
  const EIGHTHS = [];
  for (const [m, len] of MELODY) for (let i = 0; i < len; i++) EIGHTHS.push(m);
  const BASS = [48, 48, 55, 48, 53, 55, 48, 55];

  function playNote(freq, when, dur, vol) {
    const ctx = audio.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(vol, when + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, when + dur);
    const o1 = ctx.createOscillator();
    o1.type = "sine";
    o1.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = freq * 3.01;
    const g2 = ctx.createGain();
    g2.gain.value = 0.22;
    o1.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(audio.master);
    o1.start(when);
    o2.start(when);
    o1.stop(when + dur + 0.1);
    o2.stop(when + dur + 0.1);
  }

  function scheduleLoop() {
    const ctx = audio.ctx;
    if (!ctx || ctx.state !== "running") return;
    while (audio.nextT < ctx.currentTime + 0.4) {
      const m = EIGHTHS[audio.step % EIGHTHS.length];
      if (m > 0) playNote(midiFreq(m), audio.nextT, 1.6, 0.40);
      if (audio.step % 8 === 0) {
        playNote(midiFreq(BASS[(audio.step / 8) % BASS.length | 0]), audio.nextT, 2.2, 0.26);
      }
      audio.nextT += STEP;
      audio.step++;
    }
  }

  function startAudio() {
    if (audio.ctx) {
      audio.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    // iPhones mute Web Audio in silent mode unless the page asks for playback.
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}
    audio.ctx = new AC();
    audio.master = audio.ctx.createGain();
    audio.master.gain.value = 0.38;
    audio.master.connect(audio.ctx.destination);
    audio.on = true;
    audio.nextT = audio.ctx.currentTime + 0.1;
    audio.timer = setInterval(scheduleLoop, 90);
    onChange(audio.on);
  }

  function toggleAudio() {
    if (!audio.ctx) {
      startAudio();
      return;
    }
    audio.on = !audio.on;
    if (audio.on) audio.ctx.resume();
    else audio.ctx.suspend();
    onChange(audio.on);
  }

  const visible = () => {
    if (!audio.ctx || !audio.on) return;
    if (document.hidden) audio.ctx.suspend();
    else audio.ctx.resume().catch(() => {});
  };
  document.addEventListener("visibilitychange", visible);
  return {toggleAudio, destroy() {
    document.removeEventListener("visibilitychange", visible);
    clearInterval(audio.timer);
    audio.ctx?.close();
  }};
}
