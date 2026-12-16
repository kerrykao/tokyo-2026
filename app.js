(function () {
  "use strict";
  var T = window.TRIP;
  var $ = function (s) { return document.querySelector(s); };

  /* ---------- icons (line style) ---------- */
  var P = {
    coffee: '<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
    meal: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    nap: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sight: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z"/>',
    flight: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    hotel: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    link: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
    access: '<circle cx="16" cy="4" r="1.5"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.4 3.5"/><path d="M4.2 14.5a5 5 0 0 0 6.9 5.3"/><path d="M13.8 17.5a5 5 0 0 0-6.9-5.3"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    snow: '<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/>',
    coat: '<path d="M12 2v6"/><path d="M8 2 4 5v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V5l-4-3"/><path d="m8 2 4 6 4-6"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    cross: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    food: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M7 7c0-2 2-2 2-4M12 7c0-2 2-2 2-4M17 7c0-2 2-2 2-4"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    chev: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>'
  };
  function ic(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || "") + "</svg>"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function mapUrl(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function telUrl(t) { return "tel:" + t.replace(/[^0-9#+]/g, "").replace("#", "%23"); }

  /* ---------- Tokyo date / time (overridable for testing: ?date=2026-12-19&time=13:30) ---------- */
  var qs = new URLSearchParams(location.search);
  function tokyoNow() {
    var f = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    var p = {}; f.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: qs.get("date") || (p.year + "-" + p.month + "-" + p.day), time: qs.get("time") || (p.hour + ":" + p.minute) };
  }
  var NOW = tokyoNow();
  function dayDiff(a, b) { return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5); }
  var todayDay = T.days.filter(function (d) { return d.date === NOW.date; })[0] || null;
  var defaultDay = todayDay ? todayDay.n : 1;

  /* ---------- status pill ---------- */
  (function () {
    var s = $("#status"), until = dayDiff(NOW.date, T.start);
    if (todayDay) s.textContent = "今天 Day " + todayDay.n;
    else if (until > 0) s.textContent = "還有 " + until + " 天出發";
    else if (until === 0) s.textContent = "今天出發！";
    else s.textContent = "旅程回憶";
  })();

  /* ---------- tabs ---------- */
  var tabrow = $("#tabrow");
  tabrow.innerHTML = T.days.map(function (d) {
    return '<button class="tab" role="tab" id="tab-' + d.n + '" data-day="' + d.n + '" aria-selected="false" aria-label="第 ' + d.n + ' 天 ' + d.md + '">' +
      (todayDay && todayDay.n === d.n ? '<i class="dot" aria-hidden="true"></i>' : "") +
      "<b>D" + d.n + "</b><span>" + d.md + "</span></button>";
  }).join("");
  tabrow.addEventListener("click", function (e) {
    var b = e.target.closest(".tab"); if (b) go("#day-" + b.dataset.day);
  });
  $("#todayBtn").addEventListener("click", function () { go("#day-" + defaultDay); });

  /* ---------- bottom nav ---------- */
  $("#nav-day").innerHTML = ic("route") + "<span>每日行程</span>";
  $("#nav-overview").innerHTML = ic("info") + "<span>總覽</span>";
  $("#nav-bookings").innerHTML = ic("list") + "<span>預約清單</span>";
  $("#nav-sos").innerHTML = '<span class="bubble">' + ic("cross") + "</span><span>緊急就醫</span>";

  /* ---------- renderers ---------- */
  var KIND = { coffee: "coffee", meal: "meal", nap: "nap", sight: "sight", flight: "flight", hotel: "hotel" };
  var TAGS = {
    coffee: ["", "coffee", "咖啡站"], nap: ["nap", "nap", "寶寶午睡"], elevator: ["", "access", "電梯・推車友善"],
    book: ["book", "cal", "需預約"], xmas: ["xmas", "snow", "聖誕限定"], warm: ["warm", "coat", "外套隨身帶"]
  };

  function placeHTML(p) {
    var choice = p.choice ? '<span class="choice' + (p.choice === "首選" ? " first" : "") + '">' + esc(p.choice) + "</span>" : "";
    var links = (p.links || []).map(function (l) {
      return '<a class="btn" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + ic("link") + esc(l.text) + "</a>";
    }).join("");
    var mUrl = mapUrl(p.map || p.name);
    var thumb = p.img ? '<a class="place-thumb" href="' + mUrl + '" target="_blank" rel="noopener" aria-label="在 Google 地圖查看 ' + esc(p.name) + '"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" onerror="this.parentElement.style.display=\'none\'"></a>' : "";
    return '<li class="place"><div class="place-body"><div class="name">' + choice + esc(p.name) + "</div>" +
      (p.note ? '<div class="note">' + esc(p.note) + "</div>" : "") +
      '<div class="actions"><a class="btn map" href="' + mUrl + '" target="_blank" rel="noopener">' + ic("pin") + "地圖</a>" + links + "</div></div>" +
      thumb + "</li>";
  }

  function nowIndex(d) {
    if (!todayDay || todayDay.n !== d.n) return -1;
    var idx = -1;
    d.blocks.forEach(function (b, i) { if (NOW.time >= b.time) idx = i; });
    if (idx === -1) return -1;
    var b = d.blocks[idx], last = idx === d.blocks.length - 1;
    var endT = b.end || (last ? "21:00" : "99:99");
    return NOW.time < endT ? idx : -1;
  }

  function renderDay(n) {
    var d = T.days[n - 1]; if (!d) d = T.days[0];
    var ni = nowIndex(d);
    var isToday = todayDay && todayDay.n === d.n;
    return '<div class="view c-' + d.color + '">' +
      '<section class="day-banner" aria-labelledby="dh"><div class="wrap">' +
      '<div class="ed-kicker"><span>' + esc(d.en) + '</span><span class="rule" aria-hidden="true"></span><span class="zh-k">' + d.md + "（" + d.wd + "）</span>" +
      (isToday ? '<span class="today-flag">今天</span>' : "") + "</div>" +
      '<div class="day-title-row"><div><h2 id="dh">' + esc(d.title) + "</h2>" + (d.sub ? '<p class="sub">' + esc(d.sub) + "</p>" : "") + "</div>" +
      '<div class="v-accent" aria-hidden="true">東京冬旅</div></div>' +
      '<div class="photo-frame"><img src="' + esc(d.photo) + '" alt="' + esc(d.title) + '" width="960" height="540">' +
      '<div class="photo-notch"><b>' + esc(d.code) + "</b>・" + d.md + "</div></div>" +
      "</div></section>" +
      '<section class="band-stone"><div class="wrap">' +
      '<ol class="timeline">' + d.blocks.map(function (b, i) {
        var tags = (b.tags || []).map(function (t) { var g = TAGS[t]; return g ? '<span class="tag ' + g[0] + '">' + ic(g[1]) + g[2] + "</span>" : ""; }).join("");
        return '<li class="block' + (i === ni ? " now" : "") + '" id="b-' + d.n + "-" + i + '">' +
          '<div class="when"><b>' + b.time + "</b>" + (b.end ? "<small>– " + b.end + "</small>" : "") + "</div>" +
          '<article class="card">' + (i === ni ? '<div class="now-tag">現在進行中</div>' : "") +
          '<div class="chead"><span class="ctime">' + b.time + (b.end ? "<small>–" + b.end + "</small>" : "") + "</span>" +
          '<span class="label">' + ic(KIND[b.kind] || "sight") + esc(b.label) + "</span></div>" +
          "<h3>" + esc(b.title) + "</h3>" +
          '<p class="text">' + esc(b.text) + "</p>" +
          (tags ? '<div class="tags">' + tags + "</div>" : "") +
          (b.places ? '<ul class="places">' + b.places.map(placeHTML).join("") + "</ul>" : "") +
          "</article></li>";
      }).join("") + "</ol>" + navFoot(d.n) + "</div></section></div>";
  }

  function navFoot(n) {
    var prev = T.days[n - 2], next = T.days[n];
    return '<div class="actions day-pager">' +
      (prev ? '<a class="btn grow" href="#day-' + prev.n + '">← Day ' + prev.n + "</a>" : "") +
      (next ? '<a class="btn grow solid" href="#day-' + next.n + '">Day ' + next.n + "・" + esc(next.title) + " →</a>" : '<a class="btn grow" href="#overview">看旅程總覽</a>') +
      "</div>";
  }

  function renderOverview() {
    var h = T.hotel;
    return '<div class="view">' +
      '<section class="page-head"><div class="wrap">' +
      '<div class="ed-kicker"><span>Journey Overview</span><span class="rule" aria-hidden="true"></span><span class="zh-k">12/18–12/23</span></div>' +
      '<h2>旅程總覽</h2><p class="muted small" style="margin-top:4px">6 天 5 夜・' + esc(T.members) + "</p>" +
      '<div class="photo-frame"><img src="hero.jpg" alt="冬日東京晴空塔夜景" width="1200" height="675"><div class="photo-notch"><b>TOKYO</b>・WINTER</div></div>' +
      "</div></section>" +

      '<section class="band-stone"><div class="wrap">' +
      '<div class="section"><h3>' + ic("flight") + "航班</h3>" +
      T.flights.map(function (f) {
        return '<div class="panel"><div class="pass-top"><b>' + f.dir + "・" + f.date + '</b><span class="no">' + f.no + "</span></div>" +
          '<div class="pass"><div><div class="t">' + f.dep + '</div><div class="code">' + f.from + '</div></div><div class="plane">' + ic("flight") + "</div>" +
          '<div><div class="t">' + f.arr + '</div><div class="code">' + f.to + "</div></div></div></div>";
      }).join("") +
      '<p class="muted small" style="margin-top:10px">' + esc(T.airline) + "</p>" +
      '<div class="panel" style="margin-top:12px"><h4>機場接送</h4><p class="muted">' + esc(T.pickup) + "</p></div></div>" +

      '<div class="section"><h3>' + ic("hotel") + "住宿</h3>" +
      '<div class="panel"><h4>' + esc(h.name) + '</h4><p class="muted small">' + esc(h.en) + "・" + esc(h.address) + "</p>" +
      '<p style="margin-top:8px;font-weight:700">' + esc(h.stay) + "</p>" +
      '<ul class="list" style="margin-top:12px">' + h.notes.map(function (x) { return '<li><span class="ic">' + ic("check") + '</span><span class="muted">' + esc(x) + "</span></li>"; }).join("") + "</ul>" +
      '<div class="actions" style="margin-top:14px"><a class="btn map grow" href="' + mapUrl(h.map) + '" target="_blank" rel="noopener">' + ic("pin") + "飯店地圖</a></div></div></div>" +
      "</div></section>" +

      '<section class="band-white"><div class="wrap">' +
      '<div class="section"><h3>' + ic("sun") + "每日節奏</h3><div class=\"panel\"><ul class=\"list\">" +
      T.rules.map(function (r) { return '<li><span class="ic">' + ic(r.icon) + "</span><div><b>" + esc(r.title) + '</b><span class="muted small">' + esc(r.text) + "</span></div></li>"; }).join("") +
      "</ul></div></div>" +

      '<div class="section"><h3>' + ic("route") + "六天一覽</h3>" +
      T.days.map(function (d) {
        return '<a class="daylink" href="#day-' + d.n + '"><img class="thumb" src="' + esc(d.photo) + '" alt="" width="76" height="52"><span><span class="d">' + esc(d.code) + "・" + d.md + "</span><b>" + esc(d.title) + '</b></span><span class="chev">' + ic("chev") + "</span></a>";
      }).join("") + "</div></div></section></div>";
  }

  function renderBookings() {
    return '<div class="view">' +
      '<section class="page-head"><div class="wrap">' +
      '<div class="ed-kicker"><span>Before You Go</span><span class="rule" aria-hidden="true"></span><span class="zh-k">出發前確認</span></div>' +
      '<h2>預約清單</h2><p class="muted small" style="margin-top:4px">訂位請選 5 位（0–2 歲幼兒也算 1 位）</p>' +
      "</div></section>" +
      '<section class="band-stone"><div class="wrap">' +
      '<div class="section"><h3>' + ic("cal") + "門票與餐廳</h3>" +
      T.bookings.map(function (b) {
        return '<div class="panel"><span class="pill" style="color:var(--navy);background:var(--tint)">' + esc(b.date) + "</span><h4>" + esc(b.text) + "</h4>" +
          (b.links ? '<div class="actions">' + b.links.map(function (l) { return '<a class="btn solid" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + ic("link") + esc(l.text) + "</a>"; }).join("") + "</div>" : "") + "</div>";
      }).join("") + "</div>" +
      '<div class="section"><h3>' + ic("hotel") + "住宿與交通確認</h3><div class=\"panel\"><ul class=\"list check\">" +
      T.confirm.map(function (x) { return '<li><span class="ic">' + ic("check") + '</span><span class="muted">' + esc(x) + "</span></li>"; }).join("") + "</ul></div></div>" +
      '<div class="section"><h3>' + ic("coat") + "隨身裝備提醒</h3><div class=\"panel\"><ul class=\"list check\">" +
      T.packing.map(function (x) { return '<li><span class="ic">' + ic("coat") + '</span><span class="muted">' + esc(x) + "</span></li>"; }).join("") + "</ul></div></div></div></section></div>";
  }

  function renderSOS() {
    var M = T.medical;
    function inst(c) {
      return '<div class="panel"><span class="pill">' + esc(c.tag) + "</span><h4>" + esc(c.name) + "</h4>" +
        (c.jp ? '<p class="muted small">' + esc(c.jp) + "</p>" : "") +
        '<p class="muted small" style="margin-top:6px">📍 ' + esc(c.where) + "</p>" +
        (c.hours ? '<p class="muted small">🕘 ' + esc(c.hours) + "</p>" : "") +
        (c.note ? '<p class="muted small" style="margin-top:6px">' + esc(c.note) + "</p>" : "") +
        '<div class="actions"><a class="btn call grow" href="' + telUrl(c.tel) + '">' + ic("phone") + esc(c.tel) + '</a><a class="btn map" href="' + mapUrl(c.map) + '" target="_blank" rel="noopener">' + ic("pin") + "地圖</a></div></div>";
    }
    return '<div class="view">' +
      '<section class="page-head"><div class="wrap">' +
      '<div class="ed-kicker" style="color:var(--red)"><span>Emergency &amp; Medical</span><span class="rule" style="background:var(--red)" aria-hidden="true"></span><span class="zh-k" style="color:var(--red)">醫療資訊</span></div>' +
      '<h2>緊急就醫</h2><p class="muted small" style="margin-top:4px">點電話號碼即可直接撥打</p>' +
      "</div></section>" +
      '<section class="band-stone"><div class="wrap">' +
      '<div class="sos-hero"><h4>緊急狀況・叫救護車</h4><p>呼吸困難、意識不清、嚴重受傷時直接撥打</p><a class="btn" href="tel:119">' + ic("phone") + "撥打 119</a></div>" +
      '<div class="section"><h3>' + ic("cross") + "輕症先看診所（離飯店近）</h3>" + M.clinics.map(inst).join("") + "</div>" +
      '<div class="section"><h3>' + ic("hotel") + "大型醫院（夜間急診／重症）</h3>" + M.hospitals.map(inst).join("") + "</div>" +
      '<div class="section"><h3>' + ic("phone") + "求助專線</h3>" +
      M.hotlines.filter(function (h) { return !h.big; }).map(function (h) {
        return '<div class="panel"><h4>' + esc(h.name) + '</h4><p class="muted small">' + esc(h.note) + "</p>" +
          '<div class="actions"><a class="btn call grow" href="' + telUrl(h.tel) + '">' + ic("phone") + esc(h.tel) + "</a>" +
          (h.alt ? '<a class="btn grow" href="' + telUrl(h.alt) + '">' + ic("phone") + esc(h.alt) + "</a>" : "") + "</div></div>";
      }).join("") + "</div>" +
      '<div class="section"><h3>' + ic("doc") + "看診要帶什麼</h3><div class=\"panel\"><ul class=\"list\">" +
      M.bring.map(function (x) { return '<li><span class="ic">' + ic("check") + '</span><span class="muted">' + esc(x) + "</span></li>"; }).join("") + "</ul></div></div>" +
      '<div class="section"><h3>' + ic("chat") + "日語小抄（給櫃台看）</h3>" +
      M.phrases.map(function (p) { return '<div class="phrase"><div class="jp" lang="ja">' + esc(p.jp) + '</div><div class="zh">' + esc(p.zh) + "</div></div>"; }).join("") +
      "</div></div></section></div>";
  }

  function footerHTML() {
    return '<footer class="site-footer"><div class="wrap">' +
      '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="1.6"/><circle cx="16" cy="16" r="4" fill="#C7B293"/></svg>' +
      '<div class="f-en">TOKYO FAMILY JOURNEY</div>' +
      '<div class="f-zh">東京家族行・祝旅途平安愉快</div>' +
      '<div class="f-note">2026.12.18 – 12.23・三代同堂冬季旅記</div>' +
      "</div></footer>";
  }

  /* ---------- router ---------- */
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function route() {
    var h = location.hash.replace("#", "") || "day";
    var view = "day", n = defaultDay, m = h.match(/^day-(\d)$/);
    if (m) n = Math.min(6, Math.max(1, +m[1]));
    else if (h === "overview" || h === "bookings" || h === "sos") view = h;

    var main = $("#main");
    main.innerHTML = (view === "day" ? renderDay(n) : view === "overview" ? renderOverview() : view === "bookings" ? renderBookings() : renderSOS()) + footerHTML();

    $("#tabs").hidden = view !== "day";
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (t) { t.setAttribute("aria-selected", String(view === "day" && +t.dataset.day === n)); });
    $("#todayBtn").classList.toggle("show", view === "day" && !!todayDay && todayDay.n !== n);
    Array.prototype.forEach.call(document.querySelectorAll(".nav a"), function (a) {
      if (a.dataset.v === view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $("#nav-day").setAttribute("href", "#day-" + (view === "day" ? n : defaultDay));
    document.title = (view === "day" ? "Day " + n + "・" + T.days[n - 1].title : { overview: "旅程總覽", bookings: "預約清單", sos: "緊急就醫" }[view]) + "｜東京家族行";

    var nowEl = document.querySelector(".block.now");
    if (nowEl && !route.scrolledNow) { route.scrolledNow = true; setTimeout(function () { nowEl.scrollIntoView({ behavior: "smooth", block: "start" }); }, 250); }
    else window.scrollTo(0, 0);
    var sel = document.querySelector('.tab[aria-selected="true"]'); if (sel && sel.blur) sel.blur();
  }
  window.addEventListener("hashchange", route);
  route();

  /* ---------- offline ---------- */
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
