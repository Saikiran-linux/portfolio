// Hero: a person at the centre, three rings of context around them.
// The person follows the pointer; each ring follows the person on a
// softer spring, so the context trails along instead of being carried.

(() => {
  const hero = document.querySelector(".hero");
  const svg = hero && hero.querySelector(".orbits");
  if (!svg) return;

  const NS = "http://www.w3.org/2000/svg";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const RINGS = [
    { r: 0.15, speed: 0.05, k: 60, labels: ["sleep", "heart rate", "calendar", "messages"] },
    { r: 0.27, speed: -0.03, k: 26, labels: ["air quality", "commute", "people nearby", "home"] },
    { r: 0.4, speed: 0.018, k: 11, labels: ["job market", "news", "weather", "prices"] },
  ];

  const el = (name, attrs = {}, parent = svg) => {
    const node = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    parent.appendChild(node);
    return node;
  };

  // Build the scene once.
  const rings = RINGS.map((def, i) => {
    const group = el("g");
    const circle = el("circle", { class: `ring ring--${i + 1}` }, group);
    const signals = def.labels.map((text, j) => {
      const g = el("g", { class: "signal" }, group);
      el("circle", { r: 2.5 }, g);
      const label = el("text", { dy: "0.32em" }, g);
      label.textContent = text;
      return { g, label, offset: (j / def.labels.length) * Math.PI * 2 + i * 0.6 };
    });
    return { def, circle, signals, x: 0, y: 0, vx: 0, vy: 0 };
  });

  const beat = el("circle", { class: "beat", r: 6 });
  const you = el("circle", { class: "you", r: 6 });
  const youLabel = el("text", { class: "you-label", dy: "0.32em" });
  youLabel.textContent = "you";

  const person = { x: 0, y: 0, vx: 0, vy: 0, k: 90 };
  const target = { x: 0, y: 0 };

  let W = 0;
  let H = 0;
  let S = 0;
  let home = { x: 0, y: 0 };
  let lastPointer = -Infinity;
  let last = performance.now();
  let running = false;
  let visible = true;
  let frame = 0;

  const topbar = hero.querySelector(".topbar");
  const copy = hero.querySelector(".hero__copy");
  const OUTER = RINGS[RINGS.length - 1].r;

  function measure() {
    W = hero.clientWidth;
    H = hero.clientHeight;
    if (W < 832) {
      // Narrow screens: fit the rings into the space above the headline.
      const top = topbar.offsetTop + topbar.offsetHeight;
      const room = Math.max(160, copy.offsetTop - top);
      S = Math.min(W * 1.05, (room / 2 + 8) / OUTER);
      home = { x: W * 0.52, y: top + room / 2 };
    } else {
      S = Math.min(W * 0.92, H * 1.3);
      home = { x: W * 0.68, y: H * 0.42 };
    }
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    rings.forEach((ring) => ring.circle.setAttribute("r", (ring.def.r * S).toFixed(1)));
  }

  function place(atRest) {
    if (atRest) {
      person.x = target.x = home.x;
      person.y = target.y = home.y;
      rings.forEach((ring) => {
        ring.x = home.x;
        ring.y = home.y;
      });
    }
  }

  function spring(body, tx, ty, k, dt) {
    const c = 2 * Math.sqrt(k) * 0.9;
    body.vx += ((tx - body.x) * k - body.vx * c) * dt;
    body.vy += ((ty - body.y) * k - body.vy * c) * dt;
    body.x += body.vx * dt;
    body.y += body.vy * dt;
  }

  function render(t) {
    you.setAttribute("cx", person.x.toFixed(1));
    you.setAttribute("cy", person.y.toFixed(1));
    beat.setAttribute("cx", person.x.toFixed(1));
    beat.setAttribute("cy", person.y.toFixed(1));
    youLabel.setAttribute("x", (person.x + 13).toFixed(1));
    youLabel.setAttribute("y", person.y.toFixed(1));

    rings.forEach((ring) => {
      const r = ring.def.r * S;
      ring.circle.setAttribute("cx", ring.x.toFixed(1));
      ring.circle.setAttribute("cy", ring.y.toFixed(1));
      ring.signals.forEach((s) => {
        const a = s.offset + t * ring.def.speed;
        const cos = Math.cos(a);
        const x = ring.x + r * cos;
        const y = ring.y + r * Math.sin(a);
        s.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        const left = cos < 0;
        s.label.setAttribute("x", left ? -8 : 8);
        s.label.setAttribute("text-anchor", left ? "end" : "start");
      });
    });
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;

    if (now - lastPointer > 2500) {
      // Idle: the person wanders a little on their own.
      target.x = home.x + S * 0.035 * Math.sin(t * 0.31);
      target.y = home.y + S * 0.025 * Math.sin(t * 0.47 + 1);
    }

    spring(person, target.x, target.y, person.k, dt);
    rings.forEach((ring) => spring(ring, person.x, person.y, ring.def.k, dt));
    render(t);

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
    place(true);
    render(0);
  }

  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = hero.getBoundingClientRect();
    const dx = e.clientX - r.left - home.x;
    const dy = e.clientY - r.top - home.y;
    const reach = S * 0.16;
    const d = Math.hypot(dx, dy) * 0.55;
    const scale = d > reach ? reach / d : 1;
    target.x = home.x + dx * 0.55 * scale;
    target.y = home.y + dy * 0.55 * scale;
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

  window.addEventListener(
    "resize",
    () => {
      measure();
      if (!running) setStatic();
    },
    { passive: true }
  );

  measure();
  place(true);
  render(0);
  if (!reduceMotion.matches) start();

  // Web fonts change the headline's height, so measure again once they land.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measure();
      if (performance.now() - lastPointer > 2500) place(true);
      if (!running) render(0);
    });
  }
})();
