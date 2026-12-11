// 画面の切り替え（URLの # 以降で表示する画面を決める）
//   #/                      言語選択
//   #/ja                    トップ（カテゴリーのタイル）
//   #/ja/c/mountain         カテゴリー（地図 → 注意事項 → 一覧）
//   #/ja/c/mountain/sunnegga カテゴリーを開き、その項目の詳細を開いた状態で表示
//   #/ja/faq                よくある質問
//   #/ja/map                全体の地図（カテゴリー別の表示切り替えあり）
//   #/ja/staff              スタッフ向けの使い方
//   #/lobby                 ロビー画面用の自動切り替え表示
//   ※ 以前の #/ja/i/項目名 の形式のURLも、該当するカテゴリーを開いて表示する
(function () {
  const app = document.getElementById("app");
  const langsNav = document.getElementById("langs");
  const foot = document.getElementById("foot");
  let maps = [];
  let lobbyTimer = null;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catById = (id) => CATEGORIES.find((c) => c.id === id);
  const allItems = () => CATEGORIES.flatMap((c) => c.sections.flatMap((s) => s.items.map((it) => ({ cat: c, it }))));
  const findItem = (id) => allItems().find((x) => x.it.id === id);
  const MAP_GROUPS = ["transport", "mountain", "food", "shops"];

  function saveLang(l) { try { localStorage.setItem("lang", l); } catch (e) {} }

  // ---------- 地図 ----------
  function pinHTML(p, big) {
    return `<span class="pin${big ? " big" : ""}" style="background:${p.color}">${p.label}</span>`;
  }
  function pinIcon(p, big) {
    const s = big ? 38 : 28;
    return L.divIcon({ className: "", html: pinHTML(p, big), iconSize: [s, s], iconAnchor: [s / 2, s / 2], popupAnchor: [0, -s / 2] });
  }

  // 地図を描く。places: 表示する場所、fit: 最初に表示する範囲、labels: 名前を常に表示する場所
  function drawMap(el, places, fit, L_, labels) {
    const m = L.map(el, { scrollWheelZoom: false, tap: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(m);
    const markers = {};
    places.forEach((id) => {
      const p = PLACES[id];
      const mk = L.marker([p.lat, p.lng], { icon: pinIcon(p), title: p.name[L_] });
      mk.bindPopup(`<strong>${esc(p.name[L_])}</strong>`, { maxWidth: 220, autoPanPadding: [16, 16] });
      if (labels && labels.includes(id) && p.tag) mk.bindTooltip(esc(p.tag[L_]), { permanent: true, direction: p.tagDir || "right", className: "lbl", offset: [p.tagDir === "left" ? -14 : 14, 0] });
      mk.addTo(m);
      markers[id] = mk;
    });
    fitTo(m, fit && fit.length ? fit : places);
    maps.push(m);
    return { map: m, markers };
  }

  function fitTo(m, ids) {
    const pts = ids.filter((id) => !PLACES[id].far).map((id) => [PLACES[id].lat, PLACES[id].lng]);
    if (!pts.length) return;
    if (pts.length === 1) m.setView(pts[0], 17);
    else m.fitBounds(pts, { padding: [36, 36], maxZoom: 17 });
  }

  // 「地図で見る」：上の地図へ移動し、その場所を拡大して強調する
  function focusPlace(mm, id, L_) {
    const el = mm.map.getContainer();
    const top = el.getBoundingClientRect().top + window.scrollY - document.getElementById("bar").offsetHeight - 8;
    window.scrollTo({ top, behavior: "smooth" });
    Object.entries(mm.markers).forEach(([k, mk]) => mk.setIcon(pinIcon(PLACES[k], k === id)));
    const p = PLACES[id];
    mm.map.setView([p.lat, p.lng], 17);
    setTimeout(() => mm.markers[id].openPopup(), 350);
  }

  // ---------- 共通の部品 ----------
  function nameHTML(it, L_) {
    const n = it.name[L_];
    const local = it.local && it.local !== n ? ` <span class="local">${esc(it.local)}</span>` : "";
    return `<span class="nm">${esc(n)}${local}</span>`;
  }

  function linkHTML(key, label) {
    const s = SRC[key];
    return `<a class="ext" href="${s.url}" target="_blank" rel="noopener">🌐 ${esc(label)}<span class="dom">（${esc(s.label)}）</span></a>`;
  }

  function itemHTML(it, L_) {
    const t = UI[L_];
    const p = it.place ? PLACES[it.place] : null;
    const mark = p ? pinHTML(p) : `<span class="ico">${it.icon || "•"}</span>`;
    let h = `<details class="it" id="it-${it.id}"><summary>${mark}<span class="head">${nameHTML(it, L_)}<span class="sum">${esc(it.summary[L_])}</span></span></summary><div class="body">`;
    h += `<dl>` + it.details.map(([k, v]) => `<dt>${esc(t.lbl[k])}</dt><dd>${esc(v[L_])}</dd>`).join("") + `</dl>`;
    h += `<div class="acts">`;
    if (p) h += `<button type="button" class="mapbtn" data-place="${it.place}">🗺️ ${esc(it.mapBtn === "station" ? t.showStation : t.showMap)}</button>`;
    if (it.official) h += linkHTML(it.official, t.official);
    (it.more || []).forEach((k) => { h += linkHTML(k, SRC[k].label); });
    h += `</div></div></details>`;
    return h;
  }

  function setChrome(L_) {
    document.documentElement.lang = L_ === "zh" ? "zh-Hans" : L_ || "en";
    langsNav.innerHTML = L_ ? LANGS.map((l) => {
      const target = location.hash.replace(/^#\/(en|de|ja|zh)/, "#/" + l);
      return `<a href="${target}" class="${l === L_ ? "on" : ""}" title="${UI[l].langName}">${UI[l].short}</a>`;
    }).join("") : "";
    const t = UI[L_ || "en"];
    foot.innerHTML = L_
      ? `<p>${esc(t.checked)}</p><p>${esc(t.disclaimer)}</p><p><a href="#/${L_}/staff">${esc(t.staff)}</a></p>`
      : `<p>${LANGS.map((l) => esc(UI[l].disclaimer)).join("<br>")}</p>`;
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
        <a href="#/${L_}/map"><span class="ic">🗺️</span>${esc(t.map)}</a>
      </div>
      <a class="feature" href="#/${L_}/c/mountain">🚡 ${esc(t.homeNote)} →</a>`;
  }

  function viewCat(L_, id, openId) {
    const c = catById(id);
    if (!c) return viewHome(L_);
    let h = `<a class="back" href="#/${L_}">← ${esc(UI[L_].back)}</a><h1>${c.icon} ${esc(c.name[L_])}</h1>`;
    if (c.map) h += `<div class="catmap"></div>`;
    if (c.note) h += `<p class="notebox">${esc(c.note[L_])}</p>`;
    if (c.link) h += `<a class="golink" href="#/${L_}/c/${c.link.to}">${esc(c.link.text[L_])}</a>`;
    c.sections.forEach((s) => {
      if (s.title) h += `<h2 class="sec">${s.icon ? s.icon + " " : ""}${esc(s.title[L_])}</h2>`;
      h += `<div class="acc">` + s.items.map((it) => itemHTML(it, L_)).join("") + `</div>`;
      if (s.after) h += `<p class="after">${esc(s.after[L_])}</p>`;
    });
    app.innerHTML = h;

    let mm = null;
    if (c.map) {
      const labels = c.map.places.filter((p) => PLACES[p].tag);
      mm = drawMap(app.querySelector(".catmap"), c.map.places, c.map.fit, L_, labels);
    }
    app.querySelectorAll(".mapbtn").forEach((b) => b.addEventListener("click", () => mm && focusPlace(mm, b.dataset.place, L_)));
    if (openId) {
      const d = document.getElementById("it-" + openId);
      if (d) {
        d.open = true;
        setTimeout(() => {
          const top = d.getBoundingClientRect().top + window.scrollY - document.getElementById("bar").offsetHeight - 8;
          window.scrollTo({ top });
        }, 50);
        return true;
      }
    }
    return false;
  }

  function viewFaq(L_) {
    const t = UI[L_];
    app.innerHTML = `<a class="back" href="#/${L_}">← ${esc(t.back)}</a><h1>❓ ${esc(t.faqTitle)}</h1>
      <div class="acc">${FAQ.map((f) => {
        const c = catById(f.go[0]);
        const href = `#/${L_}/c/${f.go[0]}` + (f.go[1] ? `/${f.go[1]}` : "");
        return `<details class="it"><summary><span class="ico">Q</span><span class="head"><span class="nm">${esc(f.q[L_])}</span></span></summary>
          <div class="body"><p>${esc(f.a[L_])}</p><div class="acts"><a class="golink" href="${href}">${esc(t.related)}：${c.icon} ${esc(c.name[L_])} →</a></div></div></details>`;
      }).join("")}</div>
      <p class="after">${esc(t.askDesk)}</p>`;
  }

  function viewMap(L_, focus) {
    const t = UI[L_];
    const ids = Object.keys(PLACES);
    const groupName = (g) => { const c = catById(g); return `${c.icon} ${c.name[L_]}`; };
    app.innerHTML = `<a class="back" href="#/${L_}">← ${esc(t.back)}</a><h1>🗺️ ${esc(t.map)}</h1>
      <div class="chips" role="group">
        <button type="button" data-g="all" class="on">${esc(t.all)}</button>
        ${MAP_GROUPS.map((g) => `<button type="button" data-g="${g}">${esc(groupName(g))}</button>`).join("")}
      </div>
      <div class="catmap big"></div>
      <p class="after">${esc(t.mapNote)}</p>
      <h2 class="sec">${esc(t.legend)}</h2>
      <div class="legends">${MAP_GROUPS.map((g) => `<div class="lgrp" data-g="${g}"><h3>${esc(groupName(g))}</h3><ul class="legend">` +
        ids.filter((id) => PLACES[id].group === g).map((id) => `<li><button type="button" class="lgbtn" data-place="${id}">${pinHTML(PLACES[id])}<span>${esc(PLACES[id].name[L_])}</span></button></li>`).join("") +
        `</ul></div>`).join("")}</div>`;

    const mm = drawMap(app.querySelector(".catmap"), ids, ids, L_, []);
    const show = (g) => {
      app.querySelectorAll(".chips button").forEach((b) => b.classList.toggle("on", b.dataset.g === g));
      const vis = ids.filter((id) => g === "all" || PLACES[id].group === g);
      ids.forEach((id) => {
        const on = vis.includes(id);
        if (on && !mm.map.hasLayer(mm.markers[id])) mm.markers[id].addTo(mm.map);
        if (!on && mm.map.hasLayer(mm.markers[id])) mm.map.removeLayer(mm.markers[id]);
      });
      app.querySelectorAll(".lgrp").forEach((d) => { d.hidden = !(g === "all" || d.dataset.g === g); });
      fitTo(mm.map, vis);
    };
    app.querySelectorAll(".chips button").forEach((b) => b.addEventListener("click", () => show(b.dataset.g)));
    app.querySelectorAll(".lgbtn").forEach((b) => b.addEventListener("click", () => focusPlace(mm, b.dataset.place, L_)));
    if (focus && PLACES[focus]) { show(PLACES[focus].group); focusPlace(mm, focus, L_); return true; }
    return false;
  }

  function viewStaff(L_) {
    const ja = L_ === "ja";
    const base = location.href.split("#")[0];
    app.innerHTML = `<a class="back" href="#/${L_}">← ${esc(UI[L_].back)}</a><h1>${esc(UI[L_].staff)}</h1>
      <ul class="lines">${(ja ? [
        "PC・タブレットでこのページを開き、旅行者に画面を見せながら案内できます。",
        "画面上部の言語ボタンで、いつでも旅行者の言語に切り替えられます。",
        "「山・観光地」では、行き先ごとに交通手段と乗り場を地図で説明できます。",
        "ロビーの画面では、下の「ロビー表示」を全画面で表示すると、主な案内が自動で切り替わります。",
        "旅行者用のQRコードは「QRコードを印刷」から作成できます。",
      ] : [
        "Open this page on a PC or tablet and show the screen to the guest.",
        "Use the language buttons at the top to switch to the guest's language at any time.",
        "\"Mountains & sightseeing\" shows the transport and the station for each destination on a map.",
        "For a lobby screen, open \"Lobby display\" in full screen. The main information changes automatically.",
        "Use \"Print QR code\" to make a QR code for guests.",
      ]).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="tiles two">
        <a href="#/lobby"><span class="ic">📺</span>${esc(UI[L_].lobby)}</a>
        <a href="qr.html?url=${encodeURIComponent(base)}"><span class="ic">▦</span>${esc(UI[L_].qr)}</a>
      </div>`;
  }

  // ロビー表示：英語のみ。カテゴリーの地図と一覧を順番に自動で表示する
  // 画面の幅・高さに合わせて文字の大きさを自動調整し、スクロールせずに収まるようにする
  let lobbyResize = null;
  function fitLobbyText(box) {
    if (!box) return;
    box.classList.remove("compact");
    const W = window.innerWidth, H = window.innerHeight;
    let hi = Math.max(12, Math.min(H * 0.03, W * 0.02, 34)), lo = 9;
    const fits = () => box.scrollHeight <= box.clientHeight + 1 && box.scrollWidth <= box.clientWidth + 1;
    box.style.fontSize = hi + "px";
    if (!fits()) {
      // 収まる最大の文字サイズを探す
      for (let i = 0; i < 12; i++) {
        const mid = (lo + hi) / 2;
        box.style.fontSize = mid + "px";
        if (fits()) lo = mid; else hi = mid;
      }
      box.style.fontSize = lo + "px";
      // それでも収まらないときは、各項目の1行説明を省いて名前と番号だけにする
      if (!fits()) box.classList.add("compact");
    }
  }
  function viewLobby() {
    const L_ = "en";
    document.body.classList.add("lobby");
    setChrome(null);
    document.documentElement.lang = "en";
    const slides = ["mountain", "transport", "food", "shops", "faq"];
    let n = 0;
    const render = (s) => {
      maps.forEach((m) => m.remove()); maps = [];
      if (s === "faq") {
        app.innerHTML = `<div class="lob nomap"><div class="txt"><h1>❓ ${esc(UI[L_].faqTitle)}</h1><ul class="lines">${FAQ.map((f) => `<li>${esc(f.q[L_])}</li>`).join("")}</ul>
          <p class="note">${esc(UI[L_].askDesk)}</p></div></div>`;
        fitLobbyText(app.querySelector(".txt"));
      } else {
        const c = catById(s);
        const items = c.sections.flatMap((x) => x.items).filter((it) => it.place && c.map.places.includes(it.place) && !PLACES[it.place].far);
        const seen = new Set();
        const rows = items.filter((it) => !seen.has(it.place) && seen.add(it.place));
        app.innerHTML = `<div class="lob"><div class="txt"><h1>${c.icon} ${esc(c.name[L_])}</h1><p class="notebox">${esc(c.note[L_])}</p>
          <ul class="lrows">${rows.map((it) => `<li>${pinHTML(PLACES[it.place])}<div><strong>${esc(it.name[L_])}</strong><div class="sum">${esc(it.summary[L_])}</div></div></li>`).join("")}</ul></div>
          <div class="catmap"></div></div>`;
        fitLobbyText(app.querySelector(".txt"));
        const labels = s === "mountain" ? ["ggb", "sunnegga", "mgp"] : [];
        // 村から離れた場所（ゴルナー渓谷）は一覧に無いので地図にも出さない。
        // 地図の大きさに合わせて細かい段階で拡大し、印の重なりを減らす
        const mm = drawMap(app.querySelector(".catmap"), c.map.places.filter((id) => !PLACES[id].far), c.map.fit, L_, labels);
        mm.map.options.zoomSnap = 0.25;
        const ids = (c.map.fit && c.map.fit.length ? c.map.fit : c.map.places).filter((id) => !PLACES[id].far);
        // 乗り場の名前（左右に表示）が地図の外にはみ出さないよう、左右の余白を広めに取る
        const side = labels.length ? Math.min(130, mm.map.getSize().x * 0.3) : 30;
        mm.map.fitBounds(ids.map((id) => [PLACES[id].lat, PLACES[id].lng]), { paddingTopLeft: [side, 30], paddingBottomRight: [side, 30], maxZoom: 17 });
      }
    };
    const show = () => { render(slides[n % slides.length]); n++; };
    show();
    lobbyTimer = setInterval(show, 15000);
    // 画面の向きや大きさが変わったら、表示中の画面を作り直す
    let t = null;
    lobbyResize = () => { clearTimeout(t); t = setTimeout(() => render(slides[(n - 1) % slides.length]), 250); };
    window.addEventListener("resize", lobbyResize);
  }

  // ---------- ルーティング ----------
  function route() {
    maps.forEach((m) => m.remove()); maps = [];
    if (lobbyTimer) { clearInterval(lobbyTimer); lobbyTimer = null; }
    if (lobbyResize) { window.removeEventListener("resize", lobbyResize); lobbyResize = null; }
    document.body.classList.remove("lobby");
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (parts[0] === "lobby") return viewLobby();
    const L_ = parts[0];
    if (!LANGS.includes(L_)) return viewLang();
    saveLang(L_);
    setChrome(L_);
    const [, kind, id, sub] = parts;
    let scrolled = false;
    if (kind === "c") scrolled = viewCat(L_, id, sub);
    else if (kind === "i") {
      // 以前の形式（#/ja/i/項目名）：項目を含むカテゴリーを開く
      const old = { threeways: ["mountain", null], views: ["mountain", null], village: ["mountain", "museum"], italy: ["mountain", "mgp"], restaurants: ["food", null], supermarket: ["shops", "coop"], pharmacy: ["shops", "amavita"] }[id];
      const f = findItem(id);
      if (f) scrolled = viewCat(L_, f.cat.id, id);
      else if (old) scrolled = viewCat(L_, old[0], old[1]);
      else viewHome(L_);
    }
    else if (kind === "faq") viewFaq(L_);
    else if (kind === "map") scrolled = viewMap(L_, id);
    else if (kind === "staff") viewStaff(L_);
    else viewHome(L_);
    if (!scrolled) window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
})();
