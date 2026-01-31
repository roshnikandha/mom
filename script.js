// ---------- Tiny sound effects + music (no mp3 needed) ----------
let audioCtx = null;
let musicOn = false;
let musicOsc = null;
let musicGain = null;

function getCtx() {
  if (!audioCtx)
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function beep(freq = 880, duration = 0.08) {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.value = freq;

  gain.gain.value = 0.0001;
  gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + duration);
}

function toggleMusic() {
  const ctx = getCtx();
  const btn = document.getElementById("toggleMusic");

  if (!musicOn) {
    // simple calm drone music using oscillator
    musicOsc = ctx.createOscillator();
    musicGain = ctx.createGain();

    musicOsc.type = "triangle";
    musicOsc.frequency.value = 196; // G3
    musicGain.gain.value = 0.02;

    musicOsc.connect(musicGain);
    musicGain.connect(ctx.destination);

    musicOsc.start();
    musicOn = true;
    btn.textContent = "Music: On 🎵";
    beep(660, 0.09);
  } else {
    musicOsc.stop();
    musicOsc.disconnect();
    musicGain.disconnect();
    musicOsc = null;
    musicGain = null;
    musicOn = false;
    btn.textContent = "Music: Off 🎵";
    beep(330, 0.09);
  }
}

// ---------- Voice message (Text-to-Speech) ----------
function playVoiceMessage() {
  beep(880, 0.06);
  setTimeout(() => beep(990, 0.06), 80);

  const msg = new SpeechSynthesisUtterance(
    "Maa, you are the greatest human in the world. You are so strong, so pretty, so smart, and so adorable. " +
      "You love me so much, and you always believed in me even when the world was against me. " +
      "You are my mom, my dad, and my god. I love you so much, and I am forever grateful for you.",
  );

  msg.rate = 0.95;
  msg.pitch = 1.05;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(msg);

  spawnHearts(18);
}

// ---------- Cute animations ----------
const hearts = ["💗", "💖", "💘", "💕", "💞", "🌸", "✨"];

function spawnHearts(count = 10) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "heart";
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = 2.5 + Math.random() * 2 + "s";
    el.style.fontSize = 14 + Math.random() * 18 + "px";
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 4200);
  }
}

function confettiBurst() {
  for (let i = 0; i < 80; i++) {
    const dot = document.createElement("div");
    dot.className = "confetti";
    dot.style.left = Math.random() * 100 + "vw";
    dot.style.animationDuration = 1.6 + Math.random() * 1.2 + "s";
    dot.style.background = `hsl(${Math.random() * 360}, 90%, 70%)`;
    document.body.appendChild(dot);

    setTimeout(() => dot.remove(), 3200);
  }
  beep(1040, 0.07);
  setTimeout(() => beep(880, 0.07), 120);
}

document.getElementById("toggleMusic").addEventListener("click", toggleMusic);
document
  .getElementById("playMessage")
  .addEventListener("click", playVoiceMessage);
document.getElementById("surprise").addEventListener("click", () => {
  confettiBurst();
  spawnHearts(25);
});
