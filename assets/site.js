(() => {
  const nav = document.getElementById("nav");
  const toggle = document.querySelector("[data-nav-toggle]");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  const DATA = window.RECON_ATLAS;
  const toastEl = document.getElementById("toast");

  function toast(msg) {
    if (!toastEl) return;
    toastEl.hidden = false;
    toastEl.textContent = msg;
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => {
      toastEl.hidden = true;
    }, 1400);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast("copied");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast("copied");
    }
  }

  window.reconCopy = copyText;

  if (DATA && document.getElementById("home-tools")) {
    document.getElementById("home-tools").textContent = String(DATA.tools.length);
    document.getElementById("home-cli").textContent = String(DATA.tools.filter((t) => t.install?.length).length);
    document.getElementById("home-cats").textContent = String(DATA.categories.length);
    document.getElementById("home-unv").textContent = String(DATA.tools.filter((t) => t.status !== "verified").length);
    const grid = document.getElementById("home-cats-grid");
    if (grid) {
      const counts = new Map();
      for (const t of DATA.tools) counts.set(t.cat, (counts.get(t.cat) || 0) + 1);
      grid.innerHTML = DATA.categories
        .map((c) => {
          const n = counts.get(c.id) || 0;
          return `<a class="card" href="atlas.html#cat=${encodeURIComponent(c.id)}"><span class="k">${n} tools</span><h3>${c.name}</h3><p>Open this branch of the atlas.</p></a>`;
        })
        .join("");
    }
  }

  const kitPre = document.getElementById("kit-pre");
  if (kitPre && DATA?.coreKit) {
    kitPre.textContent = DATA.coreKit;
    const copy = () => copyText(DATA.coreKit);
    document.getElementById("copy-kit")?.addEventListener("click", copy);
    document.getElementById("copy-kit-2")?.addEventListener("click", copy);
    kitPre.addEventListener("click", copy);
  }
})();
