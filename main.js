// Tabs (Essays, Projects, About) and the essay reader.
// Routes live in the hash:  #essays/<id>  #projects  #projects/<id>  #about

(() => {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const smooth = () => (reduce.matches ? "auto" : "smooth");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const TABS = ["essays", "projects", "about"];
  const ESSAYS = ["future", "realtime", "context", "memory", "verify", "interaction"];

  const byId = (prefix) => (id) => document.getElementById(prefix + id);
  const tab = byId("tab-");
  const panel = byId("panel-");
  const pick = byId("pick-");
  const essay = byId("essay-");

  const top = $(".top");
  const tabsBar = $(".tabs");
  const pickList = $(".index__list");
  const flow = $(".flow");
  const flowLinks = $$(".flow a");

  const state = { tab: null, essay: "future" };

  function enter(el) {
    if (reduce.matches) return;
    el.classList.remove("enter");
    void el.offsetWidth;
    el.classList.add("enter");
  }

  function showTab(id, animate) {
    const changed = id !== state.tab;
    TABS.forEach((t) => {
      const on = t === id;
      tab(t).setAttribute("aria-selected", String(on));
      tab(t).tabIndex = on ? 0 : -1;
      panel(t).hidden = !on;
    });
    state.tab = id;
    if (changed && animate) enter(panel(id));
  }

  function showEssay(id, animate) {
    if (!ESSAYS.includes(id)) id = "future";
    const changed = id !== state.essay;
    ESSAYS.forEach((e) => {
      const on = e === id;
      pick(e).setAttribute("aria-selected", String(on));
      pick(e).tabIndex = on ? 0 : -1;
      essay(e).hidden = !on;
    });
    state.essay = id;

    // The line shows the whole system on the opening essay, one part on the others.
    flow.classList.toggle("flow--all", id === "future");
    flowLinks.forEach((a) => {
      if (a.parentElement.dataset.part === id) a.setAttribute("aria-current", "step");
      else a.removeAttribute("aria-current");
    });

    if (changed && animate) enter(essay(id));

    // On narrow screens the list scrolls sideways: keep the open essay in view.
    if (pickList.scrollWidth > pickList.clientWidth) {
      const p = pick(id);
      const left = p.offsetLeft - pickList.offsetLeft - (pickList.clientWidth - p.offsetWidth) / 2;
      pickList.scrollTo({ left, behavior: animate ? smooth() : "auto" });
    }
  }

  // Arriving from an essay: point at the project it named.
  function spotlight(id) {
    const el = document.getElementById("proj-" + id);
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: smooth() });
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
    el.focus({ preventScroll: true });
  }

  // After a switch, bring the tabs back into view if the reader had scrolled past them.
  function settle() {
    const bottom = top.getBoundingClientRect().bottom;
    if (bottom < 0) window.scrollTo({ top: window.scrollY + bottom - 16, behavior: smooth() });
  }

  function route(fromUser) {
    const [head, sub] = decodeURIComponent(location.hash.slice(1)).split("/");
    const before = state.tab + "/" + state.essay;

    if (head === "projects" || head === "about") {
      showTab(head, fromUser);
      if (head === "projects" && sub) return spotlight(sub);
    } else {
      showTab("essays", fromUser);
      showEssay(sub || (head === "essays" ? state.essay : "future"), fromUser);
    }

    if (fromUser && before !== state.tab + "/" + state.essay) settle();
  }

  // Arrow keys move between tabs and Space opens one, as tablists should.
  function roving(list, keys) {
    list.addEventListener("keydown", (e) => {
      const items = $$('[role="tab"]', list);
      const i = items.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === " ") {
        e.preventDefault();
        items[i].click();
        return;
      }
      const n = items.length;
      let j = null;
      if (keys.next.includes(e.key)) j = i + 1;
      else if (keys.prev.includes(e.key)) j = i - 1;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = n - 1;
      if (j === null) return;
      e.preventDefault();
      const next = items[(j + n) % n];
      next.focus();
      next.click();
    });
  }
  roving(tabsBar, { next: ["ArrowRight"], prev: ["ArrowLeft"] });
  roving(pickList, { next: ["ArrowDown", "ArrowRight"], prev: ["ArrowUp", "ArrowLeft"] });

  window.addEventListener("hashchange", () => route(true));
  route(false);
})();
