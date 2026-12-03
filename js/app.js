// 画面の切り替え（URLの # 以降で表示する画面を決める）
//   #/                 言語選択
//   #/ja               カテゴリー一覧
//   #/ja/c/transport   カテゴリーの中身
//   #/ja/i/threeways   1つの項目
//   #/ja/faq           よくある質問
//   #/ja/map/ggb       地図（場所を指定すると強調表示）
//   #/ja/staff         スタッフ向けの使い方
//   #/lobby            ロビー画面用の自動切り替え表示
(function () {
  const app = document.getElementById("app");
  const langsNav = document.getElementById("langs");
  const foot = document.getElementById("foot");
  let maps = [];
  let lobbyTimer = null;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const allItems = () => CATEGORIES.flatMap((c) => c.items.map((it) => Object.assign({ cat: c }, it)));
  const findItem = (id) => allItems().find((it) => it.id === id);

  function saveLang(l) { try { localStorage.setItem("lang", l); } catch (e) {} }

  // ---------- 部品 ----------
  function itemHTML(it, L, withMore) {
    const t = UI[L];
    const hasMap = it.places && it.places.length > 0;
    let h = `<section class="item${hasMap ? " hasmap" : ""}${it.rows && it.rows.length > 4 ? " long" : ""}" id="item-${it.id}"><div class="txt"><h2>${esc(it.title[L])}</h2>`;
    if (it.type === "list") {
      h += `<p class="intro">${esc(it.intro[L])}</p><ol class="compare">`;
      it.rows.forEach((r) => {
        const p = PLACES[r.place];
        const name = r.name ? r.name[L] : p.name[L];
        h += `<li><span class="pin" style="background:${p.color}">${p.label}</span>
          <div><strong>${esc(name)}</strong>
          <div class="where">📍 ${esc(r.where[L])}</div>
          <div class="to">${it.whatIcon || "➜"} ${esc(r.what[L])}</div></div></li>`;
      });
      h += `</ol>`;
    }
    if (it.lines && it.lines[L].length) {
      h += `<ul class="lines">` + it.lines[L].map((x) => `<li>${esc(x)}</li>`).join("") + `</ul>`;
    }
    if (it.photo) h += `<img class="photo" src="${esc(it.photo)}" alt="">`;
    if (it.sources && it.sources.length) {
      h += `<p class="src">${esc(t.sources)}: ` + it.sources.map((s) => `<a href="${SRC[s].url}" target="_blank" rel="noopener">${esc(SRC[s].label)}</a>`).join(" / ") + `</p>`;
    }
    h += `</div>`;
    if (hasMap) {
      h += `<div class="minimap" data-places="${it.places.join(",")}"></div>`;
    }
    return h + `</section>`;
  }

  function pinIcon(p, big) {
    return L.divIcon({ className: "", html: `<span class="pin${big ? " big" : ""}" style="background:${p.color}">${p.label}</span>`, iconSize: [28, 28], iconAnchor: [14, 14] });
  }

  function drawMap(el, ids, L_, focus) {
    const pts = ids.map((id) => PLACES[id]);
    const m = L.map(el, { scrollWheelZoom: false, attributionControl: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(m);
    ids.forEach((id) => {
      const p = PLACES[id];
      L.marker([p.lat, p.lng], { icon: pinIcon(p, id === focus) }).addTo(m).bindTooltip(p.name[L_], { permanent: ids.length <= 4 && ids.every((x) => ["transport", "shops"].includes(PLACES[x].group)) && !(id === "station" && ids.includes("ggb")), direction: "right", offset: [12, 0] });
    });
    if (pts.length === 1) m.setView([pts[0].lat, pts[0].lng], 17);
    else m.fitBounds(pts.map((p) => [p.lat, p.lng]), { padding: [40, 40] });
    maps.push(m);
    return m;
  }

  function initMinimaps(L_) {
    document.querySelectorAll(".minimap").forEach((el) => drawMap(el, el.dataset.places.split(","), L_));
  }

  function setChrome(L_) {
    document.documentElement.lang = L_ === "zh" ? "zh-Hans" : L_ || "en";
    langsNav.innerHTML = L_ ? LANGS.map((l) => {
      const target = location.hash.replace(/^#\/(en|de|ja|zh)/, "#/" + l);
      return `<a href="${target}" class="${l === L_ ? "on" : ""}" title="${UI[l].langName}">${UI[l].short}</a>`;
    }).join("") : "";
    foot.innerHTML = L_ ? `<p>${esc(UI[L_].checked)}</p><p><a href="#/${L_}/staff">${esc(UI[L_].staff)}</a></p>` : "";
  }

  // ---------- 各画面 ----------
  function viewLang() {
    setChrome(null);
    app.innerHTML = `<div class="hero"><h1>Zermatt</h1><p>Welcome · Willkommen · ようこそ · 欢迎</p></div>
      <p class="ask">Choose your language · Sprache wählen · 言語を選んでください · 请选择语言</p>
      <div class="langpick">${LANGS.map((l) => `<a href="#/${l}">${UI[l].langName}</a>`).join("")}</div>`;
  }

  function viewHome(L_) {
    const t = UI[L_];
    app.innerHTML = `<h1>${esc(t.hello)}</h1><p class="ask">${esc(t.chooseTopic)}</p>
      <div class="tiles">
        ${CATEGORIES.map((c) => `<a href="#/${L_}/c/${c.id}"><span class="ic">${c.icon}</span>${esc(c.name[L_])}</a>`).join("")}
        <a href="#/${L_}/faq"><span class="ic">❓</span>${esc(t.faqTitle)}</a>
        <a href="#/${L_}/map"><span class="ic">🗺</span>${esc(t.map)}</a>
      </div>
      <a class="feature" href="#/${L_}/i/threeways">🚡 ${esc(findItem("threeways").title[L_])}</a>`;
  }

  function viewCat(L_, id) {
    const c = CATEGORIES.find((x) => x.id === id);
    if (!c) return viewHome(L_);
    app.innerHTML = `<a class="back" href="#/${L_}">← ${esc(UI[L_].back)}</a>
      <h1>${c.icon} ${esc(c.name[L_])}</h1>` + c.items.map((it) => itemHTML(it, L_)).join("");
    initMinimaps(L_);
  }

  function viewItem(L_, id) {
    const it = findItem(id);
    if (!it) return viewHome(L_);
    app.innerHTML = `<a class="back" href="#/${L_}/c/${it.cat.id}">← ${esc(it.cat.name[L_])}</a>` + itemHTML(it, L_);
    initMinimaps(L_);
  }

  function viewFaq(L_) {
    const t = UI[L_];
    app.innerHTML = `<a class="back" href="#/${L_}">← ${esc(t.back)}</a><h1>❓ ${esc(t.faqTitle)}</h1>
      <div class="faq">${FAQ.map((f) => `<details><summary>${esc(f.q[L_])}</summary>
        <p>${esc(f.a[L_])}</p><a href="#/${L_}/i/${f.goto}">${esc(t.more)} →</a></details>`).join("")}</div>
      <p class="note">${esc(t.askDesk)}</p>`;
  }

  function viewMap(L_, focus) {
    const t = UI[L_];
    const ids = Object.keys(PLACES);
    app.innerHTML = `<a class="back" href="#/${L_}">← ${esc(t.back)}</a><h1>🗺 ${esc(t.map)}</h1>
      <div class="bigmap"></div>
      ${CATEGORIES.map((c) => {
        const grp = { transport: "transport", mountain: "sights", food: "food", shops: "shops" }[c.id];
        const g = ids.filter((id) => PLACES[id].group === grp);
        return `<h2 class="lg">${c.icon} ${esc(c.name[L_])}</h2><ul class="legend">` +
          g.map((id) => `<li><span class="pin" style="background:${PLACES[id].color}">${PLACES[id].label}</span>${esc(PLACES[id].name[L_])}</li>`).join("") + `</ul>`;
      }).join("")}`;
    const m = drawMap(app.querySelector(".bigmap"), ids, L_, focus);
    if (focus && PLACES[focus]) m.setView([PLACES[focus].lat, PLACES[focus].lng], 17);
  }

  function viewStaff(L_) {
    const ja = L_ === "ja";
    const base = location.href.split("#")[0];
    app.innerHTML = `<a class="back" href="#/${L_}">← ${esc(UI[L_].back)}</a><h1>${esc(UI[L_].staff)}</h1>
      <ul class="lines">${(ja ? [
        "PC・タブレットでこのページを開き、旅行者に画面を見せながら案内できます。",
        "画面上部の言語ボタンで、いつでも旅行者の言語に切り替えられます。",
        "「山へ上がる3つの乗り場」は地図付きで説明できます。",
        "ロビーの画面では、下の「ロビー表示」を全画面で表示すると、主な案内が自動で切り替わります。",
        "旅行者用のQRコードは「QRコードを印刷」から作成できます。",
      ] : [
        "Open this page on a PC or tablet and show the screen to the guest.",
        "Use the language buttons at the top to switch to the guest's language at any time.",
        "\"3 ways up the mountain\" explains the three stations with a map.",
        "For a lobby screen, open \"Lobby display\" in full screen. The main information changes automatically.",
        "Use \"Print QR code\" to make a QR code for guests.",
      ]).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="tiles two">
        <a href="#/lobby"><span class="ic">📺</span>${esc(UI[L_].lobby)}</a>
        <a href="qr.html?url=${encodeURIComponent(base)}"><span class="ic">▦</span>${esc(UI[L_].qr)}</a>
      </div>`;
  }

  // ロビー表示：主な案内を、言語を切り替えながら自動で表示する
  function viewLobby() {
    document.body.classList.add("lobby");
    setChrome(null);
    const slides = ["threeways", "ebus", "village", "restaurants", "supermarket", "faq"];
    let n = 0;
    const show = () => {
      maps.forEach((m) => m.remove()); maps = [];
      const L_ = LANGS[Math.floor(n / slides.length) % LANGS.length];
      const s = slides[n % slides.length];
      if (s === "faq") {
        app.innerHTML = `<h1>❓ ${esc(UI[L_].faqTitle)}</h1><ul class="lines">${FAQ.slice(0, 6).map((f) => `<li>${esc(f.q[L_])}</li>`).join("")}</ul>
          <p class="note">${esc(UI[L_].askDesk)}</p>`;
      } else {
        app.innerHTML = itemHTML(findItem(s), L_).replace(/<p class="src">.*?<\/p>/, "");
        initMinimaps(L_);
      }
      n++;
    };
    show();
    lobbyTimer = setInterval(show, 15000);
  }

  // ---------- ルーティング ----------
  function route() {
    maps.forEach((m) => m.remove()); maps = [];
    if (lobbyTimer) { clearInterval(lobbyTimer); lobbyTimer = null; }
    document.body.classList.remove("lobby");
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (parts[0] === "lobby") return viewLobby();
    const L_ = parts[0];
    if (!LANGS.includes(L_)) return viewLang();
    saveLang(L_);
    setChrome(L_);
    const [_, kind, id] = parts;
    if (kind === "c") viewCat(L_, id);
    else if (kind === "i") viewItem(L_, id);
    else if (kind === "faq") viewFaq(L_);
    else if (kind === "map") viewMap(L_, id);
    else if (kind === "staff") viewStaff(L_);
    else viewHome(L_);
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
})();
