// Side navigation that follows the scroll, and redirects for links
// from the old tabbed layout.

(() => {
  "use strict";

  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Old links (#essays/<id>, #projects/<id>) open the matching page ---------- */

  const PAGES = {
    future: "essays/future.html",
    context: "essays/context.html",
    fyj: "projects/fyj.html",
    autopilot: "projects/autopilot.html",
    gpt2: "projects/gpt2.html",
    "interaction-model": "projects/interaction-model.html",
    "self-discovering": "projects/self-discovering.html",
    environments: "questions/beyond-screens.html",
  };

  function legacy() {
    const [head, sub] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (head !== "essays" && head !== "projects") return;

    if (PAGES[sub]) {
      location.replace(PAGES[sub]);
      return;
    }
    const section = document.getElementById(head === "essays" ? "writing" : "projects");
    history.replaceState(null, "", "#" + section.id);
    section.scrollIntoView();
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
      let current = sections[0];
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top <= line) current = s;
      });
      // At the very bottom, the last section is the one being read.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1];
      }
      const active = links[sections.indexOf(current)];
      links.forEach((a) => {
        if (a === active) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  if (document.body.dataset.page === "home") {
    legacy();
    window.addEventListener("hashchange", legacy);
  }
  sideNav();
})();
