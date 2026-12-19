(function () {
  const API = "https://wjzzbljuibvominkoavp.supabase.co/functions/v1/payments";
  const REW = "https://wjzzbljuibvominkoavp.supabase.co/functions/v1/rewards";

  const J = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const S = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const ms = (t) => new Date(t).getTime();

  async function call(action, data, retried, url) {
    const u = window._fbAuth && window._fbAuth.currentUser;
    if (!u) throw new Error("Not signed in");
    const r = await fetch(url || API, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + (await u.getIdToken(!!retried)) },
      body: JSON.stringify(Object.assign({ action }, data || {}))
    });
    // expired/stale token: force-refresh it once and retry
    if (r.status === 401 && !retried) return call(action, data, true, url);
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || "Request failed"), { status: r.status });
    return j;
  }
  const rcall = (action, data) => call(action, data, false, REW);
  const quiet = (p) => p.catch((e) => console.warn("[cloud]", e.message));

  const toLic = (s) => ({ code: s.reference, plan: s.plan_label, days: s.days, amount: s.amount,
                          activatedAt: ms(s.activated_at), expiresAt: ms(s.expires_at) });

  // One-time upload of data saved by the old (localStorage-only) version.
  async function migrateLegacy(uid) {
    const flag = "ss_migrated_" + uid;
    if (localStorage.getItem(flag)) return;

    const exams = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith("s_exam_prog_" + uid + "_")) exams[k] = localStorage.getItem(k);
    }
    const legacy = {
      profile:   (J("users", {}))[uid] || null,
      license:   (J("s_licenses", {}))[uid] || null,
      payments:  J("s_payments_" + uid, []),
      downloads: J("s_downloads_" + uid, []),
      downloadCount: (J("downloadCounts", {}))[uid] || 0,
      logins:    (J("ss_login_logs", {}))[uid] || [],
      activity:  J("s_activity_" + uid, []),
      examAttempts: J("s_exam_attempts_" + uid, []),
      examProgress: exams
    };

    // nothing to import (brand-new user) -> just mark done
    const hasData = legacy.profile || legacy.license || legacy.payments.length || legacy.downloadCount;
    if (hasData) await call("import-legacy", legacy); // throws on failure -> flag NOT set, retried next load
    localStorage.setItem(flag, "1");
  }

  // Download everything for this user and refill the local cache.
  async function pull() {
    // the signed-in Firebase user is the source of truth (localStorage can be stale)
    const fu = window._fbAuth && window._fbAuth.currentUser;
    const uid = (fu && fu.uid) || localStorage.getItem("currentUser");
    if (!uid) return;

    // Upload old local data first. If it fails, keep the local cache untouched.
    try { await migrateLegacy(uid); }
    catch (e) { console.warn("[cloud] migration failed, keeping local data", e); return; }

    const d = await call("me"), p = d.profile || {};

    // free plan: start of the 7 days, today's opens and bonus opens, and the server clock
    if (d.now) localStorage.setItem("ss_skew", String(d.now - Date.now()));
    if (p.trial_started_at) S("ss_trial_" + uid, { start: ms(p.trial_started_at) });
    if (d.opens) {
      const cur = J("ss_dayopens_" + uid, null);
      const local = cur && cur.day === d.opens.day ? (cur.n || 0) : 0;
      S("ss_dayopens_" + uid, { day: d.opens.day, n: Math.max(local, d.opens.n || 0), bonus: d.opens.bonus || 0 });
      if (local > (d.opens.n || 0)) quiet(call("sync-opens", { count: local }));
    }

    const users = J("users", {});
    users[uid] = { name: p.name || "Student", email: p.email || "", phone: p.phone || "",
                   university: p.university || "", year: p.year || "", profilePic: p.avatar_url || "" };
    S("users", users);

    const subs = (d.subscriptions || []).map(toLic);
    const best = subs.slice().sort((a, b) => b.expiresAt - a.expiresAt)[0];
    const lics = J("s_licenses", {});
    if (best) lics[uid] = best; else delete lics[uid];
    S("s_licenses", lics);
    S("s_payments_" + uid, subs);

    const counts = J("downloadCounts", {});
    counts[uid] = Math.max(counts[uid] || 0, p.free_downloads || 0);
    S("downloadCounts", counts);
    if (typeof downloadCounts !== "undefined") downloadCounts[uid] = counts[uid];
    if ((counts[uid] || 0) > (p.free_downloads || 0)) quiet(call("sync-downloads", { count: counts[uid] }));

    const logs = J("ss_login_logs", {});
    logs[uid] = (d.logins || []).slice().reverse().map((l) => ({ device: l.device, browser: l.browser, ts: ms(l.created_at) }));
    S("ss_login_logs", logs);

    S("s_activity_" + uid, (d.activity || []).slice().reverse().map((a) => ({ icon: a.icon, title: a.title, detail: a.detail, ts: ms(a.created_at) })));
    S("s_downloads_" + uid, (d.downloads || []).map((x) => ({ link: x.link, name: x.name, cat: x.cat, img: x.img, ts: ms(x.last_opened_at), opens: x.opens })));
  }

  // Shrink the picked photo to a 256px JPEG before upload.
  function shrink(file, size) {
    return new Promise((resolve, reject) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const s = Math.min(img.width, img.height), c = document.createElement("canvas");
        c.width = c.height = size;
        c.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("Could not read image"));
      img.src = url;
    });
  }

  window.SS = {
    pull,
    saveProfile: (p) => call("save-profile", p),
    uploadAvatar: async (file) => (await call("upload-avatar", { dataUrl: await shrink(file, 256) })).url,
    logLogin: (device, browser) => quiet(call("log-login", { device, browser })),
    logActivity: (icon, title, detail) => quiet(call("log-activity", { icon, title, detail })),
    syncDownloads: (count) => quiet(call("sync-downloads", { count })),
    syncOpens: (count) => quiet(call("sync-opens", { count })),
    recordDownload: (d) => quiet(call("record-download", d)),
    verifyMpesa: (message) => call("verify-mpesa", { message }),
    redeemCode: (code) => call("redeem-code", { code }),
    // ---- rewards ----
    myReferral: () => rcall("my-referral"),
    claimReferral: (code, name, phone) => rcall("claim-referral", { code, name, phone }),
    rewards: () => rcall("my-rewards"),
    submitDocs: (docs) => quiet(rcall("submit-docs", { docs })),
    checkReferral: () => quiet(rcall("check-referral")),
    requestWithdrawal: (amount, phone) => rcall("request-withdrawal", { amount, phone }),
    cancelWithdrawal: (id) => rcall("cancel-withdrawal", { id }),
    adminCreateCode: (email, planKey, amount) => call("admin-create-code", { email, planKey, amount }),
    // Remove this user's cached data from the device on logout
    clearLocal: (uid) => {
      ["users", "s_licenses", "downloadCounts", "ss_login_logs"].forEach((k) => {
        const o = J(k, {}); delete o[uid]; S(k, o);
      });
      ["s_activity_", "s_payments_", "s_downloads_"].forEach((k) => localStorage.removeItem(k + uid));
    }
  };
})();