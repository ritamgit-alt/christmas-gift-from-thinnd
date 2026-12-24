// The original site’s opt-in music box, plus sounds for tapping the star and presents.
export function musicBox(onChange) {
  const audio = { ctx: null, master: null, taps: null, bells: null, sky: null, on: false, paused: false, step: 0, nextT: 0, timer: null };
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

  function playNote(freq, when, dur, vol, out = audio.master) {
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
    audio.taps.gain.value = 0.29;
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
    } else {
      audio.sky?.disconnect();
      audio.ctx.suspend();
    }
    onChange(audio.on);
  }

  // Short recordings for the taps, made with ElevenLabs. They decode before the
  // first tap. The music box's own voice stands in for a note that didn't load.
  const clips = {};
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const fetched = new Set();
  const load = (...names) => names.forEach((name) => {
    if (!Offline || fetched.has(name)) return;
    fetched.add(name);
    fetch(`assets/sounds/${name}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((bytes) => new Offline(1, 1, 44100).decodeAudioData(bytes))
      .then((clip) => { clips[name] = clip; })
      .catch(() => {});
  });
  load("paper", "tine", "bell", "shimmer", "cascade");

  // Pausing the music asks for quiet, so the taps go quiet with it.
  function ready() {
    if (audio.paused || !wake()) return 0;
    if (audio.ctx.state !== "running") audio.ctx.resume().catch(() => {});
    return audio.ctx.currentTime + 0.01;
  }

  function play(name, when, vol, out = audio.taps, rate = 1, from = 0, length) {
    if (!clips[name]) return;
    const source = audio.ctx.createBufferSource(), g = audio.ctx.createGain();
    source.buffer = clips[name];
    source.playbackRate.value = rate;
    g.gain.value = vol;
    source.connect(g).connect(out);
    source.start(when, from, length);
  }

  // Retune a recorded note from the pitch it was made at.
  const PITCH = { tine: 83, bell: 99 };
  function ring(name, m, when, vol) {
    if (clips[name]) play(name, when, vol, audio.bells, 2 ** ((m - PITCH[name]) / 12));
    else playNote(midiFreq(m), when, 1.4, vol, audio.bells);
  }

  // Paper rustles, then three notes ring out as the card opens. Each present has
  // its own three. All of them suit any bar of the tune.
  const GIFTS = [[79, 84, 88], [81, 86, 91], [84, 88, 93], [86, 91, 96], [88, 93, 98]];
  function gift(i) {
    const t = ready();
    if (!t) return;
    play("paper", t, 0.8);
    GIFTS[i].forEach((m, n) => ring("tine", m, t + 0.3 + n * 0.09, 0.42));
  }

  // The same bright chord, starting higher with each tap. The third tap sends a
  // cascade of chimes down with the shooting stars. The fourth calls Santa.
  const STAR = [[84, 88, 91, 96], [88, 91, 96, 100], [91, 96, 100, 103], [96, 100, 103, 108]];
  function star(tap) {
    load("jingle", "hohoho", "whoosh");
    const t = ready();
    if (!t) return;
    STAR[tap - 1].forEach((m, n) =>
      ring(n === 3 ? "bell" : "tine", m, t + n * 0.055, n === 3 ? 0.3 : 0.34));
    if (tap === 3) play("cascade", t + 0.24, 0.75);
    else play("shimmer", t + 0.12, 0.42, audio.taps, tap === 2 ? 1.12 : 1);
  }

  // Santa's trip: sleigh bells come closer, he calls out, and chimes scatter as
  // he fades. The bells shake in time with the tune, on its beat if it is playing.
  const SHAKES = [1, 0.42, 0.72, 0.42, 0.95, 0.6, 0.72, 0.5];
  function santa({ side, time, still }) {
    let t = ready();
    if (!t) return;
    const ctx = audio.ctx, end = t + time;
    const sky = audio.sky = ctx.createGain(), far = ctx.createBiquadFilter();
    const pan = ctx.createStereoPanner?.();
    if (pan) {
      sky.connect(pan).connect(audio.taps);
      pan.pan.setValueAtTime(still ? 0 : -0.75 * side, t);
      pan.pan.linearRampToValueAtTime(still ? 0 : 0.65 * side, end);
    } else sky.connect(audio.taps);
    far.type = "lowpass";
    far.frequency.setValueAtTime(3200, t);
    far.frequency.exponentialRampToValueAtTime(14000, t + time * 0.5);
    far.frequency.exponentialRampToValueAtTime(2600, end);
    far.connect(sky);
    play("whoosh", t + time * 0.5 - 2.2, 0.32, sky);
    play("hohoho", t + time * 0.4, 2.1, sky);
    play("cascade", t + time * 0.84, 0.5);
    // The tune steps back while he speaks.
    audio.master.gain.setTargetAtTime(0.15, t + time * 0.38, 0.3);
    audio.master.gain.setTargetAtTime(0.38, t + time * 0.4 + 4.2, 0.5);
    if (audio.on) t = audio.nextT + Math.ceil((t - audio.nextT) / STEP) * STEP;
    for (let i = 0; t < end; i++, t += STEP) {
      const near = Math.sin(Math.PI * Math.min(1, 0.1 + 0.9 * (1 - (end - t) / time)));
      play("jingle", t, 0.68 * SHAKES[i % 8] * near ** 1.3, far, 0.97 + 0.02 * (i % 4), (i * 2 % 3) * 0.5, 0.45);
    }
  }

  const visible = () => {
    if (!audio.ctx || audio.paused) return;
    if (document.hidden) audio.ctx.suspend();
    else audio.ctx.resume().catch(() => {});
  };
  document.addEventListener("visibilitychange", visible);
  return {toggleAudio, gift, star, santa, destroy() {
    document.removeEventListener("visibilitychange", visible);
    clearInterval(audio.timer);
    audio.ctx?.close();
  }};
}
