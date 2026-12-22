/* StudySprint: STK push box in the payment modal, with an animated progress popup */
(function () {
  var API = "https://wjzzbljuibvominkoavp.supabase.co/functions/v1/stk";
  var TESTERS = ["dgrGzXk0vGVPctowdq8oIMkcxvu1"];   // accounts that see the KSh 5 test button
  var anchor = document.getElementById("planCardsPayment");
  if (!anchor) return;

  var css = document.createElement("style");
  css.textContent =
    "#stkPop{position:fixed;inset:0;z-index:10050;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(15,23,42,.75);}" +
    "#stkPop .c{background:#fff;color:#1e293b;border-radius:18px;padding:26px 22px;width:100%;max-width:320px;text-align:center;animation:stkIn .25s ease-out;}" +
    "#stkPop .i{width:76px;height:76px;margin:0 auto 14px;border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;}" +
    "#stkPop.wait .i{border:7px solid #dcfce7;border-top-color:#16a34a;animation:stkSpin .9s linear infinite;}" +
    "#stkPop.ok .i{background:#16a34a;color:#fff;animation:stkPopIn .5s ease-out;}" +
    "#stkPop.bad .i{background:#dc2626;color:#fff;animation:stkPopIn .5s ease-out;}" +
    "#stkPop h3{margin:0 0 6px;font-size:19px;}#stkPop p{margin:0;font-size:14px;color:#475569;line-height:1.5;}" +
    "#stkPop button{margin-top:16px;width:100%;padding:12px;border:0;border-radius:8px;background:#1d4ed8;color:#fff;font-weight:700;font-size:15px;cursor:pointer;}" +
    "@keyframes stkSpin{to{transform:rotate(360deg);}}" +
    "@keyframes stkIn{from{opacity:0;transform:translateY(16px);}}" +
    "@keyframes stkPopIn{0%{transform:scale(0);}70%{transform:scale(1.15);}100%{transform:scale(1);}}" +
    "@media (prefers-reduced-motion:reduce){#stkPop .c,#stkPop.ok .i,#stkPop.bad .i{animation:none;}#stkPop.wait .i{animation-duration:2.5s;}}";
  document.head.appendChild(css);

  var pop = document.createElement("div");
  pop.id = "stkPop";
  pop.innerHTML = '<div class="c" role="dialog" aria-modal="true" aria-live="polite"><div class="i"></div><h3></h3><p></p><button type="button"></button></div>';
  document.body.appendChild(pop);
  var icon = pop.querySelector(".i"), title = pop.querySelector("h3"), text = pop.querySelector("p"), close = pop.querySelector("button");
  close.addEventListener("click", function () { pop.style.display = "none"; });

  // state: "wait", "ok" or "bad"
  function show(state, heading, body, button) {
    pop.className = state;
    pop.style.display = "flex";
    icon.textContent = state === "ok" ? "✓" : state === "bad" ? "✕" : "";
    title.textContent = heading;
    text.textContent = body;
    close.textContent = button || "";
    close.style.display = button ? "block" : "none";
  }

  var box = document.createElement("div");
  box.style.cssText = "border:2px solid #16a34a;border-radius:12px;padding:14px;margin-bottom:16px;";
  box.innerHTML =
    '<label for="stkPhone" style="display:block;font-weight:700;font-size:14px;margin-bottom:6px;">M-Pesa phone number</label>' +
    '<input id="stkPhone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="0712345678" style="width:100%;box-sizing:border-box;padding:11px;border:2px solid #ddd;border-radius:8px;font-size:16px;">' +
    '<button id="stkBtn" type="button" style="width:100%;margin-top:10px;padding:13px;border:none;border-radius:8px;background:#15803d;color:#fff;font-weight:700;font-size:15px;cursor:pointer;">Send M-Pesa prompt</button>' +
    '<button id="stkTest" type="button" style="display:none;width:100%;margin-top:8px;padding:11px;border:2px dashed #15803d;border-radius:8px;background:#fff;color:#15803d;font-weight:700;cursor:pointer;">Test: pay KSh 5 for 1 day</button>';
  anchor.parentNode.insertBefore(box, anchor.nextSibling);
  var btn = box.querySelector("#stkBtn"), test = box.querySelector("#stkTest");

  // Testers see the test button. Opening the site with ?stktest=1 also shows it and opens this screen.
  // The server still decides who may pay.
  var testLink = /[?&#]stktest/.test(location.href), opened = false;
  setInterval(function () {
    var u = window._fbAuth && window._fbAuth.currentUser;
    var tester = u && (testLink || TESTERS.indexOf(u.uid) > -1 || u.email === "studysprintke@gmail.com");
    test.style.display = tester ? "block" : "none";
    if (u && testLink && !opened) { opened = true; openPaymentModal(); }
  }, 1000);

  async function call(data) {
    var u = window._fbAuth && window._fbAuth.currentUser;
    if (!u) throw new Error("Please log in first.");
    var r = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + (await u.getIdToken()) },
      body: JSON.stringify(data)
    });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) throw new Error(j.error || j.message || j.msg || ("Request failed, code " + r.status));
    return j;
  }

  async function waitFor(checkoutId) {
    var end = Date.now() + 90000;
    while (Date.now() < end) {
      await new Promise(function (res) { setTimeout(res, 3000); });
      var s;
      try { s = await call({ action: "status", checkoutId: checkoutId }); }
      catch (e) { continue; }               // weak network: keep checking
      if (s.status === "paid") return s.subscription;
      if (s.status === "failed") throw new Error(s.message || "Payment was not completed.");
    }
    throw new Error("No confirmation yet. If money left your M-Pesa, do not pay again. Contact support with the SMS.");
  }

  async function pay(planKey) {
    btn.disabled = test.disabled = true;
    try {
      show("wait", "Sending prompt", "Please wait…");
      var r = await call({ action: "push", phone: box.querySelector("#stkPhone").value, planKey: planKey });
      show("wait", "Check your phone", "Enter your M-Pesa PIN. We are waiting for confirmation.");
      var sub = await waitFor(r.checkoutId);
      try { await SS.pull(); } catch (e) {}
      try { closePaymentModal(); closeUnlockModal(); updateLogoutState(); } catch (e) {}
      try { notifyPlanActivated(sub.plan_label, sub.amount); SS.checkReferral(); } catch (e) {}
      show("ok", "Payment successful", sub.plan_label + " is active until " +
        new Date(sub.expires_at).toLocaleString("en-KE", { dateStyle: "medium", timeStyle: "short" }) + ".", "Continue");
    } catch (e) {
      var id = planKey === "TEST" && window._fbAuth && window._fbAuth.currentUser;
      show("bad", "Payment not confirmed", e.message + (id ? " (Your user ID: " + id.uid + ")" : ""), "Close");
    } finally { btn.disabled = test.disabled = false; }
  }

  btn.addEventListener("click", function () {
    var card = document.querySelector("#planCardsPayment .ss-plan.sel");
    pay(card && card.getAttribute("data-plan"));
  });
  test.addEventListener("click", function () { pay("TEST"); });
})();
