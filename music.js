// Petite ambiance originale par jeu (générée par le navigateur, aucun fichier à envoyer).
// Pour mettre ta propre musique : ajoute assets/music/brawlstars.mp3, clashroyale.mp3, etc.
(() => {
  // bpm, son, volume, 2 phrases de mélodie (notes MIDI, 0 = silence), accords, batterie (k grosse caisse, s caisse claire, h charleston)
  const T = {
    brawlstars:   { bpm: 128, wave: "square",   vol: .03,  drum: "k.h.s.h.k.k.s.hh",
      mel: [[69,0,72,74,76,0,74,72,69,0,67,69,72,0,0,0],[76,76,0,79,76,0,74,72,74,0,72,69,69,0,0,0]], chords: [[57,60,64],[53,57,60],[55,59,62],[52,56,59]] },
    clashroyale:  { bpm: 100, wave: "sawtooth", vol: .022, drum: "k...s.k.k...s.ss",
      mel: [[62,0,69,0,74,72,69,0,65,0,67,69,62,0,0,0],[74,0,74,76,77,0,76,74,72,0,69,72,74,0,0,0]], chords: [[50,53,57],[55,58,62],[48,52,55],[45,49,52]] },
    clashofclans: { bpm: 84,  wave: "triangle", vol: .08,  drum: "k.......s.....h.",
      mel: [[67,0,71,74,72,0,71,0,69,0,64,67,62,0,0,0],[71,0,74,79,76,0,74,0,72,0,71,69,67,0,0,0]], chords: [[55,59,62],[52,55,59],[48,52,55],[50,54,57]] },
    hayday:       { bpm: 104, wave: "sine",     vol: .1,   drum: "k.h.h.h.s.h.h.h.",
      mel: [[72,76,79,0,81,79,76,0,74,77,81,0,79,0,72,0],[79,0,77,76,74,0,76,77,79,81,79,76,72,0,0,0]], chords: [[60,64,67],[53,57,60],[55,59,62],[60,64,67]] }
  };
  const current = () => T[location.hash.slice(1)] ? location.hash.slice(1) : "brawlstars";
  let on = false;
  try { on = localStorage.getItem("music") === "1"; } catch (e) {}
  let ctx, timer, audio, step = 0;

  let out, noise;
  function note(midi, t, dur, wave, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = wave; o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(out); o.start(t); o.stop(t + dur);
  }
  function drum(type, t) {
    if (type === "k") {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(45, t + .12);
      g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.0001, t + .16);
      o.connect(g).connect(out); o.start(t); o.stop(t + .17);
      return;
    }
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), len = type === "s" ? .12 : .04;
    src.buffer = noise; f.type = "highpass"; f.frequency.value = type === "s" ? 1500 : 7000;
    g.gain.setValueAtTime(type === "s" ? .06 : .025, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    src.connect(f).connect(g).connect(out); src.start(t); src.stop(t + len);
  }
  function synth(game) {
    const m = T[game], half = 30 / m.bpm;
    out = ctx.createGain(); out.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate / 5, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    step = 0;
    let next = ctx.currentTime + .05;
    // les notes sont programmées un peu à l'avance pour un rythme régulier
    timer = setInterval(() => {
      if (next < ctx.currentTime) next = ctx.currentTime + .05;
      while (next < ctx.currentTime + .25) {
        const i = step % 16, bar = Math.floor(step / 16), chord = m.chords[bar % 4];
        const n = m.mel[Math.floor(bar / 2) % 2][i];
        if (n) note(n, next, half * 1.8, m.wave, m.vol);
        if (i % 8 === 0) chord.forEach(c => note(c, next, half * 7.5, "triangle", .022));
        if (i % 4 === 0) note(chord[0] - 12, next, half * 3.5, "triangle", .07);
        if (m.drum[i] !== ".") drum(m.drum[i], next);
        next += half; step++;
      }
    }, 60);
  }
  function stop() {
    clearInterval(timer);
    if (out) { out.disconnect(); out = null; }
    if (audio) { audio.pause(); audio = null; }
  }
  function play() {
    stop();
    if (!on || document.hidden) return;
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
    const game = current();
    const a = audio = new Audio("assets/music/" + game + ".mp3");
    a.loop = true; a.volume = .35;
    // pas de fichier personnel : on joue la boucle générée
    a.play().catch(err => { if (audio === a && err.name !== "NotAllowedError") { audio = null; clearInterval(timer); synth(game); } });
  }

  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "musicbtn notranslate";
  const paint = () => { btn.textContent = on ? "🔊" : "🔇"; btn.setAttribute("aria-label", on ? "Couper la musique" : "Activer la musique"); btn.title = btn.getAttribute("aria-label"); };
  btn.onclick = e => {
    e.stopPropagation(); on = !on;
    try { localStorage.setItem("music", on ? "1" : "0"); } catch (x) {}
    paint(); play();
  };
  const css = document.createElement("style");
  css.textContent = ".musicbtn{position:fixed;left:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:50;width:48px;height:48px;border-radius:50%;border:2px solid #4640b0;background:#201c5a;font-size:1.3rem;cursor:pointer}";
  document.head.append(css); paint(); document.body.append(btn);
  addEventListener("hashchange", play);
  document.addEventListener("visibilitychange", play);
  // le navigateur n'autorise le son qu'après un premier geste
  addEventListener("pointerdown", e => { if (on && e.target !== btn) play(); }, { once: true });
})();
