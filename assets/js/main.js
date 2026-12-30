/* ==========================================================================
   IEEE AIQIA 2027 shared layout and behaviour.
   Builds the header, menu, breadcrumb, side menu and footer on every page from
   config.js, so they are written once. Facts and links belong in config.js.
   ========================================================================== */
(function () {
  "use strict";
  const C = window.AIQIA;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  document.documentElement.classList.add("js");

  const page = document.body.dataset.page;                       // e.g. "call-for-papers"
  const isHere = (item) => item.href === page + ".html";
  const group = C.nav.find((item) => (item.children || []).some(isHere));
  const current = group ? group.children.find(isHere) : C.nav.find(isHere);
  const submitHref = "instructions-for-authors.html#submission"; // used until links.submit is set

  /* ---------- Header and menu ---------- */
  const link = (item) => `<a href="${item.href}"${isHere(item) ? ' aria-current="page"' : ""}>${esc(item.label)}</a>`;
  const menu = C.nav.map((item, i) => item.children
    ? `<li><button type="button" class="nav-item${item === group ? " is-current" : ""}" aria-expanded="false" aria-controls="sub-${i}">${esc(item.label)}</button>
         <ul class="nav-sub" id="sub-${i}">${item.children.map((c) => `<li>${link(c)}</li>`).join("")}</ul></li>`
    : `<li><a class="nav-item${isHere(item) ? " is-current" : ""}" href="${item.href}"${isHere(item) ? ' aria-current="page"' : ""}>${esc(item.label)}</a></li>`
  ).join("");

  const partnerLogos = `<div class="partners">${C.partners.map((p) =>
    `<a href="${p.url}"><img src="${p.logo}" alt="${esc(p.name)}" style="--h:${p.height}px"></a>`).join("")}</div>`;

  $("#site-header").outerHTML = `
  <a class="skip-link" href="${location.pathname}#main">Skip to content</a>
  <header class="site-header">
    <div class="utility"><div class="wrap"><ul class="plain">
      ${C.ieeeLinks.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}
    </ul></div></div>
    <div class="identity"><div class="wrap">
      <a class="identity-logo" href="index.html"><img src="assets/brand/logo-stacked-on-light.svg" width="1166" height="584" alt="IEEE AIQIA 2027 home"></a>
      <div class="identity-text">
        <p class="identity-name">${esc(C.headerName)}</p>
        <p>${C.dates} | ${C.headerVenue}</p>
      </div>
      ${partnerLogos}
      <button type="button" class="menu-button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    </div></div>
  </header>
  <nav class="site-nav" id="site-nav" aria-label="Main"><div class="wrap">
    <ul class="nav-list">${menu}</ul>
    <a class="btn btn-submit" data-link="submit" href="${submitHref}">Submit paper</a>
  </div></nav>
  <div class="partner-strip">${partnerLogos}</div>`; // small screens: logos sit below the header

  const nav = $("#site-nav"), menuButton = $(".menu-button");
  const setGroup = (li, open) => { li.classList.toggle("is-open", open); $("button", li).setAttribute("aria-expanded", open); };
  const closeGroups = (except) => $$(".nav-list > .is-open").forEach((li) => li !== except && setGroup(li, false));
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", open);
    menuButton.textContent = open ? "Close" : "Menu";
  };
  $$(".nav-list button").forEach((b) => {
    const li = b.parentElement;
    b.addEventListener("click", () => { closeGroups(li); setGroup(li, !li.classList.contains("is-open")); });
    li.addEventListener("focusout", (e) => { if (!nav.classList.contains("is-open") && !li.contains(e.relatedTarget)) setGroup(li, false); });
  });
  menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  document.addEventListener("click", (e) => { if (!nav.contains(e.target) && !menuButton.contains(e.target)) closeGroups(); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = $(".nav-list > .is-open");
    if (open && open.contains(document.activeElement)) $("button", open).focus();
    closeGroups();
    if (nav.classList.contains("is-open")) { setMenu(false); menuButton.focus(); }
  });
  matchMedia("(min-width: 68.01rem)").addEventListener("change", () => { setMenu(false); closeGroups(); });

  /* ---------- Breadcrumb and side menu (inner pages) ---------- */
  const banner = $(".page-banner .wrap");
  if (banner) {
    const title = current ? current.label : $("h1", banner).textContent;
    banner.insertAdjacentHTML("afterbegin", `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / ${group ? esc(group.label) + " / " : ""}<span aria-current="page">${esc(title)}</span></nav>`);
  }
  const side = $(".page-side");
  if (side) {
    const wide = matchMedia("(min-width: 60.01rem)");
    const block = (title, links) => `<details class="side-group"><summary>${title}</summary><nav aria-label="${title}">${links}</nav></details>`;
    const heads = $$(".content h2[id], .content section[id] > h2");
    side.innerHTML =
      (group ? block(esc(group.label), group.children.map(link).join("")) : "") +
      (heads.length > 1 ? block("On this page", heads.map((h) => `<a href="#${h.id || h.parentElement.id}">${h.textContent}</a>`).join("")) : "");
    const sync = () => $$("details", side).forEach((d) => { d.open = wide.matches; });
    sync(); wide.addEventListener("change", sync);

    // Mark the section being read
    const jump = $$('a[href^="#"]', side);
    if (jump.length) {
      const spots = jump.map((a) => document.getElementById(a.hash.slice(1)));
      const mark = () => {
        let at = -1;
        spots.forEach((s, i) => { if (s.getBoundingClientRect().top < 180) at = i; });
        jump.forEach((a, i) => {
          if (i !== at) return a.removeAttribute("aria-current");
          if (a.hasAttribute("aria-current")) return;
          a.setAttribute("aria-current", "true");
          if (wide.matches) side.scrollTo({ top: a.offsetTop - side.clientHeight / 2 });
        });
      };
      addEventListener("scroll", mark, { passive: true }); mark();
    }
  }

  /* ---------- Footer ---------- */
  const footLinks = (label) => C.nav.find((n) => n.label === label).children.map((c) => `<li>${link(c)}</li>`).join("");
  const socials = Object.entries(C.socials).filter(([, url]) => url);
  $("#site-footer").outerHTML = `
  <footer class="site-footer"><div class="wrap">
    <div class="footer-main">
      <div>
        <img src="assets/brand/logo-stacked-on-dark.svg" width="1166" height="584" alt="IEEE AIQIA 2027">
        <p>${esc(C.fullName)}</p>
        <p>${C.dates}<br>${C.venue}</p>
      </div>
      <div><h2>Authors</h2><ul class="plain">${footLinks("Authors")}</ul></div>
      <div><h2>Attend</h2><ul class="plain"><li><a href="registration.html">Registration</a></li>${footLinks("Attend")}</ul></div>
      <div><h2>Contact</h2><ul class="plain">
        <li>${C.address}</li>
        <li><a href="mailto:${C.email}">${C.email}</a></li>
        <li><a href="tel:${C.phone.replace(/-/g, "")}">${C.phone}</a></li>
        ${C.links.mailingList ? `<li><a href="${C.links.mailingList}">Join our mailing list</a></li>` : ""}
        ${socials.map(([name, url]) => `<li><a href="${url}">${name}</a></li>`).join("")}
      </ul></div>
    </div>
    <div class="footer-base">
      <span>© ${new Date().getFullYear()} ${C.shortName}, organised by Symbiosis Institute of Technology, Hyderabad. All rights reserved.</span>
      <ul class="plain"><li><a href="sitemap.html">Sitemap</a></li><li><a href="contact-us.html">Contact</a></li><li><a href="sponsorship.html">Sponsorship</a></li></ul>
    </div>
    <ul class="footer-policy plain">${C.policyLinks.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join("")}</ul>
  </div></footer>`;

  /* ---------- Values and links from config.js ----------
     <span data-text="address">          filled with that setting
     <span data-date="submission">       filled with that important date
     <a data-link="submit" href="...">   uses links.submit; until it is set, keeps its own
                                         href, or becomes a "coming soon" label if it has none
     <a data-email href="mailto:...">    always points to the conference email */
  $$("[data-text]").forEach((el) => { el.textContent = C[el.dataset.text]; });
  $$("[data-date]").forEach((el) => { el.textContent = C.importantDates.find((d) => d.id === el.dataset.date).text; });
  $$("[data-email]").forEach((a) => {
    a.href = a.getAttribute("href").replace(/^mailto:[^?]*/, "mailto:" + C.email);
    if (a.textContent.includes("@")) a.textContent = C.email;
  });
  $$("[data-link]").forEach((a) => {
    const url = C.links[a.dataset.link];
    if (url) { a.href = url; return; }
    if (a.hasAttribute("href")) return;
    const span = document.createElement("span");
    span.className = a.className + " is-pending";
    span.textContent = a.dataset.pending || a.textContent.trim() + " (coming soon)";
    a.replaceWith(span);
  });

  /* ---------- Important dates ---------- */
  const today = Date.now();
  const endOf = (d) => new Date(d.on + "T23:59:59-12:00").getTime(); // end of day, Anywhere on Earth
  const next = C.importantDates.find((d) => endOf(d) >= today);
  const state = (d) => (endOf(d) < today ? "is-past" : d.main ? "is-main" : "");
  const isNext = (d) => d.on === next?.on;  // two deadlines can share a day
  const tag = (d) => (isNext(d) && !d.main ? '<span class="tag">Next</span>' : "");
  const homeDates = $("[data-dates=home]"), allDates = $("[data-dates=all]");
  if (homeDates) homeDates.innerHTML = C.importantDates.filter((d) => d.home).map((d) => `<div class="${state(d)}"><dt>${d.label}</dt><dd>${d.text}${tag(d)}</dd></div>`).join("");
  // Timeline: a tick for dates that have passed, "Next" on the one coming up
  if (allDates) allDates.innerHTML = C.importantDates.map((d) => `<li class="${state(d)}${isNext(d) ? " is-next" : ""}">
    <i class="timeline-dot" aria-hidden="true">${endOf(d) < today ? '<svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-6.5"/></svg>' : ""}</i>
    <div><b class="timeline-date">${d.text}</b><span class="timeline-label">${d.label}${tag(d)}${endOf(d) < today ? '<span class="sr-only"> (passed)</span>' : ""}</span></div></li>`).join("");

  /* ---------- Countdown ---------- */
  const clock = $("[data-countdown]");
  if (clock) {
    const start = new Date(C.startsAt).getTime();
    const units = [["days", 864e5, Infinity], ["hours", 36e5, 24], ["minutes", 6e4, 60], ["seconds", 1e3, 60]];
    if (start <= today) clock.remove();
    else {
      clock.innerHTML = units.map(([u]) => `<div><b></b><span>${u}</span></div>`).join("");
      const digits = $$("b", clock);
      const tick = () => {
        const left = Math.max(0, start - Date.now());
        units.forEach(([, ms, wrap], i) => { digits[i].textContent = String(Math.floor(left / ms) % wrap).padStart(2, "0"); });
      };
      tick(); setInterval(tick, 1000);
    }
  }

  /* ---------- Photo slideshow (home) ----------
     Changes every 6 seconds. Visitors can pause it or pick a photo. It does not start by itself for people
     who asked for less motion or are saving data. */
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const slides = $("[data-slides]");
  if (slides) {
    const photos = $$(".hero-photo", slides), icon = { pause: "M3 2h4v12H3zM9 2h4v12H9z", play: "M4 2l10 6-10 6z" };
    let now = 0, wanted = 0, timer, playing = !calm.matches && !navigator.connection?.saveData;
    const load = (i) => {
      const img = $("img", photos[i]);
      if (!img.src) { img.srcset = img.dataset.srcset; img.src = img.dataset.src; }
      return img.decode();
    };
    const bar = document.createElement("div");
    bar.className = "slide-controls"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Photo slideshow");
    bar.innerHTML = `<button type="button"></button>` + photos.map((p, i) => `<button type="button" aria-label="Show photo ${i + 1} of ${photos.length}"><i></i></button>`).join("");
    const [toggle, ...dots] = $$("button", bar);
    const paint = () => {
      dots.forEach((d, i) => d.setAttribute("aria-current", String(i === now)));
      toggle.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
      toggle.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${playing ? icon.pause : icon.play}"/></svg>`;
    };
    const queue = () => {
      clearTimeout(timer);
      if (playing) timer = setTimeout(() => document.hidden ? queue() : show((now + 1) % photos.length), 6000);
    };
    const show = async (i) => {
      wanted = i; clearTimeout(timer);
      await load(i).catch(() => {});
      if (wanted !== i) return;
      if ($("img", photos[i]).naturalWidth) photos.forEach((p, k) => p.classList.toggle("is-on", k === i));
      now = i; paint(); queue();  // a photo that failed to load is skipped
    };
    toggle.addEventListener("click", () => { playing = !playing; paint(); queue(); });
    dots.forEach((d, i) => d.addEventListener("click", () => { playing = false; show(i); }));
    slides.append(bar); paint(); queue();
  }

  /* ---------- Theme background (home) ----------
     Waves leave the three circles: AI, Quantum and Digital innovation. A dot appears wherever two waves meet. */
  const waves = $(".theme-waves");
  if (waves) {
    const area = waves.parentElement, ctx = waves.getContext("2d"), GAP = 52, SPEED = 7;  // px, px per second
    let W, H, R, centres, frame, last = 0, shift = 0;
    const measure = () => {
      const a = area.getBoundingClientRect(), art = $(".theme-art", area).getBoundingClientRect(), k = art.width / 520, d = Math.min(devicePixelRatio || 1, 2);
      W = a.width; H = a.height; R = 150 * k;
      waves.width = W * d; waves.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      centres = [[185, 165], [335, 165], [260, 300]].map(([x, y]) => [art.left - a.left + x * k, art.top - a.top + y * k]);
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const reach = Math.hypot(W, H), rings = [];
      const alpha = (r) => Math.min(1, (r - R) / GAP) * Math.max(.16, 1 - (r - R) / (reach * .55));
      for (let r = R + shift; r < reach; r += GAP) rings.push(r);
      ctx.lineWidth = 1.25; ctx.strokeStyle = "#2F66D0";
      for (const r of rings) {
        ctx.globalAlpha = .5 * alpha(r);
        for (const [x, y] of centres) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); }
      }
      ctx.fillStyle = "#6FA6EE";
      for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) {
        const [ax, ay] = centres[a], [bx, by] = centres[b], dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy);
        for (const p of rings) for (const q of rings) {
          if (Math.abs(p - q) >= d) continue;
          const t = (p * p - q * q + d * d) / (2 * d), h = Math.sqrt(Math.max(0, p * p - t * t));
          ctx.globalAlpha = .8 * Math.min(alpha(p), alpha(q));
          for (const s of [1, -1]) {
            const x = ax + (t * dx - s * h * dy) / d, y = ay + (t * dy + s * h * dx) / d;
            if (x > -3 && y > -3 && x < W + 3 && y < H + 3) { ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); }
          }
        }
      }
    };
    const run = (t) => {
      frame = requestAnimationFrame(run);
      if (t - last < 33) return;
      shift = (shift + Math.min(t - last, 100) / 1000 * SPEED) % GAP; last = t; draw();
    };
    new ResizeObserver(() => { measure(); draw(); }).observe(area);
    new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !calm.matches) frame = requestAnimationFrame(run);
    }).observe(area);
  }

  /* ---------- News and speakers (home) ---------- */
  const news = $("[data-news]");
  if (news) news.innerHTML = C.news.slice(0, 3).map((n) => {
    const body = `<strong>${esc(n.date)}</strong><span>${esc(n.text)}</span>`;
    return `<li>${n.href ? `<a href="${n.href}">${body}</a>` : `<div>${body}</div>`}</li>`;
  }).join("");
  const speakers = $("[data-speakers]");
  if (speakers && C.speakers.length) {
    speakers.closest("section").hidden = false;
    speakers.innerHTML = C.speakers.map((s) => `<li>${s.photo ? `<img src="${s.photo}" alt="" loading="lazy">` : ""}
      <h3>${esc(s.name)}</h3><p>${esc(s.role)}${s.org ? ", " + esc(s.org) : ""}</p>${s.talk ? `<p class="talk">${esc(s.talk)}</p>` : ""}</li>`).join("");
  }

  /* ---------- Hyderabad panorama (home): moves from the old city to the new one as you scroll,
     until the visitor takes over ---------- */
  const city = $(".city-scroll");
  if (city) {
    let auto = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stop = () => { auto = false; };
    ["pointerdown", "wheel", "touchstart", "keydown", "focusin"].forEach((e) => city.addEventListener(e, (ev) => {
      if (e !== "wheel" || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) stop();
    }, { passive: true }));
    const travel = () => {
      if (!auto) return;
      const r = city.getBoundingClientRect(), seen = (innerHeight - r.top) / (innerHeight + r.height);
      city.scrollLeft = (city.scrollWidth - city.clientWidth) * Math.min(1, Math.max(0, (seen - .2) / .6));
    };
    addEventListener("scroll", travel, { passive: true }); travel();
    $$("[data-city]").forEach((b) => b.addEventListener("click", () => {
      stop(); city.scrollBy({ left: +b.dataset.city * city.clientWidth * .7, behavior: auto === false && matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }));
  }

  /* ---------- Links such as call-for-papers.html#track-3 open that track ---------- */
  const openTarget = () => { const t = location.hash && document.getElementById(location.hash.slice(1)); if (t && t.matches("details")) t.open = true; };
  openTarget(); addEventListener("hashchange", openTarget);

  /* ---------- Name filter (committee) ---------- */
  $$("[data-filter]").forEach((input) => {
    const items = $$("li", document.getElementById(input.dataset.filter)), out = $("output", input.closest(".filter"));
    const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const texts = items.map((li) => plain(li.textContent));
    const run = () => {
      const q = plain(input.value.trim());
      let n = 0;
      items.forEach((li, i) => { li.hidden = !texts[i].includes(q); if (!li.hidden) n++; });
      out.textContent = q ? `${n} of ${items.length} members` : `${items.length} members`;
    };
    input.addEventListener("input", run); run();
  });

  /* ---------- Sitemap ---------- */
  const map = $("[data-sitemap]");
  if (map) map.innerHTML = C.nav.flatMap((n) => n.children || [n]).map((n) => `<li>${link(n)}</li>`).join("");

  /* ---------- Sections ease in as they are reached (home) ---------- */
  const io = new IntersectionObserver((seen) => seen.forEach((s) => {
    if (s.isIntersecting) { s.target.classList.add("is-in"); io.unobserve(s.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  // The header is added after load, so jump to the #section again once it is in place
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: "instant" }); }
})();
