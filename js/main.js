/* ==========================================================================
   YDF — shared header/footer + site interactions
   Header and footer are kept here once so every page stays in sync.
   ========================================================================== */
(function () {
  "use strict";

  const ICONS = {
    facebook: '<svg viewBox="0 0 24 24"><path d="M14 8V6.1c0-.9.2-1.4 1.6-1.4H18V1.2C17.6 1.1 16.3 1 14.8 1 11.7 1 9.6 2.9 9.6 6.4V8H6v4h3.6v11H14V12h3.5l.5-4z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 100 12.4 6.2 6.2 0 000-12.4zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.8a1.4 1.4 0 100 2.9 1.4 1.4 0 000-2.9z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M20 15.5c-1.2 0-2.5-.2-3.6-.6a1 1 0 00-1 .2l-2.2 2.2a15 15 0 01-6.6-6.6l2.2-2.2a1 1 0 00.3-1A11 11 0 018.5 4a1 1 0 00-1-1H4a1 1 0 00-1 1 17 17 0 0017 17 1 1 0 001-1v-3.5a1 1 0 00-1-1z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 00-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/></svg>',
    fax: '<svg viewBox="0 0 24 24"><path d="M19 8h-1V3H6v5H5a3 3 0 00-3 3v6h4v4h12v-4h4v-6a3 3 0 00-3-3zM8 5h8v3H8V5zm8 14H8v-5h8v5z"/></svg>'
  };

  const SOCIAL = `
    <div class="social">
      <a href="https://www.facebook.com/BHUTAN.YDF" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
      <a href="https://www.instagram.com/ydf_bhutan" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
      <a href="https://youtube.com/@bhutanydf" target="_blank" rel="noopener" aria-label="YouTube">${ICONS.youtube}</a>
    </div>`;

  const page = document.body.dataset.page || "";
  const active = (name) => (page === name ? ' class="is-active"' : "");

  /* ---------- Header ---------- */
  const headerSlot = document.getElementById("site-header");
  if (headerSlot) {
    headerSlot.outerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="header" id="header">
      <div class="header__inner">
        <a href="index.html" class="logo" aria-label="Bhutan Youth Development Fund home">
          <img src="assets/img/web_logo.png" alt="YDF logo" width="68" height="68">
          <span class="logo__text"><strong>Bhutan Youth</strong><small>Development Fund</small></span>
        </a>
        <nav aria-label="Main">
          <ul class="nav" id="nav">
            <li><a href="index.html"${active("home")}>Home</a></li>
            <li class="has-sub"><a href="about.html"${active("about")}>About Us</a>
              <ul class="sub">
                <li><a href="about.html">Our Story</a></li>
                <li><a href="president-message.html">President's Message</a></li>
                <li><a href="vice-president-message.html">Vice President's Message</a></li>
                <li><a href="team.html">Board &amp; Staff</a></li>
              </ul>
            </li>
            <li class="has-sub"><a href="#" data-menu-only${active("projects")}>Project Areas</a>
              <ul class="sub">
                <li><a href="climate-change.html">Climate Change</a></li>
                <li><a href="health-wellbeing.html">Health &amp; Well-being</a></li>
                <li><a href="entrepreneurship.html">Entrepreneurship</a></li>
                <li><a href="education.html">Education</a></li>
                <li><a href="research.html">Research</a></li>
                <li><a href="skills-development.html">Skills Development</a></li>
              </ul>
            </li>
            <li><a href="news.html"${active("news")}>News</a></li>
            <li class="has-sub"><a href="publications.html"${active("resources")}>Resources</a>
              <ul class="sub">
                <li><a href="publications.html">Publications</a></li>
                <li><a href="forms.html">Forms</a></li>
              </ul>
            </li>
            <li><a href="contact.html"${active("contact")}>Contact</a></li>
          </ul>
        </nav>
        <div class="header__actions">
          <div class="header__social">${SOCIAL}</div>
          <a href="donate.html" class="header__donate">Make a Donation</a>
          <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span></button>
        </div>
      </div>
    </header>`;
  }

  /* ---------- Footer ---------- */
  const footerSlot = document.getElementById("site-footer");
  if (footerSlot) {
    const withNews = footerSlot.hasAttribute("data-newsletter");
    footerSlot.outerHTML = `
    <footer class="footer">
      ${withNews ? `
      <div class="footer__news">
        <div class="container">
          <span class="kicker">Join</span>
          <h2>E-Mail Newsletter</h2>
          <form class="subscribe" data-simple="Thank you for subscribing! We'll keep you updated.">
            <input type="email" placeholder="Your email" required aria-label="Email address">
            <button class="btn">Subscribe</button>
          </form>
          <div class="form-msg" role="status"></div>
        </div>
      </div>` : ""}
      <div class="container footer__grid">
        <div>
          <h4>Project Areas</h4>
          <ul class="footer__links">
            <li><a href="climate-change.html">Climate Change</a></li>
            <li><a href="health-wellbeing.html">Health &amp; Well-being</a></li>
            <li><a href="entrepreneurship.html">Entrepreneurship</a></li>
            <li><a href="education.html">Education</a></li>
            <li><a href="research.html">Research</a></li>
            <li><a href="skills-development.html">Skills Development</a></li>
          </ul>
        </div>
        <div>
          <h4>Useful Links</h4>
          <ul class="footer__links">
            <li><a href="https://www.drukvana.com" target="_blank" rel="noopener">DrukVana</a></li>
            <li><a href="https://www.facebook.com/ydfgyacamp/" target="_blank" rel="noopener">Golden Youth Award</a></li>
            <li><a href="https://www.innovatebhutan.org/" target="_blank" rel="noopener">Innovate Bhutan</a></li>
            <li><a href="https://www.facebook.com/p/My-Gakidh-Village-School-100057273166871/" target="_blank" rel="noopener">My Gakidh Village</a></li>
            <li><a href="https://nazhoenpelri.com" target="_blank" rel="noopener">Nazhoen Pelri School</a></li>
          </ul>
        </div>
        <div>
          <h4>Resources</h4>
          <ul class="footer__links">
            <li><a href="publications.html">Publications</a></li>
            <li><a href="forms.html">Forms</a></li>
          </ul>
        </div>
        <div>
          <h4>Get in Touch</h4>
          <ul class="footer__contact">
            <li>${ICONS.pin}<span>Post Box 255, Thimphu, Bhutan</span></li>
            <li>${ICONS.phone}<a href="tel:+9752327483">+975 2 327483</a></li>
            <li>${ICONS.fax}<span>Fax: +975 2 326730</span></li>
            <li>${ICONS.mail}<a href="mailto:info@bhutanyouth.org">info@bhutanyouth.org</a></li>
          </ul>
          ${SOCIAL}
        </div>
      </div>
      <div class="footer__bottom">
        <div class="container">
          <span>Copyright © <span id="year"></span> Bhutan Youth Development Fund. All rights reserved.</span>
          <span>Website designed &amp; developed by aBit Private Limited.</span>
        </div>
      </div>
    </footer>
    <button class="to-top" id="toTop" aria-label="Back to top">↑</button>`;
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Sticky header shadow + back to top ---------- */
  const header = document.getElementById("header");
  const toTop = document.getElementById("toTop");
  const onScroll = () => {
    const s = window.scrollY;
    header && header.classList.toggle("is-scrolled", s > 60);
    toTop && toTop.classList.toggle("is-visible", s > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop && toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Menu items that only open a dropdown ---------- */
  document.querySelectorAll("[data-menu-only]").forEach((a) =>
    a.addEventListener("click", (e) => e.preventDefault())
  );

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById("burger");
  if (burger) {
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      burger.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".has-sub > a").forEach((a) => {
      a.addEventListener("click", (e) => {
        if (window.innerWidth <= 960) {
          const li = a.parentElement;
          if (!li.classList.contains("is-open")) { e.preventDefault(); li.classList.add("is-open"); }
        }
      });
    });
    document.querySelectorAll(".nav a").forEach((a) =>
      a.addEventListener("click", () => {
        if (!a.parentElement.classList.contains("has-sub")) document.body.classList.remove("nav-open");
      })
    );
  }

  /* ---------- Generic slider (hero + quotes) ---------- */
  function slider(root, slideSel, dotsWrap, interval) {
    if (!root) return;
    const slides = [...root.querySelectorAll(slideSel)];
    if (slides.length < 2) return;
    let i = 0, timer;
    const dots = slides.map((_, n) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", "Go to slide " + (n + 1));
      b.addEventListener("click", () => { go(n); restart(); });
      dotsWrap && dotsWrap.appendChild(b);
      return b;
    });
    function go(n) {
      slides[i].classList.remove("is-active"); dots[i].classList.remove("is-active");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("is-active"); dots[i].classList.add("is-active");
    }
    function restart() { clearInterval(timer); timer = setInterval(() => go(i + 1), interval); }
    slides[0].classList.add("is-active"); dots[0].classList.add("is-active");
    root.querySelector("[data-prev]")?.addEventListener("click", () => { go(i - 1); restart(); });
    root.querySelector("[data-next]")?.addEventListener("click", () => { go(i + 1); restart(); });
    restart();
  }
  slider(document.querySelector(".hero"), ".hero__slide", document.querySelector(".hero__dots"), 7000);
  slider(document.querySelector(".quotes"), ".quote", document.querySelector(".quotes__dots"), 8000);

  /* ---------- Reveal on scroll, counters, progress bars ---------- */
  function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const dur = 1800, start = performance.now();
    const fmt = (v) => Math.round(v).toLocaleString("en-US");
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      if (el.classList.contains("reveal")) el.classList.add("is-in");
      if (el.dataset.count) countUp(el);
      if (el.dataset.progress) el.style.width = el.dataset.progress + "%";
      io.unobserve(el);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal, [data-count], [data-progress]").forEach((el) => io.observe(el));

  /* ---------- Donation widget ---------- */
  document.querySelectorAll("[data-donate]").forEach((box) => {
    const amounts = {
      BTN: [500, 1000, 2500, 6000],
      USD: [10, 25, 50, 100]
    };
    let cur = "BTN";
    const btnWrap = box.querySelector(".amounts");
    const custom = box.querySelector("[name=custom]");
    const total = box.querySelector("[data-total]");
    const symbol = () => (cur === "BTN" ? "Nu. " : "$");
    let value = amounts[cur][1];

    function render() {
      btnWrap.innerHTML = "";
      amounts[cur].forEach((a) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = symbol() + a.toLocaleString("en-US");
        if (a === value) b.classList.add("is-active");
        b.addEventListener("click", () => { value = a; custom.value = ""; render(); });
        btnWrap.appendChild(b);
      });
      total.textContent = symbol() + (value || 0).toLocaleString("en-US");
    }
    box.querySelectorAll(".currency-toggle button").forEach((b) =>
      b.addEventListener("click", () => {
        box.querySelectorAll(".currency-toggle button").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        cur = b.dataset.cur; value = amounts[cur][1]; custom.value = ""; render();
      })
    );
    custom.addEventListener("input", () => { value = Math.max(0, parseFloat(custom.value) || 0); render(); });
    render();

    box.querySelector("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = box.querySelector(".form-msg");
      msg.textContent = `Thank you! To complete your gift of ${total.textContent}, please use one of the bank transfer options below. Our team will send you a receipt.`;
      msg.classList.add("is-visible");
      const target = document.getElementById("bank-details");
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 900);
      else setTimeout(() => (window.location.href = "donate.html#bank-details"), 1400);
    });
  });

  /* ---------- Simple forms (newsletter / contact) — no backend yet ---------- */
  document.querySelectorAll("form[data-simple]").forEach((f) =>
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = f.parentElement.querySelector(".form-msg") || f.querySelector(".form-msg");
      if (msg) { msg.textContent = f.dataset.simple; msg.classList.add("is-visible"); }
      f.reset();
    })
  );

  /* ---------- News filters ---------- */
  const filters = document.querySelector(".filters");
  if (filters) {
    filters.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      filters.querySelectorAll("button").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      const f = b.dataset.filter;
      document.querySelectorAll(".news-card[data-cat]").forEach((c) =>
        c.classList.toggle("is-hidden", f !== "all" && c.dataset.cat !== f)
      );
    });
  }

  /* ---------- Copy account numbers ---------- */
  document.querySelectorAll("[data-copy]").forEach((b) =>
    b.addEventListener("click", () => {
      navigator.clipboard?.writeText(b.dataset.copy).then(() => {
        const t = b.textContent; b.textContent = "Copied"; setTimeout(() => (b.textContent = t), 1500);
      });
    })
  );

  /* ---------- Project area scroll-spy ---------- */
  const areaLinks = [...document.querySelectorAll(".area-nav a")];
  if (areaLinks.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          areaLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll(".area[id]").forEach((s) => spy.observe(s));
  }
  /* ---------- Article share buttons ---------- */
  document.querySelectorAll("[data-share]").forEach((el) => {
    const url = encodeURIComponent(location.href.split("#")[0]);
    const text = encodeURIComponent(document.title);
    const links = {
      facebook: "https://www.facebook.com/sharer/sharer.php?u=" + url,
      whatsapp: "https://wa.me/?text=" + text + "%20" + url,
      x: "https://twitter.com/intent/tweet?url=" + url + "&text=" + text
    };
    const kind = el.dataset.share;
    if (links[kind]) el.href = links[kind];
    if (kind === "copy") {
      el.addEventListener("click", () => {
        navigator.clipboard?.writeText(location.href.split("#")[0]).then(() => {
          el.classList.add("is-done"); el.setAttribute("aria-label", "Link copied");
          setTimeout(() => { el.classList.remove("is-done"); el.setAttribute("aria-label", "Copy link"); }, 1600);
        });
      });
    }
  });

  /* ---------- Poster lightbox ---------- */
  const shots = [...document.querySelectorAll(".post-gallery a")];
  if (shots.length) {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Image viewer");
    box.innerHTML = '<img alt=""><button type="button" class="lightbox__close" aria-label="Close">&times;</button>' +
      (shots.length > 1 ? '<button type="button" class="lightbox__prev" aria-label="Previous image">&larr;</button><button type="button" class="lightbox__next" aria-label="Next image">&rarr;</button>' : "");
    document.body.appendChild(box);
    const img = box.querySelector("img");
    let at = 0, opener = null;
    const show = (n) => { at = (n + shots.length) % shots.length; img.src = shots[at].href; };
    const close = () => { box.classList.remove("is-open"); document.body.style.overflow = ""; opener && opener.focus(); };
    shots.forEach((a, n) => a.addEventListener("click", (e) => {
      e.preventDefault(); opener = a; show(n);
      box.classList.add("is-open"); document.body.style.overflow = "hidden";
      box.querySelector(".lightbox__close").focus();
    }));
    box.addEventListener("click", (e) => {
      if (e.target.closest(".lightbox__prev")) show(at - 1);
      else if (e.target.closest(".lightbox__next")) show(at + 1);
      else if (e.target === box || e.target.closest(".lightbox__close")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && shots.length > 1) show(at - 1);
      if (e.key === "ArrowRight" && shots.length > 1) show(at + 1);
    });
  }
})();
