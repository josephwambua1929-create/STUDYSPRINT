/* StudySprint: OTP password reset + email confirmation (talks to the Google Apps Script web app)
   - replaces the Firebase "send reset link" flow with a 6-digit emailed code
   - shows a "Confirm your email" screen to unconfirmed accounts only:
       paid plan: 4 hours after the first activation; free plan: 2 days after signup
       "Remind me later" works once (12 hours), then confirming is required
   Load this at the end of <body>, after the main inline script. */
(function () {
  "use strict";

  /* Web-app URLs (the /exec link of each deployment).
       reset  = studysprintkepr@gmail.com      (sends password-reset codes, ROLE = reset)
       verify = supportstudysprint@gmail.com   (sends email-confirmation codes, ROLE = verify)
     You can list extra backup accounts with the same ROLE: they are tried in order if the first
     one is out of daily email quota or unreachable. */
  var ENDPOINTS = {
    reset:  ["https://script.google.com/macros/s/AKfycbz1mqjst5LieV1oTpNiBer-TE4G3TueoIDDVgI33QWGfKeIT-FjO0QfP4j43Ij9vVwIbA/exec"],
    verify: ["https://script.google.com/macros/s/AKfycbxA25_76J-5z2ihzkcRIJFFkYa8FjW83T1De77AOdmjpj1k1zYVpum9_dd1v0q8Bs6W_g/exec"]
  };

  var MSG = {
    bad_email: "Please enter a valid email address.",
    too_soon: "Please wait a minute before asking for another code.",
    too_many: "Too many codes requested. Please try again in an hour.",
    wrong_code: "That code is not correct. Check it and try again.",
    expired: "That code has expired or was not requested. Please request a new one.",
    locked: "Too many wrong attempts. Please request a new code.",
    weak_password: "Password must be at least 6 characters.",
    email_taken: "That email already belongs to another account.",
    auth: "Your session has expired. Please log out and log in again.",
    quota: "We are sending a lot of emails right now. Please try again later.",
    network: "No connection. Check your internet and try again.",
    server: "Something went wrong. Please try again."
  };
  var say = function (code) { return MSG[code] || MSG.server; };
  var $ = function (id) { return document.getElementById(id); };
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ---------------- talking to Apps Script ---------------- */
  // text/plain keeps this a "simple" request, so the browser sends no CORS preflight (Apps Script can't answer one)
  function post(url, payload) {
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 30000);
    return fetch(url, {
      method: "POST", redirect: "follow", signal: ctl.signal,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, error: "network" }; })
      .then(function (r) { clearTimeout(t); return r; });
  }
  // sends the code; fails over to the next account when one is out of quota or unreachable
  async function startAny(kind, payload) {
    var list = ENDPOINTS[kind] || [], last = { ok: false, error: "network" };
    for (var i = 0; i < list.length; i++) {
      if (!/^https:\/\//.test(list[i])) continue;
      var r = await post(list[i], payload);
      if (r.ok) { r.ep = list[i]; return r; }
      last = r;
      if (r.error !== "quota" && r.error !== "network" && r.error !== "server") return r;
    }
    return last;
  }

  /* ---------------- styles + small helpers ---------------- */
  var css = document.createElement("style");
  css.textContent =
    ".sso-ov{position:fixed;inset:0;background:rgba(15,23,42,.68);z-index:100000;display:none;align-items:center;justify-content:center;padding:16px;}" +
    ".sso-ov.on{display:flex;}" +
    ".sso-box{background:#fff;border-radius:14px;padding:24px 22px;max-width:400px;width:100%;max-height:92vh;overflow:auto;text-align:center;box-sizing:border-box;}" +
    ".sso-box h3{color:#1d4ed8;margin:6px 0 8px;font-size:20px;}" +
    ".sso-box p{font-size:14px;color:#555;margin:0 0 12px;line-height:1.45;}" +
    ".sso-in{width:100%;padding:12px;border-radius:8px;border:1px solid #ddd;margin-bottom:10px;box-sizing:border-box;font-size:15px;}" +
    ".sso-code{text-align:center;letter-spacing:8px;font-size:22px;font-weight:700;}" +
    ".sso-btn{width:100%;padding:12px;border:0;border-radius:8px;color:#fff;font-size:16px;cursor:pointer;background:linear-gradient(90deg,#0ea5e9,#0284c7);}" +
    ".sso-btn:disabled{opacity:.6;cursor:not-allowed;}" +
    ".sso-btn.alt{background:#64748b;margin-top:12px;padding:10px;font-size:14px;}" +
    ".sso-link{background:none;border:0;color:#1d4ed8;cursor:pointer;font-size:13px;padding:6px;text-decoration:underline;}" +
    ".sso-link:disabled{color:#94a3b8;text-decoration:none;cursor:default;}" +
    ".sso-err{color:#dc2626;font-size:13px !important;margin:0 0 10px !important;display:none;}" +
    ".sso-note{background:#fef9c3;border:1px solid #fde047;border-radius:8px;padding:10px;color:#713f12 !important;font-size:13px !important;}" +
    ".sso-hint{font-size:12px !important;color:#64748b !important;margin:-4px 0 10px !important;}" +
    ".sso-chk{display:block;text-align:left;font-size:13px;color:#555;margin:0 0 10px;}" +
    ".sso-foot{margin-top:14px;padding-top:12px;border-top:1px solid #eee;font-size:13px;color:#666;}";
  document.head.appendChild(css);

  function overlay(id, html) {
    var ov = document.createElement("div");
    ov.className = "sso-ov"; ov.id = id;
    ov.innerHTML = '<div class="sso-box">' + html + "</div>";
    document.body.appendChild(ov);
    return ov;
  }
  function show(ids, which) { ids.forEach(function (i) { $(i).style.display = i === which ? "block" : "none"; }); }
  function err(id, text) { var e = $(id); e.textContent = text || ""; e.style.display = text ? "block" : "none"; }
  function busy(btn, on, label) { btn.disabled = on; if (label) btn.textContent = label; }
  function countdown(btn, label, secs) {
    var left = secs; btn.disabled = true;
    (function tick() {
      if (left <= 0) { btn.disabled = false; btn.textContent = label; return; }
      btn.textContent = label + " (" + left-- + "s)"; setTimeout(tick, 1000);
    })();
  }
  function digits(inp) { inp.addEventListener("input", function () { inp.value = inp.value.replace(/\D/g, "").slice(0, 6); }); }
  function support(msg) {
    return '<div class="sso-foot">Still stuck? <a href="https://wa.me/254797277757?text=' + encodeURIComponent(msg) +
           '" target="_blank" rel="noopener" style="color:#25D366;font-weight:bold;text-decoration:none;">Chat with us on WhatsApp</a></div>';
  }

  /* =====================================================================
     1) FORGOT PASSWORD  (email -> code -> new password)
     ===================================================================== */
  var RS = ["ssrA", "ssrB", "ssrC"], rFlow = null, rEmail = "";

  function buildReset() {
    overlay("ssoReset",
      '<div style="font-size:40px">🔑</div><h3>Reset Password</h3>' +
      '<div id="ssrA"><p>Enter your registered email address and we\'ll email you a 6-digit code.</p>' +
        '<input class="sso-in" id="ssrEmail" type="email" autocomplete="email" placeholder="e.g. studysprintke@gmail.com">' +
        '<p class="sso-err" id="ssrErrA"></p>' +
        '<button class="sso-btn" id="ssrSend">Send code</button>' +
        '<div><button class="sso-link" id="ssrHave" style="display:none">I already have a code</button></div></div>' +
      '<div id="ssrB" style="display:none"><p>We sent a 6-digit code to <b id="ssrTo"></b>. It expires in 10 minutes.</p>' + SPAM_NOTE +
        '<input class="sso-in sso-code" id="ssrCode" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="000000">' +
        '<input class="sso-in" id="ssrP1" type="password" autocomplete="new-password" placeholder="New password">' +
        '<input class="sso-in" id="ssrP2" type="password" autocomplete="new-password" placeholder="Re-type new password">' +
        '<label class="sso-chk"><input type="checkbox" id="ssrShow"> Show passwords</label>' +
        '<p class="sso-err" id="ssrErrB"></p>' +
        '<button class="sso-btn" id="ssrGo">Reset password</button>' +
        '<div><button class="sso-link" id="ssrResend">Resend code</button> <button class="sso-link" id="ssrBack">Use a different email</button></div></div>' +
      '<div id="ssrC" style="display:none"><div style="font-size:44px">✅</div><p>Your password has been updated. Log in with your new password.</p>' +
        '<button class="sso-btn" id="ssrDone">Go to login</button></div>' +
      support("Am having a problem resetting my password. I cannot see the code. Kindly help, Thank you.") +
      '<button class="sso-btn alt" id="ssrCancel">Cancel</button>');

    digits($("ssrCode"));
    $("ssrShow").onchange = function () { $("ssrP1").type = $("ssrP2").type = this.checked ? "text" : "password"; };
    $("ssrCancel").onclick = closeReset;
    $("ssrSend").onclick = function () { resetSend($("ssrSend"), "ssrErrA", $("ssrEmail").value, "Send code"); };
    $("ssrResend").onclick = function () { resetSend($("ssrResend"), "ssrErrB", rEmail, "Resend code"); };
    $("ssrBack").onclick = function () { err("ssrErrB", ""); $("ssrEmail").value = rEmail; show(RS, "ssrA"); };
    $("ssrHave").onclick = function () { var f = savedFlow(); if (f) { rFlow = f; rEmail = f.email; openCode(); } };
    $("ssrGo").onclick = resetGo;
    $("ssrDone").onclick = function () {
      closeReset();
      var li = $("loginIdentifier"); if (li && rEmail) li.value = rEmail;
    };
  }

  function savedFlow() {
    try {
      var f = JSON.parse(sessionStorage.getItem("ss_reset_flow") || "null");
      return f && Date.now() - f.ts < 600000 ? f : null;
    } catch (e) { return null; }
  }
  function openCode() {
    $("ssrTo").textContent = rEmail; $("ssrCode").value = $("ssrP1").value = $("ssrP2").value = "";
    err("ssrErrB", ""); show(RS, "ssrB"); countdown($("ssrResend"), "Resend code", 60);
  }
  function openReset() {
    if (!$("ssoReset")) buildReset();
    $("ssrEmail").value = ""; err("ssrErrA", ""); err("ssrErrB", "");
    $("ssrSend").disabled = false; $("ssrSend").textContent = "Send code";
    $("ssrCancel").style.display = "block";
    $("ssrHave").style.display = savedFlow() ? "inline" : "none";
    show(RS, "ssrA");
    $("ssoReset").classList.add("on");
  }
  function closeReset() { var o = $("ssoReset"); if (o) o.classList.remove("on"); }

  async function resetSend(btn, errId, emailRaw, label) {
    var email = String(emailRaw || "").trim().toLowerCase();
    err(errId, "");
    if (!EMAIL_RE.test(email)) return err(errId, say("bad_email"));
    busy(btn, true, "Sending...");
    var r = await startAny("reset", { action: "reset-start", email: email });
    if (!r.ok) { busy(btn, false, label); return err(errId, say(r.error)); }
    rEmail = email; rFlow = { ep: r.ep, email: email, ts: Date.now() };
    try { sessionStorage.setItem("ss_reset_flow", JSON.stringify(rFlow)); } catch (e) {}
    busy(btn, false, label);
    openCode();
  }

  async function resetGo() {
    var code = $("ssrCode").value, p1 = $("ssrP1").value, p2 = $("ssrP2").value, btn = $("ssrGo");
    err("ssrErrB", "");
    if (!/^\d{6}$/.test(code)) return err("ssrErrB", "Enter the 6-digit code from your email.");
    if (p1.length < 6) return err("ssrErrB", say("weak_password"));
    if (p1 !== p2) return err("ssrErrB", "The two passwords do not match.");
    if (!rFlow) return err("ssrErrB", say("expired"));
    busy(btn, true, "Updating...");
    var r = await post(rFlow.ep, { action: "reset-confirm", email: rFlow.email, otp: code, newPassword: p1 });
    busy(btn, false, "Reset password");
    if (!r.ok) return err("ssrErrB", say(r.error));
    try { sessionStorage.removeItem("ss_reset_flow"); } catch (e) {}
    $("ssrCancel").style.display = "none";
    show(RS, "ssrC");
  }

  // the existing buttons call these names, so just take them over
  window.forgotPassword = openReset;
  window.closeForgotModal = closeReset;
  window.submitForgotPassword = function () {};

  /* =====================================================================
     2) EMAIL CONFIRMATION GATE  (not at signup; see dueAt below for when it appears)
     ===================================================================== */
  var PAID_DELAY = 4 * 3600000;        // 4 hours after activating a plan
  var FREE_DELAY = 2 * 86400000;       // 2 days after signup on the free plan
  var LATER_DELAY = 12 * 3600000;      // the one "Remind me later"
  var SPAM_NOTE = '<p class="sso-note"><b>Our codes often land in Spam or Junk.</b> If yours is there, please tap ' +
    '"Report not spam". It helps our emails reach you and other students.</p>';
  var VS = ["ssvA", "ssvB", "ssvC"], vFlow = null, vUser = null, vSignedOut = false;

  function buildGate() {
    overlay("ssoGate",
      '<div style="font-size:40px">✉️</div><h3>Confirm your email</h3>' +
      '<div id="ssvA"><p>Confirm your email so you don\'t lose your subscription plan if you forget your password or have account trouble. ' +
        'A working email lets you recover it easily. We\'ll send it a 6-digit code.</p>' + SPAM_NOTE +
        '<input class="sso-in" id="ssvEmail" type="email" autocomplete="email">' +
        '<p class="sso-hint" id="ssvHint">Not your email, or you can\'t open it? Edit it above before you continue.</p>' +
        '<p class="sso-err" id="ssvErrA"></p>' +
        '<button class="sso-btn" id="ssvSend">Send code</button></div>' +
      '<div id="ssvB" style="display:none"><p>We sent a 6-digit code to <b id="ssvTo"></b>. It expires in 10 minutes.</p>' + SPAM_NOTE +
        '<input class="sso-in sso-code" id="ssvCode" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="000000">' +
        '<p class="sso-err" id="ssvErrB"></p>' +
        '<button class="sso-btn" id="ssvGo">Confirm email</button>' +
        '<div><button class="sso-link" id="ssvResend">Resend code</button> <button class="sso-link" id="ssvBack">Wrong email? Change it</button></div></div>' +
      '<div id="ssvC" style="display:none"><div style="font-size:44px">✅</div><p id="ssvDoneMsg"></p>' +
        '<button class="sso-btn" id="ssvDone">Continue</button></div>' +
      '<button class="sso-btn alt" id="ssvLater">Remind me later (one time, 12 hours)</button>' +
      support("Am having a problem confirming my email on StudySprint. Kindly help, Thank you.") +
      '<button class="sso-btn alt" id="ssvOut">Log out</button>');

    digits($("ssvCode"));
    $("ssvEmail").addEventListener("input", function () {
      var changed = this.value.trim().toLowerCase() !== (vUser && vUser.email || "").toLowerCase();
      $("ssvHint").textContent = changed
        ? "You will log in with this new email from now on."
        : "Not your email, or you can't open it? Edit it above before you continue.";
    });
    $("ssvSend").onclick = function () { gateSend($("ssvSend"), "ssvErrA", $("ssvEmail").value, "Send code"); };
    $("ssvResend").onclick = function () { gateSend($("ssvResend"), "ssvErrB", vFlow && vFlow.email, "Resend code"); };
    $("ssvBack").onclick = function () { err("ssvErrB", ""); $("ssvEmail").value = vFlow ? vFlow.email : ""; show(VS, "ssvA"); };
    $("ssvGo").onclick = gateConfirm;
    $("ssvOut").onclick = gateLogout;
    $("ssvLater").onclick = remindLater;
    $("ssvDone").onclick = function () { if (vSignedOut) gateLogout(); else hideGate(); };
  }

  function showGate(user) {
    if (!$("ssoGate")) buildGate();
    vUser = user; vFlow = null; vSignedOut = false;
    $("ssvEmail").value = user.email || "";
    $("ssvHint").textContent = "Not your email, or you can't open it? Edit it above before you continue.";
    err("ssvErrA", ""); err("ssvErrB", "");
    $("ssvSend").disabled = false; $("ssvSend").textContent = "Send code";
    $("ssvOut").style.display = "block";
    $("ssvLater").style.display = snoozedAt(user) ? "none" : "block";      // already used once
    show(VS, "ssvA");
    $("ssoGate").classList.add("on");
  }
  function hideGate() { var o = $("ssoGate"); if (o) o.classList.remove("on"); }

  async function gateSend(btn, errId, emailRaw, label) {
    var email = String(emailRaw || "").trim().toLowerCase();
    err(errId, "");
    if (!EMAIL_RE.test(email)) return err(errId, say("bad_email"));
    var u = window._fbAuth && window._fbAuth.currentUser;
    if (!u) return err(errId, say("auth"));
    busy(btn, true, "Sending...");
    var idToken;
    try { idToken = await u.getIdToken(); } catch (e) { busy(btn, false, label); return err(errId, say("auth")); }
    var same = email === String(u.email || "").toLowerCase();
    var payload = { action: "verify-start", idToken: idToken };
    if (!same) payload.email = email;
    var r = await startAny("verify", payload);
    busy(btn, false, label);
    if (!r.ok) return err(errId, say(r.error));
    vFlow = { ep: r.ep, email: r.email || email };
    $("ssvTo").textContent = vFlow.email; $("ssvCode").value = "";
    err("ssvErrB", ""); show(VS, "ssvB");
    countdown($("ssvResend"), "Resend code", 60);
  }

  async function gateConfirm() {
    var code = $("ssvCode").value, btn = $("ssvGo"), u = window._fbAuth && window._fbAuth.currentUser;
    err("ssvErrB", "");
    if (!/^\d{6}$/.test(code)) return err("ssvErrB", "Enter the 6-digit code from your email.");
    if (!u || !vFlow) return err("ssvErrB", say("auth"));
    busy(btn, true, "Checking...");
    var idToken;
    try { idToken = await u.getIdToken(); } catch (e) { busy(btn, false, "Confirm email"); return err("ssvErrB", say("auth")); }
    var r = await post(vFlow.ep, { action: "verify-confirm", idToken: idToken, otp: code });
    busy(btn, false, "Confirm email");
    if (!r.ok) return err("ssvErrB", say(r.error));
    await finishVerify(u, r);
  }

  async function finishVerify(u, r) {
    var uid = u.uid;
    try { await u.reload(); await u.getIdToken(true); }          // pick up the confirmed flag + new email in the token
    catch (e) { vSignedOut = true; }                              // changing the email can end old sessions
    if (r.changed) {                                              // local copy first, so the UI is right even offline
      try {
        var users = JSON.parse(localStorage.getItem("users") || "{}");
        if (users[uid]) { users[uid].email = r.email; localStorage.setItem("users", JSON.stringify(users)); }
      } catch (e) {}
    }
    if (!vSignedOut) {                                            // the server copies the token's email into the profile on this call
      try { if (window.SS) await SS.pull(); } catch (e) {}
      try {
        var us = JSON.parse(localStorage.getItem("users") || "{}");
        if (us[uid] && typeof loadUserData === "function") loadUserData(us[uid], uid);
      } catch (e) {}
    }
    if (!vSignedOut && !u.emailVerified) vSignedOut = true;
    $("ssvDoneMsg").textContent = vSignedOut
      ? "Email confirmed. Please log in again" + (r.changed ? " with your new email: " + r.email : ".")
      : (r.changed ? "Email confirmed and updated. From now on log in with " + r.email + "." : "Your email is confirmed. Thank you!");
    $("ssvDone").textContent = vSignedOut ? "Go to login" : "Continue";
    $("ssvOut").style.display = "none";
    $("ssvLater").style.display = "none";
    show(VS, "ssvC");
  }

  // plain log out (the app's own logout can be locked for free users; this one must always work)
  function gateLogout() {
    var id = localStorage.getItem("currentUser");
    try { if (window.SS && id) SS.clearLocal(id); } catch (e) {}
    localStorage.removeItem("currentUser");
    try { if (window._fbSignOut && window._fbAuth) window._fbSignOut(window._fbAuth).catch(function () {}); } catch (e) {}
    hideGate();
    if (typeof returnToLoginScreen === "function") returnToLoginScreen(); else location.reload();
  }

  /* ---------------- when is confirmation due? ---------------- */
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
  }
  function now() { return Date.now() + Number(localStorage.getItem("ss_skew") || 0); }   // server clock

  function dueAt(user) {
    var lic = read("s_licenses", {})[user.uid];
    if (lic && lic.expiresAt > now()) {
      // count from the FIRST activation, so renewing does not restart the 4 hours
      var times = read("s_payments_" + user.uid, []).concat(lic)
        .map(function (s) { return s.activatedAt; }).filter(Boolean);
      return Math.min.apply(null, times) + PAID_DELAY;
    }
    var created = Date.parse(user.metadata && user.metadata.creationTime) || now();
    return created + FREE_DELAY;
  }
  function snoozedAt(user) { return Number(localStorage.getItem("ss_later_" + user.uid)) || 0; }
  function remindLater() {
    if (!vUser || snoozedAt(vUser)) return;
    try { localStorage.setItem("ss_later_" + vUser.uid, String(now())); }
    catch (e) { return err($("ssvB").style.display === "block" ? "ssvErrB" : "ssvErrA", say("server")); }
    hideGate();
  }
  function isDue(user) {
    var t = snoozedAt(user);
    return now() >= dueAt(user) && (!t || now() >= t + LATER_DELAY);
  }
  function examRunning() {          // never cover a timed exam; ask once it is over
    return typeof EX !== "undefined" && !!EX && EX.phase === "running" && exOpen;
  }
  function gateOpen() { var o = $("ssoGate"); return !!o && o.classList.contains("on"); }

  var watch = null, gateUser = null;

  async function check(user) {
    if (user !== gateUser || user.emailVerified || gateOpen() || examRunning() || !isDue(user)) return;
    // due by the saved data: refresh first, in case a plan was activated on another device
    try { if (window.SS) await SS.pull(); } catch (e) {}
    try { await user.reload(); } catch (e) {}                 // may have been confirmed elsewhere
    if (user !== gateUser || user.emailVerified || gateOpen() || examRunning() || !isDue(user)) return;
    showGate(user);
  }

  async function onUser(user) {
    clearInterval(watch);
    gateUser = user;
    if (!user) { hideGate(); return; }
    if (!user.emailVerified) { try { await user.reload(); } catch (e) {} }   // stored copy may be stale
    if (user !== gateUser) return;
    hideGate();
    if (user.emailVerified) return;
    var running = false;
    var tick = async function () {
      if (running) return;
      running = true;
      try { await check(user); } finally { running = false; }
    };
    watch = setInterval(tick, 30000);     // catches the 4-hour / 2-day mark while the app is open
    tick();
  }
  // the Firebase module loads after this file, so wait for it
  (function arm() {
    if (window._fbAuth && window._fbOnAuthStateChanged) window._fbOnAuthStateChanged(window._fbAuth, onUser);
    else setTimeout(arm, 150);
  })();
})();
