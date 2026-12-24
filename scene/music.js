// The original site’s opt-in music box, plus sounds for tapping the star and presents.
export function musicBox(onChange) {
  const audio = { ctx: null, master: null, taps: null, bells: null, on: false, paused: false, step: 0, nextT: 0, timer: null };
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

  function playNote(freq, when, dur, vol, out = audio.master, ring = 3.01) {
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
    o2.frequency.value = freq * ring;
    const g2 = ctx.createGain();
    g2.gain.value = 0.22;
    o1.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(out);
    o1.start(when);
    o2.start(when);
    o1.stop(when + dur + 0.1);
    o2.stop(when + dur + 0.1);
  }

  function scheduleLoop() {
    const ctx = audio.ctx;
    if (!audio.on || ctx.state !== "running") return;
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

  function wake() {
    if (audio.ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    // iPhones mute Web Audio in silent mode unless the page asks for playback.
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}
    const ctx = audio.ctx = new AC();
    audio.master = ctx.createGain();
    audio.master.gain.value = 0.38;
    audio.master.connect(ctx.destination);
    // A soft echo for the bells, and a limiter for anyone hammering the star.
    const limit = ctx.createDynamicsCompressor(), echo = ctx.createDelay(1);
    const fade = ctx.createGain(), air = ctx.createBiquadFilter();
    audio.taps = ctx.createGain();
    audio.bells = ctx.createGain();
    audio.taps.gain.value = 0.38;
    limit.threshold.value = -14;
    limit.ratio.value = 12;
    echo.delayTime.value = 0.21;
    fade.gain.value = 0.3;
    air.type = "lowpass";
    air.frequency.value = 3600;
    audio.bells.connect(audio.taps).connect(limit).connect(ctx.destination);
    audio.bells.connect(echo).connect(air).connect(fade).connect(audio.taps);
    fade.connect(echo);
    return true;
  }

  function toggleAudio() {
    if (!wake()) return;
    audio.on = !audio.on;
    audio.paused = !audio.on;
    if (audio.on) {
      audio.ctx.resume();
      if (!audio.timer) {
        audio.nextT = audio.ctx.currentTime + 0.1;
        audio.timer = setInterval(scheduleLoop, 90);
      }
    } else audio.ctx.suspend();
    onChange(audio.on);
  }

  // Everything below stays in C pentatonic, so it suits any bar of the tune.
  const SCALE = [67, 69, 72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96, 98, 100, 103];

  // Pausing the music asks for quiet, so the taps go quiet with it.
  function ready() {
    if (audio.paused || !wake()) return 0;
    if (audio.ctx.state !== "running") audio.ctx.resume().catch(() => {});
    return audio.ctx.currentTime + 0.01;
  }

  function rustle(when, dur, vol, pitch) {
    const ctx = audio.ctx, length = Math.ceil(ctx.sampleRate * dur);
    const paper = ctx.createBuffer(1, length, ctx.sampleRate), data = paper.getChannelData(0);
    // Paper crackles, so let the noise come and go instead of hissing evenly.
    for (let i = 0, crease = 1; i < length; i++) {
      if (i % 190 === 0) crease = Math.random() ** 2;
      data[i] = (Math.random() * 2 - 1) * crease * Math.min(1, i / 220) * (1 - i / length) ** 1.6;
    }
    const source = ctx.createBufferSource(), band = ctx.createBiquadFilter(), g = ctx.createGain();
    source.buffer = paper;
    band.type = "bandpass";
    band.frequency.value = pitch;
    band.Q.value = 0.7;
    g.gain.value = vol;
    source.connect(band).connect(g).connect(audio.taps);
    source.start(when);
  }

  // The lid lifts, the paper rustles, and three notes ring out as the card opens.
  // Each present has its own three.
  function gift(i) {
    const t = ready();
    if (!t) return;
    playNote(midiFreq(48), t, 0.2, 0.55, audio.taps, 1.5);
    rustle(t + 0.02, 0.13, 1.3, 2300);
    rustle(t + 0.12, 0.2, 1.2, 3900);
    [0, 2, 4].forEach((step, n) =>
      playNote(midiFreq(SCALE[i + step] + 12), t + 0.3 + n * 0.09, n === 2 ? 1.7 : 1.1, 0.3, audio.bells));
  }

  // A bell that climbs with each tap, then sparkles upwards. The third tap
  // sends the sparkles down with the shooting stars.
  function star(tap) {
    const t = ready();
    if (!t) return;
    const bell = [84, 88, 91][tap - 1], shower = tap === 3;
    playNote(midiFreq(bell), t, 2.4, 0.36, audio.bells, 2.76);
    playNote(midiFreq(bell - 12), t, 1.8, 0.2, audio.bells);
    const run = shower ? SCALE.slice(3).reverse() : SCALE.slice(5 + tap * 2, 11 + tap * 2);
    run.forEach((m, n) =>
      playNote(midiFreq(m), t + 0.09 + n * (shower ? 0.075 : 0.05), 0.7, 0.13 - 0.05 * n / run.length, audio.bells));
  }

  const visible = () => {
    if (!audio.ctx || audio.paused) return;
    if (document.hidden) audio.ctx.suspend();
    else audio.ctx.resume().catch(() => {});
  };
  document.addEventListener("visibilitychange", visible);
  return {toggleAudio, gift, star, destroy() {
    document.removeEventListener("visibilitychange", visible);
    clearInterval(audio.timer);
    audio.ctx?.close();
  }};
}
