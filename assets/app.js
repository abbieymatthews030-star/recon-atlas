(() => {
  const DATA = window.RECON_ATLAS;
  if (!DATA) {
    document.getElementById("tree").innerHTML = "<p class='empty'>Catalog failed to load (data/tools.js).</p>";
    return;
  }

  const params = new URLSearchParams(location.search);
  const state = {
    q: (params.get("q") || "").toLowerCase(),
    type: "all",
    cat: "all",
    open: new Set(DATA.categories.map((c) => c.id)),
  };

  const $ = (id) => document.getElementById(id);
  const qEl = $("q");
  const treeEl = $("tree");
  const emptyEl = $("empty");
  const railEl = $("rail");
  const filtersEl = $("filters");
  const drawer = $("drawer");
  const scrim = $("scrim");
  const dossier = $("dossier");
  const toastEl = $("toast");

  const TYPES = [
    { id: "all", label: "All" },
    { id: "cli", label: "CLI / GitHub" },
    { id: "web", label: "Web" },
    { id: "guide", label: "Guides" },
    { id: "unverified", label: "Unverified" },
    { id: "install", label: "Has install" },
  ];

  function norm(s) {
    return (s || "").toLowerCase();
  }

  function matches(tool) {
    if (state.cat !== "all" && tool.cat !== state.cat) return false;
    if (state.type === "cli" && tool.type !== "cli") return false;
    if (state.type === "web" && tool.type !== "web") return false;
    if (state.type === "guide" && tool.type !== "guide") return false;
    if (state.type === "unverified" && tool.status === "verified") return false;
    if (state.type === "install" && !(tool.install && tool.install.length)) return false;
    if (!state.q) return true;
    const blob = [tool.name, tool.desc, tool.github, tool.url, (tool.tags || []).join(" "), tool.usage, tool.cat]
      .map(norm)
      .join(" ");
    return blob.includes(state.q);
  }

  function catName(id) {
    return DATA.categories.find((c) => c.id === id)?.name || id;
  }

  function nodeClass(tool) {
    if (tool.type === "guide") return "guide";
    if (tool.status === "abandoned") return "abandoned";
    if (tool.status !== "verified") return "unverified";
    if (tool.type === "web") return "web";
    return "";
  }

  function renderStats(visible) {
    $("stat-tools").textContent = String(visible.length);
    $("stat-cli").textContent = String(visible.filter((t) => t.install && t.install.length).length);
    $("stat-unverified").textContent = String(DATA.tools.filter((t) => t.status !== "verified").length);
    $("stat-guides").textContent = String(DATA.tools.filter((t) => t.type === "guide").length);
  }

  function renderFilters() {
    filtersEl.innerHTML = TYPES.map(
      (t) => `<button type="button" data-type="${t.id}" class="${state.type === t.id ? "on" : ""}">${t.label}</button>`
    ).join("");
  }

  function renderRail(grouped, visible) {
    const total = visible.length;
    const rows = [`<button type="button" data-cat="all" class="${state.cat === "all" ? "on" : ""}"><span>All</span><span class="n">${total}</span></button>`];
    for (const cat of DATA.categories) {
      const n = grouped.get(cat.id)?.length || 0;
      if (!n && state.q) continue;
      rows.push(
        `<button type="button" data-cat="${cat.id}" class="${state.cat === cat.id ? "on" : ""}"><span>${cat.name}</span><span class="n">${n}</span></button>`
      );
    }
    railEl.innerHTML = rows.join("");
  }

  function renderTree(grouped) {
    const cats = DATA.categories.filter((c) => grouped.get(c.id)?.length);
    if (!cats.length) {
      treeEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    treeEl.innerHTML = cats
      .map((cat) => {
        const tools = grouped.get(cat.id);
        const open = state.open.has(cat.id);
        return `<article class="cat" data-cat="${cat.id}">
          <button class="cat-h" type="button" data-toggle="${cat.id}">
            <span class="chev">${open ? "▾" : "▸"}</span>
            <span>${cat.name}</span>
            <span class="count">${tools.length}</span>
          </button>
          <div class="nodes" ${open ? "" : "hidden"}>
            ${tools
              .map(
                (t) => `<button type="button" class="node ${nodeClass(t)}" data-id="${t.id}">
                  <span class="dot"></span>${escapeHtml(t.name)}
                </button>`
              )
              .join("")}
          </div>
        </article>`;
      })
      .join("");
  }

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function statusBadge(tool) {
    if (tool.status === "verified") return `<span class="badge ok">verified</span>`;
    if (tool.status === "abandoned") return `<span class="badge bad">abandoned / likely dead</span>`;
    return `<span class="badge warn">unverified</span>`;
  }

  function openTool(id) {
    const tool = DATA.tools.find((t) => t.id === id);
    if (!tool) return;
    const hash = new URLSearchParams();
    if (state.cat !== "all") hash.set("cat", state.cat);
    hash.set("tool", id);
    location.hash = hash.toString();
    const installs = (tool.install || [])
      .map(
        (item, i) => `<div class="block">
          <header><span>${escapeHtml(item.label)}</span><button type="button" data-copy="${i}">copy</button></header>
          <pre data-copy="${i}">${escapeHtml(item.cmd)}</pre>
        </div>`
      )
      .join("");
    const links = [];
    if (tool.url) links.push(`<a href="${escapeHtml(tool.url)}" target="_blank" rel="noopener">Open resource</a>`);
    if (tool.github) links.push(`<a href="https://github.com/${escapeHtml(tool.github)}" target="_blank" rel="noopener">GitHub</a>`);
    dossier.innerHTML = `
      <div class="kicker">${escapeHtml(catName(tool.cat))} · ${escapeHtml(tool.type)}</div>
      <h3>${escapeHtml(tool.name)}</h3>
      <div class="badges">
        ${statusBadge(tool)}
        <span class="badge">${escapeHtml(tool.type)}</span>
        ${(tool.tags || []).map((x) => `<span class="badge">${escapeHtml(x)}</span>`).join("")}
      </div>
      <p class="desc">${escapeHtml(tool.desc)}</p>
      <div class="links">${links.join("")}${tool.install?.length ? `<button class="copy-all" type="button" id="copy-all">copy all installs</button>` : ""}</div>
      ${tool.install?.length ? `<div class="kicker">Install — press a block to copy</div>${installs}` : `<p class="note">Web resource or guide. No local install. Use the link above.</p>`}
      ${tool.usage ? `<div class="kicker">Example</div><div class="block"><header><span>usage</span><button type="button" data-copy="usage">copy</button></header><pre data-copy="usage">${escapeHtml(tool.usage)}</pre></div>` : ""}
      ${tool.note ? `<p class="note">${escapeHtml(tool.note)}</p>` : ""}
    `;
    dossier.dataset.id = id;
    drawer.hidden = false;
    scrim.hidden = false;
  }

  function closeDrawer() {
    drawer.hidden = true;
    scrim.hidden = true;
    const hash = new URLSearchParams();
    if (state.cat !== "all") hash.set("cat", state.cat);
    const next = hash.toString();
    history.replaceState(null, "", location.pathname + location.search + (next ? "#" + next : ""));
  }

  function toast(msg) {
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

  function currentTool() {
    return DATA.tools.find((t) => t.id === dossier.dataset.id);
  }

  function render() {
    const visible = DATA.tools.filter(matches);
    const grouped = new Map();
    for (const tool of visible) {
      if (!grouped.has(tool.cat)) grouped.set(tool.cat, []);
      grouped.get(tool.cat).push(tool);
    }
    renderStats(visible);
    renderFilters();
    renderRail(grouped, visible);
    renderTree(grouped);
    $("view-title").textContent = state.cat === "all" ? "All categories" : catName(state.cat);
    $("view-sub").textContent = `${visible.length} shown · click a node for install commands`;
  }

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-type]");
    if (!btn) return;
    state.type = btn.dataset.type;
    render();
  });

  railEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cat]");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    if (state.cat !== "all") state.open.add(state.cat);
    const hash = new URLSearchParams();
    if (state.cat !== "all") hash.set("cat", state.cat);
    history.replaceState(null, "", location.pathname + location.search + (hash.toString() ? "#" + hash.toString() : ""));
    render();
  });

  treeEl.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-toggle]");
    if (toggle) {
      const id = toggle.dataset.toggle;
      if (state.open.has(id)) state.open.delete(id);
      else state.open.add(id);
      render();
      return;
    }
    const node = e.target.closest("[data-id]");
    if (node) openTool(node.dataset.id);
  });

  $("expand-all").onclick = () => {
    DATA.categories.forEach((c) => state.open.add(c.id));
    render();
  };
  $("collapse-all").onclick = () => {
    state.open.clear();
    render();
  };
  $("core-kit").onclick = () => {
    copyText(DATA.coreKit);
    openTool("core-recon-kit");
  };
  $("close-drawer").onclick = closeDrawer;
  scrim.onclick = closeDrawer;

  dossier.addEventListener("click", (e) => {
    const tool = currentTool();
    if (!tool) return;
    if (e.target.id === "copy-all") {
      const blob = (tool.install || []).map((x) => `# ${x.label}\n${x.cmd}`).join("\n\n");
      copyText(blob);
      return;
    }
    const copyBtn = e.target.closest("[data-copy]");
    if (!copyBtn) return;
    const key = copyBtn.dataset.copy;
    if (key === "usage") copyText(tool.usage || "");
    else copyText(tool.install?.[Number(key)]?.cmd || "");
  });

  qEl.addEventListener("input", () => {
    state.q = norm(qEl.value.trim());
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== qEl && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      qEl.focus();
    }
    if (e.key === "Escape") {
      if (!drawer.hidden) closeDrawer();
      else qEl.blur();
    }
  });

  function bootHash() {
    const h = new URLSearchParams(location.hash.replace(/^#/, ""));
    const cat = h.get("cat");
    const tool = h.get("tool");
    if (cat && DATA.categories.some((c) => c.id === cat)) {
      state.cat = cat;
      state.open.add(cat);
      render();
    }
    if (tool) openTool(decodeURIComponent(tool));
  }

  if (state.q && qEl) qEl.value = params.get("q") || "";
  render();
  bootHash();
  window.addEventListener("hashchange", bootHash);
})();
