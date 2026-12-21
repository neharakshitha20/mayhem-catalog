/* MayHem bubbles: a few soap bubbles float up the page. Tap one to pop it.
   Light on purpose: one small canvas, few bubbles, pauses when the tab is hidden. */
(() => {
  const cv = document.getElementById("bubbles");
  if (!cv || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = cv.getContext("2d");
  let W = 0, H = 0;
  const size = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size(); addEventListener("resize", size);

  const small = innerWidth < 720;
  const N = small ? 7 : 12;
  const make = y => ({
    x: Math.random() * W, y: y ?? H + 30 + Math.random() * 200,
    r: (small ? 9 : 11) + Math.random() * (small ? 16 : 22),
    vy: .1 + Math.random() * .16, ph: Math.random() * 6.28, sw: .3 + Math.random() * .5, hue: Math.random() * 360
  });
  const bubbles = Array.from({ length: N }, () => make(Math.random() * H));
  const bits = [];

  function drawBubble(b) {
    const { x, y, r } = b;
    const g = ctx.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r);
    // tuned for the light butter background: a faint teal/plum body, iridescent rim, white glint
    g.addColorStop(0, "rgba(255,255,255,.35)"); g.addColorStop(.75, "rgba(0,56,76,.03)"); g.addColorStop(1, "rgba(93,25,81,.12)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
    const rim = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    rim.addColorStop(0, `hsla(${b.hue},60%,45%,.45)`); rim.addColorStop(1, `hsla(${(b.hue + 150) % 360},60%,40%,.45)`);
    ctx.strokeStyle = rim; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = Math.max(1.4, r * .1); ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(x, y, r * .68, 3.7, 4.5); ctx.stroke();
  }

  function pop(b) {
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * 6.283, s = 1.6 + Math.random() * 2;
      bits.push({ x: b.x, y: b.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, r: 1.2 + Math.random() * 1.6 });
    }
    bits.push({ ring: true, x: b.x, y: b.y, r: b.r, life: 1 });
    if (navigator.vibrate) navigator.vibrate(8);
  }

  /* tap / click a bubble to pop it — the tap still reaches the page underneath */
  addEventListener("pointerdown", e => {
    const slop = e.pointerType === "touch" ? 14 : 6;
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      if ((e.clientX - b.x) ** 2 + (e.clientY - b.y) ** 2 < (b.r + slop) ** 2) { pop(b); bubbles[i] = make(); return; }
    }
  }, { passive: true });

  let lastY = scrollY, t = 0, running = !document.hidden;
  document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(tick); });
  function tick() {
    if (!running) return;
    t++;
    const dy = Math.max(-40, Math.min(40, scrollY - lastY)); lastY = scrollY;
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      b.y -= b.vy + dy * .15;                         // drift with scrolling, so bubbles float between sections
      b.x += Math.sin(t * .008 * b.sw + b.ph) * .25;
      if (b.y < -50) bubbles[i] = make();
      else if (b.y > H + 260) b.y = -40;
      drawBubble(bubbles[i]);
    }
    for (let i = bits.length - 1; i >= 0; i--) {
      const p = bits[i]; p.life -= .05;
      if (p.life <= 0) { bits.splice(i, 1); continue; }
      ctx.globalAlpha = p.life;
      if (p.ring) {
        ctx.strokeStyle = "rgba(0,56,76,.5)"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + (1 - p.life) * .7), 0, 6.283); ctx.stroke();
      } else {
        p.x += p.vx; p.y += p.vy; p.vy += .1;
        ctx.fillStyle = "rgba(93,25,81,.55)"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
