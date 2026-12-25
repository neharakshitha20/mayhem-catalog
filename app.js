(() => {
  const S = window.SHOP, P = window.PRODUCTS;
  const $ = (s, el = document) => el.querySelector(s);
  const rupee = n => "₹" + Number(n).toLocaleString("en-IN");
  const priceText = p => (p.price > 0 ? rupee(p.price) : "₹ —");
  const byId = Object.fromEntries(P.map(p => [p.id, p]));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wa = text => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const STATUS = { "few-left": "Only a few left", "sold-out": "Sold out", "coming-soon": "Coming soon" };
  // an offer with an end date closes by itself at midnight, India time
  P.forEach(p => { if (p.until && Date.now() > new Date(p.until + "T23:59:59+05:30")) p.status = "sold-out"; });
  const endsOn = p => new Date(p.until + "T12:00:00+05:30").toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });
  const untilNote = p => (p.untilText ? `<p class="until"><em>${esc(p.untilText)}</em>${p.until ? `<span>Ends ${endsOn(p)}</span>` : ""}</p>` : "");
  const canBuy = p => p.status === "available" || p.status === "few-left";

  /* ---------- bag state ---------- */
  let bag = {};
  try { bag = JSON.parse(localStorage.getItem("mayhem-bag") || "{}"); } catch { bag = {}; }
  for (const id in bag) if (!byId[id] || !canBuy(byId[id])) delete bag[id];
  const save = () => { localStorage.setItem("mayhem-bag", JSON.stringify(bag)); renderBag(); };
  const count = () => Object.values(bag).reduce((a, b) => a + b, 0);
  const subtotal = () => Object.entries(bag).reduce((a, [id, q]) => a + byId[id].price * q, 0);
  const shippingFor = sub => (S.shipping.freeAbove > 0 && sub >= S.shipping.freeAbove ? 0 : S.shipping.fee);

  /* ---------- product cards ---------- */
  /* Card media: a looping video if the product has one, otherwise its photos
     play as a slow animated slideshow (gentle zoom + cross-fade). */
  const media = p => {
    if (p.video) return `<video class="vid" src="${p.video}" ${p.images[0] ? `poster="${p.images[0]}"` : ""} muted loop playsinline preload="metadata" aria-label="${esc(p.name)} soap video"></video>`;
    if (!p.images.length) return `<div class="ph"><div><img src="images/logo.png" alt="">Photos coming soon</div></div>`;
    return `<div class="slides">${p.images.map((src, i) => `<img class="${i ? "" : "on"}" src="${src}" alt="${i ? "" : esc(p.name) + " soap"}" ${i ? 'loading="lazy"' : ""}>`).join("")}</div>`;
  };

  function card(p, idx) {
    const st = STATUS[p.status];
    return `<article class="card${p.images.length || !p.strip ? "" : " no-photo"}" data-id="${p.id}">
      ${p.strip && !p.images.length ? "" : `<button class="card-media" data-open="${p.id}" aria-label="View ${esc(p.name)} details">
        ${media(p)}
        ${st ? `<span class="badge ${p.status === "sold-out" ? "out" : ""}">${st}</span>` : ""}
        ${p.images.length > 1 && !p.video ? `<span class="count-dots">${p.images.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</span>` : ""}
      </button>`}
      <div class="card-body">
        <p class="label">${p.label ? esc(p.label) + " · " : ""}${p.strip ? "" : String(idx + 1).padStart(2, "0") + " — "}${esc(p.weight)}${p.strip ? "" : " · Cold process"}</p>
        <h3>${esc(p.name)}</h3>
        <p class="short">${esc(p.short)}</p>
        ${(p.benefits || []).length ? `<ul class="benefits">${p.benefits.slice(0, 3).map(b => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
        ${p.keys.length ? `<p class="keys">${p.keys.map(esc).join(" · ")}</p>` : ""}
        ${untilNote(p)}
        <div class="card-row"><span class="price">${priceText(p)}</span><button class="text-link" data-open="${p.id}">Ingredients &amp; details</button></div>
        ${canBuy(p) ? `<div class="buy">
            <div class="qty" aria-label="Quantity"><button data-step="-1" aria-label="Fewer">−</button><output>1</output><button data-step="1" aria-label="More">+</button></div>
            <button class="btn btn-solid" data-add="${p.id}">Add to bag</button>
          </div>`
        : `<div class="buy"><a class="btn btn-line" href="${wa(`Hi MayHem! Please let me know when ${p.name} is available.`)}" target="_blank" rel="noopener">Notify me on WhatsApp</a></div>`}
      </div>
    </article>`;
  }
  $("#grid").innerHTML = P.filter(p => !p.strip).map((p, i) => card(p, i)).join("");

  const onCardClick = e => {
    const t = e.target.closest("button, a"); if (!t) return;
    const cardEl = t.closest(".card");
    if (t.dataset.step) {
      const out = $("output", cardEl); out.value = Math.max(1, Math.min(20, +out.value + +t.dataset.step));
    } else if (t.dataset.add) {
      const q = +$("output", cardEl).value;
      bag[t.dataset.add] = (bag[t.dataset.add] || 0) + q; save();
      $("output", cardEl).value = 1;
      toast(`Added ${q} × ${byId[t.dataset.add].name}`); tulipShower();
      $("#bagBtn").classList.remove("bump"); void $("#bagBtn").offsetWidth; $("#bagBtn").classList.add("bump");
    } else if (t.dataset.open) openDetail(byId[t.dataset.open]);
  };
  $("#grid").addEventListener("click", onCardClick);
  $("#packCard").addEventListener("click", onCardClick);

  /* ---------- tulip shower: dark plum tulips fall when a soap is added ---------- */
  const TULIP = `<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 3c-1.6 1.4-2.6 3.2-3 5C7.6 6 5.6 4.6 3.5 4.2 3 10 5.6 15 12 15s9-5 8.5-10.8c-2.1.4-4.1 1.8-5.5 3.8-.4-1.8-1.4-3.6-3-5Z" fill="currentColor"/><path d="M12 15v17M12 27c-3.5-.6-6-3-6.8-6.6 3.6.3 6 2.6 6.8 6.6Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;
  /* Each tulip gets its own Web Animation, created fresh on every tap, so the
     shower plays every time (no shared CSS keyframes for browsers to cache). */
  function tulipShower() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = innerWidth < 640 ? 16 : 26, H = innerHeight, box = document.createElement("div");
    box.className = "tulips";
    // keep the shower visible above the product-details popup when it is open
    (dlg.open ? dlg : document.body).appendChild(box);
    let longest = 0;
    for (let i = 0; i < n; i++) {
      const t = document.createElement("i");
      const size = 18 + Math.random() * 18, dur = 2400 + Math.random() * 1600, delay = Math.random() * 600;
      const sway = Math.random() * 80 - 40, spin = Math.random() * 120 - 60;
      t.style.left = Math.random() * 100 + "%";
      t.style.width = size + "px";
      t.style.opacity = (.55 + Math.random() * .45).toFixed(2);
      t.innerHTML = TULIP; box.appendChild(t);
      t.animate([
        { transform: "translate(0px, 0px) rotate(0deg)" },
        { transform: `translate(${sway}px, ${H * .55}px) rotate(${-spin / 2}deg)` },
        { transform: `translate(${-sway * .4}px, ${H * 1.15 + 60}px) rotate(${spin}deg)` },
      ], { duration: dur, delay, easing: "linear", fill: "both" });
      longest = Math.max(longest, dur + delay);
    }
    setTimeout(() => box.remove(), longest + 200);
  }

  /* ---------- detail modal ---------- */
  const dlg = $("#detail");
  function openDetail(p) {
    dlg.innerHTML = `<button class="icon-btn m-close" aria-label="Close">✕</button>
      <div class="m-grid${p.strip && !p.images.length ? " m-solo" : ""}">
        ${p.strip && !p.images.length ? "" : `<div class="m-gallery">
          ${p.images.length ? `<img class="m-main" src="${p.images[0]}" alt="${esc(p.name)} soap">
            ${p.images.length > 1 ? `<div class="m-thumbs">${p.images.map((src, i) => `<button class="${i ? "" : "on"}" data-src="${src}" aria-label="Photo ${i + 1}"><img src="${src}" alt=""></button>`).join("")}</div>` : ""}`
          : `<div style="position:relative;aspect-ratio:4/5">${media(p)}</div>`}
        </div>`}
        <div class="m-info">
          <h2>${esc(p.name)}</h2>
          <p class="m-meta"><b>${priceText(p)}</b> · ${esc(p.weight)}${STATUS[p.status] ? ` · <span style="color:var(--plum)">${STATUS[p.status]}</span>` : ""}</p>
          <p>${esc(p.short)}</p>
          ${untilNote(p)}
          ${p.keys.length ? `<h4>Key ingredients</h4><p>${p.keys.map(esc).join(" · ")}</p>` : ""}
          ${(p.benefits || []).length ? `<h4>${p.includes ? "Why the pack" : "For your skin"}</h4><ul class="benefits">${p.benefits.map(b => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
          ${p.goodFor ? `<h4>Good for</h4><p>${esc(p.goodFor)}</p>` : ""}
          <h4>Full ingredients</h4>${p.includes ? p.includes.map(id => `<p><b>${esc(byId[id].name)}, ${esc(byId[id].weight)}:</b> ${esc(byId[id].ingredients)}</p>`).join("") : `<p>${esc(p.ingredients)}</p>`}
          <h4>Care</h4><p>${esc(p.care)}</p>
          <p style="color:var(--muted);font-size:13px">Handmade, so colour and pattern vary slightly from bar to bar. Patch test before first use.</p>
          ${canBuy(p) ? `<button class="btn btn-solid" data-madd="${p.id}">Add to bag · ${priceText(p)}</button>` : ""}
        </div>
      </div>`;
    dlg.showModal();
  }
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.closest(".m-close")) return dlg.close();
    const th = e.target.closest("[data-src]");
    if (th) { $(".m-main", dlg).src = th.dataset.src; dlg.querySelectorAll(".m-thumbs button").forEach(b => b.classList.toggle("on", b === th)); }
    const add = e.target.closest("[data-madd]");
    if (add) { bag[add.dataset.madd] = (bag[add.dataset.madd] || 0) + 1; save(); dlg.close(); toast(`Added 1 × ${byId[add.dataset.madd].name}`); tulipShower(); }
  });

  /* ---------- bag drawer ---------- */
  const drawer = $("#drawer"), scrim = $("#scrim");
  const openBag = () => { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); scrim.hidden = false; document.body.style.overflow = "hidden"; };
  const closeBag = () => { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); scrim.hidden = true; document.body.style.overflow = ""; };
  $("#bagBtn").onclick = openBag; $("#bagBar").onclick = openBag; $("#closeBag").onclick = closeBag; scrim.onclick = closeBag;
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeBag(); });

  const form = { name: "", phone: "", address: "" };
  function renderBag() {
    $("#bagCount").textContent = count();
    const bar = $("#bagBar"), n = count(), allPriced = Object.keys(bag).every(id => byId[id].price > 0);
    bar.hidden = n === 0;
    bar.innerHTML = `<span>${n} item${n === 1 ? "" : "s"} in bag${allPriced && n ? ` · ${rupee(subtotal())}` : ""}</span><b>View bag</b>`;
    const ids = Object.keys(bag);
    if (!ids.length) {
      $("#bagBody").innerHTML = `<p class="empty">Your bag is empty.<br><a href="#shop" id="toShop">Browse the soaps</a></p>`;
      $("#bagFoot").innerHTML = "";
      const ts = $("#toShop"); if (ts) ts.onclick = closeBag;
      return;
    }
    $("#bagBody").innerHTML = ids.map(id => {
      const p = byId[id];
      return `<div class="line" data-id="${id}">
        ${p.images[0] ? `<img src="${p.images[0]}" alt="">` : `<img class="thumb-logo" src="images/logo.png" alt="">`}
        <div><h4>${esc(p.name)}</h4><small>${esc(p.weight)} · ${priceText(p)} each</small><br><button class="remove" data-rm="${id}">Remove</button></div>
        <div class="qty"><button data-q="-1" aria-label="Fewer">−</button><output>${bag[id]}</output><button data-q="1" aria-label="More">+</button></div>
      </div>`;
    }).join("");
    const sub = subtotal(), ship = shippingFor(sub), priced = ids.every(id => byId[id].price > 0);
    $("#bagFoot").innerHTML = `
      <div class="sum"><span>Subtotal</span><span>${priced ? rupee(sub) : "—"}</span></div>
      <div class="sum"><span>Delivery</span><span>${ship > 0 ? rupee(ship) : (S.shipping.fee > 0 ? "Free" : "Confirmed on WhatsApp")}</span></div>
      ${S.shipping.freeAbove > 0 && sub < S.shipping.freeAbove ? `<p class="fine">Add ${rupee(S.shipping.freeAbove - sub)} more for free delivery</p>` : ""}
      <div class="sum total"><span>Total</span><span>${priced ? rupee(sub + ship) : "—"}</span></div>
      <div class="fields">
        <label class="full">Your name<input id="fName" autocomplete="name" value="${esc(form.name)}"></label>
        <label class="full">Phone number<input id="fPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number" value="${esc(form.phone)}"></label>
        <label class="full">Delivery address<textarea id="fAddress" rows="4" autocomplete="street-address" placeholder="House / flat, street, area, city, pincode">${esc(form.address)}</textarea></label>
      </div>
      <button class="btn btn-wa" id="sendOrder">Send order on WhatsApp</button>
      <p class="fine">Your order opens in WhatsApp, ready to send. Pay by UPI once it's confirmed.</p>`;
    ["Name", "Phone", "Address"].forEach(k => { $("#f" + k).oninput = e => (form[k.toLowerCase()] = e.target.value); });
    $("#sendOrder").onclick = sendOrder;
  }
  $("#bagBody").addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    const id = t.closest(".line").dataset.id;
    if (t.dataset.rm) delete bag[id];
    else if (t.dataset.q) { bag[id] = Math.min(20, bag[id] + +t.dataset.q); if (bag[id] < 1) delete bag[id]; }
    save();
  });

  function sendOrder() {
    const ids = Object.keys(bag);
    const sub = subtotal(), ship = shippingFor(sub), priced = ids.every(id => byId[id].price > 0);
    const lines = ids.map(id => { const p = byId[id]; return `• ${p.name} (${p.weight}) × ${bag[id]}${p.price > 0 ? ` — ${rupee(p.price * bag[id])}` : ""}`; });
    const msg = [
      `Hi ${S.brand}! I'd like to order:`, "", ...lines, "",
      priced ? `Subtotal: ${rupee(sub)}` : null,
      priced && S.shipping.fee > 0 ? `Delivery: ${ship ? rupee(ship) : "Free"}` : null,
      priced ? `Total: ${rupee(sub + ship)}` : null,
      "",
      `Name: ${form.name || "-"}`,
      `Phone: ${form.phone.trim() || "-"}`,
      `Address: ${form.address.trim() || "-"}`,
    ].filter(l => l !== null).join("\n").replace(/\n{3,}/g, "\n\n");
    window.open(wa(msg), "_blank", "noopener");
  }

  /* ---------- pack offer: its own section, and text running across the page ---------- */
  const pack = P.find(p => p.strip && canBuy(p)), strip = $("#strip");
  const loofah = S.offer && S.offer.active;
  if (pack) {
    if (loofah) pack.benefits = [`${S.offer.title}, ${S.offer.text}`, ...pack.benefits];
    // one full sentence, so the free delivery is clearly part of the pack
    const gifts = [shippingFor(pack.price) ? "" : "free delivery",
      loofah ? "a " + S.offer.title.charAt(0).toLowerCase() + S.offer.title.slice(1) : ""].filter(Boolean).join(" and ");
    const line = `${pack.until ? "Until New Year, take" : "Take"} home all three soaps for <b>${rupee(pack.price)}</b>${gifts ? `, with ${esc(gifts)}` : ""}`;
    const run = `<span class="run"><span>${line}</span>${TULIP}</span>`;
    strip.innerHTML = `<span class="track" aria-hidden="true">${run.repeat(16)}</span>`;
    strip.setAttribute("aria-label", `${line.replace(/<[^>]+>/g, "")}. See the pack`);
    strip.hidden = false;
    $("#packCard").innerHTML = card(pack);
    $("#pack").hidden = false;
    strip.onclick = () => $("#pack").scrollIntoView();
    // same gentle speed on every screen: about 45 pixels a second
    const pace = () => strip.style.setProperty("--run", Math.round($(".track", strip).scrollWidth / 2 / 45) + "s");
    pace(); if (document.fonts) document.fonts.ready.then(pace);
  }

  /* ---------- launch offer (switch it on or off in products.js) ---------- */
  if (S.offer && S.offer.active) {
    $("#offer").innerHTML = `<b>${esc(S.offer.title)}</b> ${esc(S.offer.text)}`;
    $("#offer").hidden = false;
  } else {
    $(".hero").classList.remove("has-offer");
    $("#heroImg").src = "images/hero.webp";
    $("#heroImg").alt = "Three Chocolate Coffee soap bars with coffee beans";
  }

  /* ---------- pay card, shipping note, footer ---------- */
  // Until a real UPI ID is set in products.js, the ID is shared on WhatsApp instead.
  const hasUpi = S.upiId && !/yourname|^\s*$/i.test(S.upiId);
  $("#payCard").innerHTML = `
    ${hasUpi && S.upiQr ? `<img src="${S.upiQr}" alt="UPI QR code for ${esc(S.upiName)}">` : ""}
    <div>
      <h3>Pay by UPI</h3>
      <p>Pay only after your order is confirmed on WhatsApp, then share the screenshot in the same chat.</p>
      ${hasUpi ? `<div class="upi-row"><span class="upi-id">${esc(S.upiId)}</span><button class="copy" id="copyUpi">Copy UPI ID</button></div>` : `<p>UPI details are sent in the chat once your order is confirmed.</p>`}
    </div>`;
  if (hasUpi) $("#copyUpi").onclick = () => navigator.clipboard.writeText(S.upiId).then(() => toast("UPI ID copied"));
  $("#shipNote").textContent = S.shipping.note;
  $("#igLink").href = `https://instagram.com/${S.instagram}`;
  $("#waLink").href = `https://wa.me/${S.whatsapp}`;

  /* ---------- FAQ ---------- */
  const faq = [
    ["How do I place an order?", "Add the bars you want to your bag and tap “Send order on WhatsApp”. Your order is already written, so you only need to send it. I'll confirm availability and the total in the chat."],
    ["How do I pay?", `By UPI, after your order is confirmed.${hasUpi ? ` The UPI ID is ${S.upiId}.` : " I'll share the UPI details in the chat."} Please send the payment screenshot in the same chat.`],
    ["Delivery", S.shipping.note],
    ["Why does my bar look slightly different from the photo?", "Each bar is made and cut by hand, so swirls, colours and edges vary a little."],
    ["Is it safe for sensitive skin?", "Every ingredient is listed on each product. If you have sensitive skin or allergies, check the full list and do a small patch test before first use."],
    ["Gifting or bulk orders?", "Yes. Message me on WhatsApp with the quantity and the date you need them."],
  ];
  $("#faqList").innerHTML = faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

  /* ---------- toast ---------- */
  let tt;
  function toast(m) { const el = $("#toast"); el.textContent = m; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 1800); }

  /* ---------- animation: slideshows + videos, only while on screen ---------- */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const visible = new Set();
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    const el = en.target;
    if (en.isIntersecting) { visible.add(el); if (el.tagName === "VIDEO" && !calm) el.play().catch(() => {}); }
    else { visible.delete(el); if (el.tagName === "VIDEO") el.pause(); }
  }), { threshold: 0.25 });
  document.querySelectorAll(".slides, video.vid").forEach(el => io.observe(el));
  if (!calm) setInterval(() => {
    visible.forEach(el => {
      if (!el.classList.contains("slides")) return;
      const imgs = [...el.children]; if (imgs.length < 2) return;
      const i = imgs.findIndex(im => im.classList.contains("on")), n = (i + 1) % imgs.length;
      imgs[i].classList.remove("on"); imgs[n].classList.add("on");
      const dots = el.parentElement.querySelectorAll(".count-dots i");
      dots.forEach((d, k) => d.classList.toggle("on", k === n));
    });
  }, 3800);

  renderBag();
})();
