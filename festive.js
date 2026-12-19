/* StudySprint festive season: Merry Christmas & Happy New Year 2027
   - falling snow, twinkling lights along the top, a glowing greeting card on the home page
   - confetti when the card is tapped, a small button to switch the snow off
   - shows automatically until FESTIVE_END, then removes itself (no edit needed)
   - respects "reduce motion" and pauses when the tab is hidden */
(function () {
  var FESTIVE_START = new Date(2026, 11, 1);    // 1 Dec 2026
  var FESTIVE_END   = new Date(2027, 0, 15);    // 15 Jan 2027
  var now = new Date();
  if (now < FESTIVE_START || now > FESTIVE_END) return;

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var KEY = "ss_festive_snow_off";
  var snowOff = false;
  try { snowOff = localStorage.getItem(KEY) === "1"; } catch (e) {}

  /* ---------- styles ---------- */
  var css = document.createElement("style");
  css.textContent =
    "#fsSnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9000;}" +
    "#fsLights{position:fixed;top:0;left:0;right:0;height:14px;pointer-events:none;z-index:9001;display:flex;justify-content:space-around;overflow:hidden;" +
      "padding-top:env(safe-area-inset-top,0px);}" +
    "#fsLights::before{content:'';position:absolute;left:0;right:0;top:calc(2px + env(safe-area-inset-top,0px));height:1px;background:#14532d;opacity:.55;}" +
    "#fsLights i{position:relative;margin-top:calc(2px + env(safe-area-inset-top,0px));width:7px;height:10px;border-radius:50% 50% 55% 55%;background:var(--c);box-shadow:0 0 8px 2px var(--c);animation:fsTwinkle 1.6s ease-in-out infinite;animation-delay:var(--d);}" +
    "@keyframes fsTwinkle{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.3;transform:scale(.8);}}" +
    "#fsCard{position:relative;margin:12px 14px 0;padding:16px 14px 14px;border-radius:20px;text-align:center;color:#fff;cursor:pointer;overflow:hidden;" +
      "background:linear-gradient(135deg,#991b1b,#b91c1c 45%,#166534);box-shadow:0 10px 26px rgba(153,27,27,.32);-webkit-tap-highlight-color:transparent;}" +
    "#fsCard::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 15% 20%,rgba(255,255,255,.22) 0 2px,transparent 3px),radial-gradient(circle at 80% 30%,rgba(255,255,255,.2) 0 2px,transparent 3px),radial-gradient(circle at 55% 80%,rgba(255,255,255,.18) 0 2px,transparent 3px);background-size:90px 90px;animation:fsDrift 14s linear infinite;}" +
    "@keyframes fsDrift{to{background-position:90px 180px;}}" +
    "#fsCard .fs-row{position:relative;font-size:26px;letter-spacing:6px;animation:fsBob 2.6s ease-in-out infinite;}" +
    "@keyframes fsBob{0%,100%{transform:translateY(0);}50%{transform:translateY(-4px);}}" +
    "#fsCard h2{position:relative;margin:4px 0 2px;font-size:22px;line-height:1.2;font-weight:900;text-shadow:0 0 14px rgba(255,236,150,.85),0 2px 3px rgba(0,0,0,.3);animation:fsGlow 2.4s ease-in-out infinite;}" +
    "@keyframes fsGlow{0%,100%{text-shadow:0 0 8px rgba(255,236,150,.5),0 2px 3px rgba(0,0,0,.3);}50%{text-shadow:0 0 20px rgba(255,236,150,1),0 2px 3px rgba(0,0,0,.3);}}" +
    "#fsCard p{position:relative;margin:0;font-size:14px;font-weight:700;color:#fef3c7;}" +
    "#fsCard .fs-year{display:inline-block;margin-top:6px;padding:3px 14px;border-radius:20px;background:rgba(255,255,255,.18);font-size:15px;font-weight:900;letter-spacing:1px;color:#fde68a;}" +
    "#fsToggle{position:fixed;left:10px;bottom:calc(var(--nav-h,64px) + 12px + env(safe-area-inset-bottom,0px));z-index:9002;width:38px;height:38px;border:none;border-radius:50%;background:#fff;box-shadow:0 3px 12px rgba(15,23,42,.25);font-size:18px;cursor:pointer;opacity:.9;}" +
    "#fsToggle.off{filter:grayscale(1);opacity:.6;}" +
    "#fsConfetti{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9003;}" +
    "@media (prefers-reduced-motion:reduce){#fsLights i,#fsCard::before,#fsCard .fs-row,#fsCard h2{animation:none !important;}}";
  document.head.appendChild(css);

  /* ---------- twinkling lights ---------- */
  var lights = document.createElement("div");
  lights.id = "fsLights";
  var colors = ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#f472b6"];
  var n = Math.max(12, Math.min(34, Math.round(window.innerWidth / 32)));
  for (var i = 0; i < n; i++) {
    var b = document.createElement("i");
    b.style.setProperty("--c", colors[i % colors.length]);
    b.style.setProperty("--d", ((i % 5) * 0.32).toFixed(2) + "s");
    lights.appendChild(b);
  }
  document.body.appendChild(lights);

  /* ---------- greeting card on the home page ---------- */
  function addCard() {
    var home = document.getElementById("homeView");
    if (!home || document.getElementById("fsCard")) return;
    var card = document.createElement("div");
    card.id = "fsCard";
    card.setAttribute("role", "note");
    card.innerHTML =
      '<div class="fs-row">🎄 ⭐ 🎅 ⭐ 🎄</div>' +
      '<h2>Merry Christmas!</h2>' +
      '<p>Wishing you a Happy New Year</p>' +
      '<span class="fs-year">🎆 2027 🎆</span>' +
      '<p style="margin-top:6px;font-size:12px;font-weight:600;opacity:.9;">From all of us at StudySprint. Tap for a surprise 🎁</p>';
    card.addEventListener("click", function () { if (!reduce) confetti(); });
    home.insertBefore(card, home.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addCard); else addCard();
  // the home page can be rebuilt; make sure the card stays
  setInterval(addCard, 3000);

  if (reduce) return;   // no moving snow or confetti for people who asked for less motion

  /* ---------- snow ---------- */
  var cv = document.createElement("canvas");
  cv.id = "fsSnow";
  var ctx = cv.getContext("2d");
  var W = 0, H = 0, flakes = [], raf = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function makeFlake(top) {
    return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r: 1 + Math.random() * 3.2,
             v: 0.5 + Math.random() * 1.3, s: Math.random() * Math.PI * 2, w: 0.4 + Math.random() * 0.9 };
  }
  function init() {
    size();
    var count = Math.round(Math.min(90, Math.max(35, W / 9)));
    flakes = []; for (var i = 0; i < count; i++) flakes.push(makeFlake(false));
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,.92)";
    ctx.shadowColor = "rgba(100,150,220,.55)"; ctx.shadowBlur = 3;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v; f.s += 0.015; f.x += Math.sin(f.s) * f.w;
      if (f.y > H + 6) flakes[i] = makeFlake(true);
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf && !snowOff) raf = requestAnimationFrame(frame); }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  document.body.appendChild(cv);
  init();
  window.addEventListener("resize", init);
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  if (snowOff) cv.style.display = "none"; else start();

  /* ---------- on/off button ---------- */
  var tg = document.createElement("button");
  tg.id = "fsToggle"; tg.type = "button"; tg.textContent = "❄️";
  tg.setAttribute("aria-label", "Turn the festive snow on or off");
  function paintToggle() { tg.classList.toggle("off", snowOff); }
  tg.addEventListener("click", function () {
    snowOff = !snowOff;
    try { localStorage.setItem(KEY, snowOff ? "1" : "0"); } catch (e) {}
    cv.style.display = snowOff ? "none" : "block";
    snowOff ? stop() : start();
    paintToggle();
  });
  paintToggle();
  document.body.appendChild(tg);

  /* ---------- confetti / mini fireworks ---------- */
  function confetti() {
    var c = document.createElement("canvas");
    c.id = "fsConfetti"; c.width = W * dpr; c.height = H * dpr;
    var g = c.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    document.body.appendChild(c);
    var cols = ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#f472b6", "#ffffff"], bits = [];
    for (var b = 0; b < 3; b++) {
      var cx = W * (0.2 + 0.3 * b), cy = H * (0.25 + 0.1 * (b % 2));
      for (var i = 0; i < 46; i++) {
        var a = Math.random() * 6.2832, sp = 2 + Math.random() * 5;
        bits.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, c: cols[i % cols.length], life: 70 + Math.random() * 40, s: 2 + Math.random() * 3 });
      }
    }
    var t = 0;
    (function step() {
      g.clearRect(0, 0, W, H); t++;
      var alive = false;
      bits.forEach(function (p) {
        if (t > p.life) return; alive = true;
        p.x += p.vx; p.y += p.vy; p.vy += 0.09; p.vx *= 0.985;
        g.globalAlpha = Math.max(0, 1 - t / p.life);
        g.fillStyle = p.c; g.fillRect(p.x, p.y, p.s, p.s);
      });
      if (alive) requestAnimationFrame(step); else c.remove();
    })();
  }
})();
