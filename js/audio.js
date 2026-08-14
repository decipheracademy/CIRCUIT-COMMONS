/* Circuit Commons — Audio Manager v1.0
   Loops a background theme, plays an optional short victory sting on mission
   completion, and persists mute state. Safe if audio files are missing
   (games plays silently, no console errors) and safe against browser
   autoplay restrictions (starts on first user interaction, per spec).
*/
window.CCAudio = (() => {
  const KEY = "CC_AUDIO_MUTED";
  let muted = localStorage.getItem(KEY) === "1";
  let started = false;

  const theme = new Audio("assets/audio/theme.mp3");
  theme.loop = true;
  theme.volume = 0.35;
  theme.preload = "auto";
  theme.addEventListener("error", () => {
    // No theme.mp3 present yet — fail silently, game is unaffected.
  });

  const victory = new Audio("assets/audio/victory.mp3");
  victory.volume = 0.5;
  victory.addEventListener("error", () => {});

  function applyMute() {
    theme.muted = muted;
    victory.muted = muted;
  }
  applyMute();

  function start() {
    if (started) return;
    started = true;
    try {
      const p = theme.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => { started = false; });
      }
    } catch (e) {
      started = false;
    }
  }

  function toggle() {
    muted = !muted;
    localStorage.setItem(KEY, muted ? "1" : "0");
    applyMute();
    if (!muted) start();
    return muted;
  }

  function playVictory() {
    if (muted) return;
    try {
      victory.currentTime = 0;
      const p = victory.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (e) {}
  }

  return { start, toggle, playVictory, get muted() { return muted; } };
})();
