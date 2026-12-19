/* StudySprint WEB mode
   Can be placed anywhere in the web copy of the app (head or end): it starts after the page has loaded. In a normal browser it:
     - lets each person view ONE document (they can reopen that same one), then keeps asking them to get the app
     - blocks downloads, video playback and online exams ("download the app")
   Inside the Android app it does nothing at all. */
(function () {
  "use strict";

  var APK_URL = "STUDYSPRINT.apk";        // same file name as on the website
  var PAID_UNLOCK_WEB = false;            // true = people with an active plan get everything on the web too
  var PROMPT_EVERY_MS = 4 * 60 * 1000;    // gentle reminder while they browse
  var FIRST_PROMPT_MS = 25 * 1000;        // first reminder after they log in

  // The Android app exposes "Android" (it already uses window.Android for notifications and downloads).
  function isApp() { return !!window.Android || /StudySprintApp/i.test(navigator.userAgent || ""); }
  var started = false;
  function start() {
  if (started || isApp()) return;
  started = true;

  function uid() { return localStorage.getItem("currentUser") || ""; }
  function docKey() { return "ss_web_doc_" + uid(); }
  function restricted() {
    if (isApp()) return false;
    if (PAID_UNLOCK_WEB) { try { var u = uid(); if (u && isLicenseActive(u)) return false; } catch (e) {} }
    return true;
  }
  function wrap(name, fn) {                       // replace a function of the app, keep the original for when not restricted
    var orig = window[name];
    if (typeof orig !== "function") return;
    window[name] = function () { return restricted() ? fn.apply(this, arguments) : orig.apply(this, arguments); };
  }

  /* ---------- look ---------- */
  document.body.classList.add("web-mode");
  var css = document.createElement("style");
  css.textContent =
    "body.web-mode .quota-pill{display:none!important}" +
    "body.web-mode .ss-pv-foot{display:none!important}" +
    "body.web-mode .vc-play{font-size:0!important}body.web-mode .vc-play::after{content:'🔒';font-size:22px}" +
    "body.web-mode .ec-go{font-size:0!important}body.web-mode .ec-go::after{content:'🔒 App only';font-size:13px;font-weight:800}" +
    "#webBar{display:none;position:fixed;left:0;right:0;bottom:calc(var(--nav-h,64px) + env(safe-area-inset-bottom,0px));z-index:9400;background:#0B3B8B;color:#fff;padding:9px 12px;align-items:center;gap:10px;font:600 12.5px/1.35 'Plus Jakarta Sans',system-ui,sans-serif}" +
    "body.web-mode.app-on #webBar{display:flex}" +
    "#webBar span{flex:1}#webBar a{background:#00C853;color:#0B3B8B;font-weight:800;text-decoration:none;padding:8px 13px;border-radius:9px;white-space:nowrap}" +
    "#webPrompt{position:fixed;inset:0;z-index:100001;background:rgba(15,23,42,.7);display:none;align-items:center;justify-content:center;padding:18px}" +
    "#webPrompt.on{display:flex}" +
    "#webPrompt .wp{background:#fff;border-radius:20px;max-width:360px;width:100%;padding:26px 22px 18px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.4);font-family:'Plus Jakarta Sans',system-ui,sans-serif}" +
    "#webPrompt img{width:62px;height:62px;border-radius:16px;margin:0 auto 10px;display:block;object-fit:cover}" +
    "#webPrompt h3{font-size:19px;color:#0B3B8B;margin:0 0 8px}#webPrompt p{font-size:14px;color:#475569;line-height:1.55;margin:0 0 16px}" +
    "#webPrompt .go{display:block;background:linear-gradient(90deg,#00C853,#00a844);color:#fff;font-weight:800;font-size:15px;text-decoration:none;padding:14px;border-radius:12px}" +
    "#webPrompt .no{margin-top:8px;background:none;border:0;color:#64748b;font-size:13px;padding:9px;cursor:pointer;font-family:inherit}" +
    "#webPrompt small{display:block;margin-top:6px;color:#94a3b8;font-size:11.5px}";
  document.head.appendChild(css);

  var bar = document.createElement("div");
  bar.id = "webBar";
  bar.innerHTML = '<span>🌐 You are on StudySprint Web. View 1 document here. Downloads, videos &amp; exams are in the app.</span><a href="' + APK_URL + '" download>Get the app</a>';
  document.body.appendChild(bar);

  var pop = document.createElement("div");
  pop.id = "webPrompt";
  pop.innerHTML =
    '<div class="wp" role="dialog" aria-modal="true"><img src="https://user2918.na.imgto.link/public/20260402/1000390541.avif" alt="" onerror="this.style.display=\'none\'">' +
    '<h3 id="wpTitle"></h3><p id="wpText"></p>' +
    '<a class="go" href="' + APK_URL + '" download>⬇ Download the StudySprint app</a>' +
    '<button class="no" id="wpNo" type="button">Not now</button><small>Already installed? Open the app and log in with this account.</small></div>';
  document.body.appendChild(pop);

  var MSG = {
    doc:      ["Download the app to open more", "You have used your 1 document view on the web. The app gives you all the revision materials for your university, with easy downloads."],
    download: ["Downloads are in the app", "Saving documents to your phone works in the StudySprint app. Get it free and keep your notes offline."],
    video:    ["Videos play in the app", "Educational videos are available in the StudySprint app. Download it to watch and learn."],
    exam:     ["Online exams are in the app", "Timed exams with instant marking are available in the StudySprint app. Download it to test yourself."],
    after:    ["Liked that document?", "The app has the rest of your university's papers, notes and CATs, plus videos and online exams."],
    tick:     ["Revise easier with the app", "Open more documents, download them, watch videos and sit exams in the StudySprint app."]
  };
  var lastPrompt = Date.now() - PROMPT_EVERY_MS + FIRST_PROMPT_MS;
  function prompt(kind) {
    var m = MSG[kind] || MSG.tick;
    document.getElementById("wpTitle").textContent = m[0];
    document.getElementById("wpText").textContent = m[1];
    pop.classList.add("on");
    lastPrompt = Date.now();
  }
  document.getElementById("wpNo").addEventListener("click", function () { pop.classList.remove("on"); lastPrompt = Date.now(); });

  /* ---------- one document only ---------- */
  function openOnly(d) {
    try { ssDocs = [d]; ssIdx = 0; ssCounted = {}; ssCounted[d.link] = 1; ssOpenPreview(); }
    catch (e) { prompt("download"); }
  }
  function allowed(link) {                         // true if this is the person's one document (or it is still free to pick)
    var first = localStorage.getItem(docKey());
    return !first || first === link;
  }

  wrap("downloadFile", function (link, btn) {
    if (!uid()) { alert("Please login first"); return; }
    if (typeof ssDriveId !== "function" || !btn || !ssDriveId(link)) { prompt("download"); return; }   // only previewable documents
    if (!allowed(link)) { prompt("doc"); return; }
    var li = btn.closest(".file-item"), d = li && ssDocFromLi(li);
    if (!d) { prompt("download"); return; }
    localStorage.setItem(docKey(), link);
    openOnly(d);
  });
  wrap("openSavedDoc", function (i) {
    var x = (typeof dlShown !== "undefined") && dlShown[i];
    if (!x) return;
    if (!ssDriveId(x.link)) { prompt("download"); return; }
    if (!allowed(x.link)) { prompt("doc"); return; }
    localStorage.setItem(docKey(), x.link);
    var meta = CATEGORY_META[CATEGORY_META[x.cat] ? x.cat : "reference-books"];
    openOnly({ btn: null, link: x.link, name: x.name, cat: meta.icon + " " + meta.tag, catKey: x.cat, img: x.img });
  });
  wrap("ssStep", function () { prompt("doc"); });                       // no flipping to other documents

  /* ---------- no downloads, videos or exams ---------- */
  ["ssRequestDownload", "ssDoDownload", "ssStartDownload", "ssGuideProceed"].forEach(function (n) { wrap(n, function () { prompt("download"); }); });
  wrap("openVideo", function () { prompt("video"); });
  wrap("openExam", function () { prompt("exam"); });

  /* ---------- keep asking ---------- */
  var origClose = window.ssClosePreview;
  if (typeof origClose === "function") {
    window.ssClosePreview = function () {
      var wasOpen = (typeof ssOpen !== "undefined") && ssOpen;
      var r = origClose.apply(this, arguments);
      if (restricted() && wasOpen) setTimeout(function () { prompt("after"); }, 700);
      return r;
    };
  }
  setInterval(function () {
    if (!restricted() || !document.body.classList.contains("app-on")) return;
    if (pop.classList.contains("on") || (typeof ssOpen !== "undefined" && ssOpen)) return;
    if (Date.now() - lastPrompt >= PROMPT_EVERY_MS) prompt("tick");
  }, 15000);
  }

  // Starts only once the whole page has loaded, so it works wherever the <script> tag is placed.
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
})();
