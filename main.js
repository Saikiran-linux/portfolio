// Attitude indicator for the hero.
// The pointer sets a target bank and pitch; a lightly underdamped
// spring carries the horizon there, so it settles the way a small
// drone does instead of snapping. With no pointer it drifts gently.

(() => {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const rollOut = hero.querySelector("[data-roll]");
  const pitchOut = hero.querySelector("[data-pitch]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const MAX_ROLL = 28; // degrees
  const MAX_PITCH = 14; // degrees
  const STIFFNESS = 26;
  const DAMPING = 8.2; // critical would be ~10.2: a hint of overshoot

  const roll = { x: 0, v: 0, target: 0 };
  const pitch = { x: 0, v: 0, target: 0 };

  let k = 9; // px per degree
  let lastPointer = -Infinity;
  let last = performance.now();
  let running = false;
  let visible = true;
  let frame = 0;

  const fmt = (deg) => {
    const s = Math.abs(deg).toFixed(1) + "°";
    return deg < -0.05 ? "−" + s : s;
  };

  function measure() {
    k = Math.max(5, Math.min(11, hero.clientHeight / 95));
    hero.style.setProperty("--k", k + "px");
  }

  function render() {
    hero.style.setProperty("--roll", roll.x.toFixed(3) + "deg");
    hero.style.setProperty("--pitch", (pitch.x * k).toFixed(2) + "px");
    if (rollOut) rollOut.textContent = fmt(roll.x);
    if (pitchOut) pitchOut.textContent = fmt(pitch.x);
  }

  function step(axis, dt) {
    const a = (axis.target - axis.x) * STIFFNESS - axis.v * DAMPING;
    axis.v += a * dt;
    axis.x += axis.v * dt;
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    if (now - lastPointer > 2500) {
      const t = now / 1000;
      roll.target = 7 * Math.sin(t * 0.38) + 2.5 * Math.sin(t * 1.1);
      pitch.target = 3 * Math.sin(t * 0.27 + 1.3);
    }

    step(roll, dt);
    step(pitch, dt);
    render();

    frame = requestAnimationFrame(tick);
  }

  function start() {
    if (running || reduceMotion.matches || !visible) return;
    running = true;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(frame);
  }

  function setStatic() {
    stop();
    roll.x = roll.target = -6;
    pitch.x = pitch.target = 2;
    render();
  }

  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = hero.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cyPct = parseFloat(getComputedStyle(hero).getPropertyValue("--cy")) || 42;
    const cy = r.top + r.height * (cyPct / 100);
    const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width / 2)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (r.height / 2)));
    roll.target = nx * MAX_ROLL;
    pitch.target = -ny * MAX_PITCH;
    lastPointer = performance.now();
  });

  hero.addEventListener("pointerleave", () => {
    lastPointer = -Infinity;
  });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible ? start() : stop();
  }).observe(hero);

  reduceMotion.addEventListener("change", () => {
    reduceMotion.matches ? setStatic() : start();
  });

  window.addEventListener("resize", measure, { passive: true });

  measure();
  if (reduceMotion.matches) setStatic();
  else start();
})();
