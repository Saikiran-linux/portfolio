// Side navigation that follows the scroll, "Read aloud" buttons,
// and redirects for links from the old tabbed layout.

(() => {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Old links (#essays/<id>, #projects/<id>) ---------- */

  const ESSAYS = { future: "essays/future.html", context: "essays/context.html" };

  function spotlight(el) {
    el.scrollIntoView({ block: "center", behavior: reduce.matches ? "auto" : "smooth" });
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
    el.focus({ preventScroll: true });
  }

  function legacy() {
    const [head, sub] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (head !== "essays" && head !== "projects") return;

    if (ESSAYS[sub]) {
      location.replace(ESSAYS[sub]);
      return;
    }
    const target = sub && document.getElementById("proj-" + sub);
    if (target) {
      history.replaceState(null, "", "#" + target.id);
      spotlight(target);
    } else {
      const section = document.getElementById(head === "essays" ? "writing" : "projects");
      history.replaceState(null, "", "#" + section.id);
      section.scrollIntoView();
    }
  }

  /* ---------- Side navigation ---------- */

  function sideNav() {
    const links = $$(".sidenav a");
    if (!links.length) return;
    const sections = links.map((a) => document.querySelector(a.hash));
    let ticking = false;

    function update() {
      ticking = false;
      const line = window.innerHeight * 0.4;
      let current = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= line) current = i;
      });
      // At the very bottom, the last section is the one being read.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections.length - 1;
      }
      links.forEach((a, i) => {
        if (i === current) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Read aloud ---------- */

  function readAloud() {
    const buttons = $$(".read");
    const synth = window.speechSynthesis;
    if (!buttons.length || !synth || typeof SpeechSynthesisUtterance === "undefined") return;

    let active = null;

    function set(btn, on) {
      btn.setAttribute("aria-pressed", String(on));
      btn.querySelector("span").textContent = on ? "Stop reading" : "Read aloud";
    }

    function stop() {
      synth.cancel();
      if (active) set(active, false);
      active = null;
    }

    // Each heading, paragraph and list item is read as its own utterance:
    // long single utterances get cut off in some browsers.
    function blocks(root) {
      return $$("h1, h2, h3, h4, p, li, dt, dd", root)
        .filter((el) => !el.closest(".read, .no-read") && !el.querySelector("p, li"))
        .map((el) => el.innerText.trim())
        .filter(Boolean);
    }

    buttons.forEach((btn) => {
      btn.hidden = false;
      set(btn, false);
      btn.addEventListener("click", () => {
        const wasPlaying = active === btn;
        stop();
        if (wasPlaying) return;

        const root = document.getElementById(btn.dataset.read);
        const heading = btn.dataset.heading ? [btn.dataset.heading] : [];
        const parts = heading.concat(blocks(root));
        if (!parts.length) return;

        active = btn;
        set(btn, true);
        parts.forEach((text, i) => {
          const u = new SpeechSynthesisUtterance(text);
          u.lang = document.documentElement.lang || "en";
          if (i === parts.length - 1) u.onend = () => { if (active === btn) stop(); };
          u.onerror = () => { if (active === btn) stop(); };
          synth.speak(u);
        });
      });
    });

    window.addEventListener("pagehide", stop);
  }

  if (document.body.dataset.page === "home") {
    legacy();
    window.addEventListener("hashchange", legacy);
  }
  sideNav();
  readAloud();
})();
