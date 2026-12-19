export function mountHomeInteractions(root) {
  const controller = new AbortController();
  const timers = new Set();
  let disposed = false;
  const element = (id) => root.querySelector("#" + id);
  const listen = (type, handler, options) =>
    window.addEventListener(type, handler, {
      ...options,
      signal: controller.signal,
    });
  const setTimeout = (callback, delay) => {
    const timer = window.setTimeout(() => {
      timers.delete(timer);
      callback();
    }, delay);
    timers.add(timer);
    return timer;
  };
  const clearTimeout = (timer) => {
    window.clearTimeout(timer);
    timers.delete(timer);
  };
  const lockScroll = () => document.body.classList.add("home-scroll-lock");
  const unlockScroll = () => document.body.classList.remove("home-scroll-lock");
  root.classList.add("intro-on", "home-enhanced");

  const header = element("header"),
    prog = element("progress"),
    totop = element("totop"),
    dots = element("dots");
  const menu = element("menu"),
    burger = element("burger");
  element("yr").textContent = new Date().getFullYear();

  // ---------- Animated logo (vector) ----------
  const JK_D =
    "M259,1730 259,1730 822,1730 846,2418 845,2497 832,2563 823,2583 810,2601 793,2616 774,2626 746,2633 715,2634 676,2624 645,2597 624,2561 611,2508 606,2442 253,2502 260,2558 272,2611 288,2660 307,2703 327,2738 354,2775 381,2804 421,2837 480,2871 538,2892 608,2906 702,2913 796,2911 868,2902 950,2880 1004,2856 1046,2830 1086,2798 1134,2747 1170,2690 1190,2639 1204,2571 1209,2568 1216,2404 1223,2403 1522,2907 1916,2907 1915,2901 1501,2240 1497,2226 1784,1730 2223,1730 2223,1730 1267,1246 1219,1246ZM1383,1730 1384,1730 1213,2039 1206,2040 1194,1730Z";
  let jkId = 0;
  root.querySelectorAll("svg[data-jk]").forEach((svg) => {
    const i = ++jkId,
      st = svg.hasAttribute("data-static");
    svg.setAttribute("viewBox", "240 940 2000 1990");
    svg.innerHTML =
      `<defs><clipPath id="jkG${i}"><rect x="-500" y="-3000" width="4000" height="5916"/></clipPath>
      <clipPath id="jkR${i}"><rect x="0" y="0" width="3000" height="1731"/></clipPath>
      <clipPath id="jkJ${i}"><rect x="0" y="1730.5" width="1216" height="1186"/></clipPath>
      <clipPath id="jkK${i}"><rect x="1212" y="1730.5" width="1800" height="1186"/></clipPath></defs>
      <g class="solid">
        <g clip-path="url(#jkG${i})"><g class="part j"><g clip-path="url(#jkJ${i})"><path d="${JK_D}" fill-rule="evenodd"/></g></g></g>
        <g clip-path="url(#jkG${i})"><g class="part k"><g clip-path="url(#jkK${i})"><path d="${JK_D}" fill-rule="evenodd"/></g></g></g>
        <g class="part roof"><g clip-path="url(#jkR${i})"><path d="${JK_D}" fill-rule="evenodd"/></g></g>
        <circle class="part dot" cx="1243" cy="1108" r="136"/>
      </g>` +
      (st
        ? ""
        : `<g><path class="ol" d="${JK_D}"/><circle class="ol" cx="1243" cy="1108" r="136"/></g>`);
    svg
      .querySelectorAll(".ol")
      .forEach((p) =>
        p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1),
      );
  });
  // ---------- Intro (centre-screen blueprint-to-building) ----------
  const intro = element("intro"),
    introLogo = element("introLogo"),
    headLogo = root.querySelector(".brand .jk-logo");
  let seen = false;
  try {
    seen = sessionStorage.getItem("jkIntro") === "1";
  } catch (e) {}
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function introEnd(fly) {
    if (intro.dataset.done) return;
    intro.dataset.done = "1";
    try {
      sessionStorage.setItem("jkIntro", "1");
    } catch (e) {}
    const finish = () => {
      intro.classList.add("out");
      root.classList.remove("intro-on");
      go(0);
      unlockScroll();
      setTimeout(() => (intro.hidden = true), 800);
    };
    if (
      !fly ||
      reduce ||
      scrollY > 40 ||
      !introLogo.getBoundingClientRect().height
    )
      return finish();
    // fly the big logo into the header logo's place
    const a = introLogo.getBoundingClientRect(),
      b = headLogo.getBoundingClientRect();
    const dx = b.left + b.width / 2 - (a.left + a.width / 2),
      dy = b.top + b.height / 2 - (a.top + a.height / 2),
      sc = b.height / a.height;
    intro.querySelector(".intro-name").style.opacity = "0";
    intro.style.background = "transparent";
    intro.style.transition = "background .6s";
    introLogo
      .animate(
        [
          { transform: "none" },
          { transform: `translate(${dx}px,${dy}px) scale(${sc})` },
        ],
        {
          duration: 700,
          easing: "cubic-bezier(.65,0,.25,1)",
          fill: "forwards",
        },
      )
      .finished.then(() => {
        root.classList.remove("intro-on");
        go(0);
        intro.style.transition = "opacity .25s";
        intro.classList.add("out");
        unlockScroll();
        setTimeout(() => (intro.hidden = true), 400);
      })
      .catch(() => {});
    intro.style.background = "rgba(20,26,51,0)";
  }
  if (seen || reduce || window.location.hash) {
    intro.hidden = true;
    root.classList.remove("intro-on");
    root.querySelectorAll(".jk-anim").forEach((s) => s.classList.add("draw")); // small draw-in in the header instead
  } else {
    lockScroll();
    if (reduce) {
      setTimeout(() => introEnd(false), 600);
    } else {
      introLogo.classList.add("draw");
      setTimeout(() => intro.classList.add("named"), 1700);
      setTimeout(() => introEnd(true), 3000);
    }
    element("introSkip").onclick = () => introEnd(false);
    intro.addEventListener("click", (e) => {
      if (e.target.id !== "introSkip") introEnd(false);
    });
    listen("keydown", () => introEnd(false), { once: true });
  }

  // ---------- Hero project slideshow (3 s) ----------
  const SLIDE_MS = 3000;
  const slides = [...root.querySelectorAll("#slides .slide")],
    bars = element("bars");
  const cap = element("slideCap"),
    cnt = element("slideCount");
  root.style.setProperty("--slide-ms", SLIDE_MS + "ms");
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Project " + (i + 1));
    b.innerHTML = "<i></i>";
    b.onclick = () => go(i);
    bars.appendChild(b);
  });
  let cur = 0,
    timer;
  const pad = (n) => String(n).padStart(2, "0");
  function loadSlide(slide) {
    const layer = slide.querySelector(".img");
    if (!layer.style.backgroundImage) {
      layer.style.backgroundImage = 'url("' + slide.dataset.image + '")';
    }
  }
  function go(n) {
    cur = (n + slides.length) % slides.length;
    const slide = slides[cur];
    loadSlide(slide);
    loadSlide(slides[(cur + 1) % slides.length]);
    slides.forEach((s, i) => s.classList.toggle("on", i === cur));
    [...bars.children].forEach((b, i) => {
      b.classList.remove("on");
      b.classList.toggle("done", i < cur);
      void b.offsetWidth;
      if (i === cur) b.classList.add("on");
    });
    const category = document.createElement("small");
    category.textContent = slide.dataset.category;
    cap.replaceChildren(slide.dataset.title, category);
    cnt.textContent = pad(cur + 1) + " / " + pad(slides.length);
    clearTimeout(timer);
    timer = setTimeout(() => go(cur + 1), SLIDE_MS);
  }
  element("sPrev").onclick = () => go(cur - 1);
  element("sNext").onclick = () => go(cur + 1);
  if (!root.classList.contains("intro-on")) go(0); // otherwise starts when the intro ends

  // ---------- Isometric service illustrations ----------
  const K = Math.cos(Math.PI / 6);
  const PAL = {
    brand: ["#6B78B8", "#3A4681", "#2A3466"],
    white: ["#FFFFFF", "#E6E9F4", "#C9CEE3"],
    plate: ["#F1F3FA", "#D8DCEC", "#BEC4DD"],
    glass: ["#B6C2EE", "#8796D9", "#6676C2"],
    amber: ["#F08A55", "#E2703A", "#B4521F"],
    wood: ["#E2C29A", "#C9A271", "#AA8253"],
    green: ["#9BD08F", "#74B36A", "#56954E"],
    dark: ["#4A5170", "#2B3046", "#1C2033"],
    sand: ["#EBD3A6", "#D6B77F", "#BE9C62"],
    brick: ["#D98C6A", "#B96A4A", "#9A5236"],
    print: ["#5966A8", "#3A4681", "#2A3466"],
  };
  function Scene() {
    this.out = [];
    this.minX = 1e9;
    this.maxX = -1e9;
    this.minY = 1e9;
    this.maxY = -1e9;
  }
  Scene.prototype.p = function (x, y, z) {
    const X = (x - y) * K,
      Y = (x + y) * 0.5 - z;
    this.minX = Math.min(this.minX, X);
    this.maxX = Math.max(this.maxX, X);
    this.minY = Math.min(this.minY, Y);
    this.maxY = Math.max(this.maxY, Y);
    return X.toFixed(2) + "," + Y.toFixed(2);
  };
  Scene.prototype.poly = function (pts, fill) {
    this.out.push(
      '<polygon points="' +
        pts.map((q) => this.p(...q)).join(" ") +
        '" fill="' +
        fill +
        '" stroke="' +
        fill +
        '" stroke-width=".04" stroke-linejoin="round"/>',
    );
  };
  Scene.prototype.box = function (x, y, z, w, d, h, c) {
    c = PAL[c] || c;
    this.poly(
      [
        [x, y + d, z],
        [x + w, y + d, z],
        [x + w, y + d, z + h],
        [x, y + d, z + h],
      ],
      c[1],
    );
    this.poly(
      [
        [x + w, y, z],
        [x + w, y + d, z],
        [x + w, y + d, z + h],
        [x + w, y, z + h],
      ],
      c[2],
    );
    this.poly(
      [
        [x, y, z + h],
        [x + w, y, z + h],
        [x + w, y + d, z + h],
        [x, y + d, z + h],
      ],
      c[0],
    );
    return this;
  };
  Scene.prototype.roof = function (x, y, z, w, d, r, c) {
    // gable, ridge along x
    c = PAL[c] || c;
    this.poly(
      [
        [x, y, z],
        [x + w, y, z],
        [x + w, y + d / 2, z + r],
        [x, y + d / 2, z + r],
      ],
      c[0],
    );
    this.poly(
      [
        [x, y + d, z],
        [x + w, y + d, z],
        [x + w, y + d / 2, z + r],
        [x, y + d / 2, z + r],
      ],
      c[1],
    );
    this.poly(
      [
        [x + w, y, z],
        [x + w, y + d, z],
        [x + w, y + d / 2, z + r],
      ],
      c[2],
    );
    return this;
  };
  Scene.prototype.pyr = function (x, y, z, w, d, h, c) {
    c = PAL[c] || c;
    const a = [x + w / 2, y + d / 2, z + h];
    this.poly([[x, y + d, z], [x + w, y + d, z], a], c[1]);
    this.poly([[x + w, y, z], [x + w, y + d, z], a], c[2]);
    return this;
  };
  Scene.prototype.tree = function (x, y, s) {
    s = s || 1;
    this.box(x + 0.35 * s, y + 0.35 * s, 0, 0.3 * s, 0.3 * s, 0.9 * s, "wood");
    this.pyr(x, y, 0.8 * s, s, s, 2 * s, "green");
    return this;
  };
  Scene.prototype.svg = function () {
    const m = 0.4,
      w = this.maxX - this.minX + 2 * m,
      h = this.maxY - this.minY + 2 * m;
    return (
      '<svg viewBox="' +
      (this.minX - m).toFixed(2) +
      " " +
      (this.minY - m).toFixed(2) +
      " " +
      w.toFixed(2) +
      " " +
      h.toFixed(2) +
      '" xmlns="http://www.w3.org/2000/svg">' +
      this.out.join("") +
      "</svg>"
    );
  };
  function plate(S) {
    S.box(0, 0, -0.95, 10, 10, 0.25, "brand");
    S.box(0, 0, -0.7, 10, 10, 0.7, "plate");
    return S;
  }

  const SCENES = {
    architecture(S) {
      plate(S);
      S.tree(0.8, 0.8, 1.1);
      S.box(4.2, 1.2, 0, 4.4, 4.2, 2.6, "white");
      S.box(5.4, 5.35, 0, 1.1, 0.1, 1.8, "brand");
      S.box(7.3, 5.35, 1, 0.9, 0.1, 0.9, "glass");
      S.box(8.55, 2, 1, 0.1, 1.2, 0.9, "glass");
      S.box(8.55, 3.8, 1, 0.1, 1.1, 0.9, "glass");
      S.roof(3.9, 0.9, 2.6, 5, 4.8, 1.7, "brand");
      S.box(0.7, 5.6, 0, 4.2, 3.8, 0.06, "print");
      [6.3, 7, 7.7, 8.4].forEach((y) =>
        S.box(1, y, 0.06, 3.6, 0.04, 0.02, "white"),
      );
      [1.6, 2.6, 3.6].forEach((x) =>
        S.box(x, 5.9, 0.06, 0.04, 3.2, 0.02, "white"),
      );
      S.box(5.6, 7, 0, 3.2, 0.35, 0.3, "amber");
      S.box(8.8, 7, 0, 0.6, 0.35, 0.3, "dark");
    },
    interior(S) {
      plate(S);
      S.box(0, 0, 0, 10, 0.4, 4.6, "white");
      S.box(0, 0.4, 0, 0.4, 9.6, 4.6, "white");
      S.box(5.2, 0.38, 1.7, 2.8, 0.08, 1.9, "glass");
      S.box(0.38, 5.6, 2.2, 0.08, 2.2, 1.4, "wood");
      S.box(2.2, 2.8, 0, 6, 5.4, 0.05, "brand");
      S.box(0.6, 2.6, 0, 0.7, 4.6, 2, "brand");
      S.box(1.3, 2.6, 0, 1.6, 4.6, 0.9, "brand");
      S.box(1.3, 2.6, 0.9, 1.6, 0.5, 0.5, "brand");
      S.box(1.3, 6.7, 0.9, 1.6, 0.5, 0.5, "brand");
      S.box(1.5, 3.3, 0.9, 1.2, 1.4, 0.35, "white");
      S.box(1.5, 4.9, 0.9, 1.2, 1.4, 0.35, "white");
      S.box(8.3, 1.4, 0, 0.18, 0.18, 3.2, "dark");
      S.box(7.85, 0.95, 3.1, 1.1, 1.1, 0.8, "amber");
      S.box(4.2, 4.4, 0, 2.4, 2, 0.75, "wood");
      S.box(4.6, 4.8, 0.75, 0.6, 0.6, 0.25, "white");
      S.box(8.1, 7.6, 0, 1.1, 1.1, 1, "white");
      S.pyr(7.9, 7.4, 1, 1.5, 1.5, 2.2, "green");
    },
    structural(S) {
      plate(S);
      const g = [1, 4.6, 8.2];
      g.forEach((y) =>
        g.forEach((x) => S.box(x, y, 0, 0.7, 0.7, 3.2, "white")),
      );
      S.box(0.6, 0.6, 3.2, 8.7, 8.7, 0.45, "white");
      g.forEach((x) => S.box(x, 1, 3.65, 0.7, 0.7, 3, "brand"));
      [4.6, 8.2].forEach((y) => S.box(1, y, 3.65, 0.7, 0.7, 3, "brand"));
      S.box(1, 1, 6.65, 7.9, 0.7, 0.6, "brand");
      S.box(1, 1.7, 6.65, 0.7, 7.2, 0.6, "brand");
      [
        [4.6, 4.6],
        [8.2, 4.6],
        [4.6, 8.2],
        [8.2, 8.2],
      ].forEach(([x, y]) =>
        [
          [0.12, 0.12],
          [0.5, 0.12],
          [0.12, 0.5],
          [0.5, 0.5],
        ].forEach(([a, b]) =>
          S.box(x + a, y + b, 3.65, 0.08, 0.08, 1.2, "amber"),
        ),
      );
    },
    builder(S) {
      plate(S);
      S.box(7.4, 0.8, 0, 0.45, 0.45, 10.6, "amber");
      for (let z = 0.8; z < 10.6; z += 1.2)
        S.box(7.35, 0.75, z, 0.55, 0.55, 0.08, "dark");
      S.box(0.6, 0.85, 10.6, 9.4, 0.35, 0.35, "amber");
      S.box(8.6, 0.6, 9.7, 0.9, 0.85, 0.9, "dark");
      S.box(7.1, 0.5, 10.95, 0.9, 0.9, 0.7, "brand");
      S.box(2.3, 0.98, 8.1, 0.05, 0.05, 2.5, "dark");
      S.box(1.8, 0.6, 7.4, 1.1, 0.8, 0.7, "brand");
      for (let i = 0; i < 6; i++) {
        S.box(1.2, 3, i * 1.05, 4.6, 4.6, 0.8, "glass");
        S.box(1.05, 2.85, i * 1.05 + 0.8, 4.9, 4.9, 0.25, "white");
      }
      [
        [1.2, 3],
        [5.5, 3],
        [1.2, 7.3],
        [5.5, 7.3],
      ].forEach(([x, y]) => S.box(x, y, 6.3, 0.3, 0.3, 1, "amber"));
      S.tree(7.6, 6.2, 1);
      S.tree(8.4, 8.2, 0.8);
    },
    contractor(S) {
      plate(S);
      S.pyr(0.6, 0.6, 0, 4, 4, 2.6, "sand");
      for (let r = 0; r < 3; r++)
        for (let c = 0; c < 3 - (r ? 1 : 0); c++)
          S.box(
            6.4 + c * 1.05,
            1 + (r % 2) * 0.5,
            r * 0.5,
            1,
            1.9,
            0.48,
            "brick",
          );
      S.box(1, 5.2, 0.55, 6.4, 2.5, 0.45, "dark");
      S.box(1, 5.2, 1, 4.4, 2.5, 1.7, "amber");
      S.box(1.15, 5.35, 2.7, 4.1, 2.2, 0.05, "sand");
      S.box(5.6, 5.2, 1, 1.8, 2.5, 1.9, "brand");
      S.box(7.35, 5.5, 1.9, 0.08, 1.9, 0.8, "glass");
      S.box(5.9, 7.65, 1.9, 1.1, 0.08, 0.8, "glass");
      [1.8, 4.2, 6.2].forEach((x) => S.box(x, 7.65, 0, 1, 0.25, 1, "dark"));
      S.pyr(8.2, 8.2, 0, 0.9, 0.9, 1.4, "amber");
      S.pyr(8.9, 6.6, 0, 0.9, 0.9, 1.4, "amber");
    },
    pm(S) {
      plate(S);
      S.box(0.6, 0.5, 0, 8.8, 0.25, 3.4, "white");
      [
        [1, 1.3, 3.6, "brand"],
        [3.2, 3.1, 3.8, "glass"],
        [2.2, 4.9, 3, "amber"],
        [5.4, 6.7, 3.6, "brand"],
      ].forEach(([x, y, w, c], i) => S.box(x, y, 0, w, 1.2, 0.7 + i * 0.05, c));
      S.box(4.6, 0.8, 0, 0.12, 8.6, 0.05, "amber");
      S.box(1.2, 0.75, 2.2, 3, 0.05, 0.25, "brand");
      S.box(1.2, 0.75, 1.6, 4.6, 0.05, 0.25, "glass");
      S.box(1.2, 0.75, 1, 2.2, 0.05, 0.25, "amber");
      S.box(7.6, 0.75, 1.1, 1.3, 0.05, 1.8, "brand");
      S.pyr(8.4, 8.4, 0, 0.9, 0.9, 1.6, "amber");
    },
  };
  root.querySelectorAll("[data-scene]").forEach((el) => {
    const S = new Scene();
    SCENES[el.dataset.scene](S);
    el.innerHTML = S.svg();
  });

  // ---------- Map: load Google Maps if reachable, otherwise keep the drawn map ----------
  (function () {
    const f = element("gmap");
    if (!f) return;
    fetch("https://maps.google.com/favicon.ico", {
      mode: "no-cors",
      cache: "no-store",
    })
      .then(() => {
        f.src = f.dataset.src;
        f.hidden = false;
      })
      .catch(() => {
        /* blocked or offline: drawn map stays visible */
      });
  })();

  // Header style, progress bar, back-to-top
  function onScroll() {
    const y = window.scrollY,
      h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("scrolled", y > 40);
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    totop.classList.toggle("show", y > 600);
  }
  listen("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  function setMenuOpen(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  }
  burger.setAttribute("aria-controls", menu.id);
  setMenuOpen(false);
  burger.addEventListener("click", () =>
    setMenuOpen(!menu.classList.contains("open")),
  );
  menu
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));

  // Active section highlighting (nav + dots)
  const sections = [...root.querySelectorAll("section[id]")];
  const navMap = {
    values: "about",
    process: "services",
    why: "projects",
    faq: "careers",
  }; // sub-sections light up parent menu item
  const spy = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id,
          menuId = navMap[id] || id;
        menu
          .querySelectorAll("a")
          .forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === "#" + menuId,
            ),
          );
        dots
          .querySelectorAll("a")
          .forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === "#" + id),
          );
        dots.classList.toggle("on-dark", e.target.hasAttribute("data-dark"));
        element("socialRail").classList.toggle(
          "on-dark",
          e.target.hasAttribute("data-dark"),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => spy.observe(s));

  // Reveal on scroll
  const rv = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          rv.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  root.querySelectorAll(".reveal").forEach((el) => rv.observe(el));

  // Counters
  const cn = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        cn.unobserve(e.target);
        const el = e.target,
          end = +el.dataset.count,
          t0 = performance.now();
        (function tick(t) {
          const p = Math.min((t - t0) / 1600, 1);
          el.innerHTML =
            Math.round(end * (1 - Math.pow(1 - p, 3))) +
            (p === 1 ? '<span class="plus">+</span>' : "");
          if (p < 1 && !disposed) requestAnimationFrame(tick);
        })(t0);
      }),
    { threshold: 0.6 },
  );
  root.querySelectorAll("[data-count]").forEach((el) => cn.observe(el));

  // ---------- Project photo viewer (with genie open/close) ----------
  const lb = element("lb"),
    lbImg = element("lbImg"),
    lbPh = element("lbPh"),
    lbThumbs = element("lbThumbs");
  let lbList = [],
    lbP = 0,
    lbI = 0,
    lbBusy = false;
  let opening = false;
  let openingCancelled = false;
  let projectFilter = "all";
  function photosOf(card) {
    const list = card.dataset.photos.split(",");
    return projectFilter === "interior" && card.dataset.interiorFrom
      ? list.slice(Number(card.dataset.interiorFrom) - 1)
      : list;
  }
  // load the current photo; resolves with the element that is showing (photo or placeholder)
  function lbLoad() {
    const card = lbList[lbP];
    const allPhotos = card.dataset.photos.split(",");
    const list = photosOf(card);
    const title = card.querySelector("h3").textContent;
    lbI = (lbI + list.length) % list.length;
    element("lbTag").textContent = card.querySelector(".tag").textContent;
    element("lbTitle").textContent = title;
    element("lbLoc").textContent = "";
    lbImg.alt = title + " — image " + (allPhotos.indexOf(list[lbI]) + 1);
    element("lbCount").textContent =
      (list.length > 1
        ? "Photo " + (lbI + 1) + " / " + list.length + "  ·  "
        : "") +
      "Project " +
      (lbP + 1) +
      " / " +
      lbList.length;
    lbThumbs.replaceChildren();
    if (list.length > 1) {
      list.forEach((src, i) => {
        const b = document.createElement("button");
        b.style.backgroundImage = 'url("' + src.replace(/\.webp$/, "-thumb.webp") + '")';
        b.className = i === lbI ? "on" : "";
        b.setAttribute("aria-label", "Show photo " + (i + 1));
        b.setAttribute("aria-pressed", String(i === lbI));
        b.onclick = () => {
          if (lbBusy) return;
          lbI = i;
          lbSwap();
        };
        lbThumbs.appendChild(b);
      });
      const selected = lbThumbs.children[lbI];
      lbThumbs.scrollLeft += selected.getBoundingClientRect().left
        - lbThumbs.getBoundingClientRect().left
        - (lbThumbs.clientWidth - selected.offsetWidth) / 2;
    }
    return new Promise((res) => {
      let timeout;
      const finish = (element) => {
        clearTimeout(timeout);
        lbImg.onload = null;
        lbImg.onerror = null;
        res(element);
      };
      const showPh = () => {
        lbImg.style.display = "none";
        lbPh.classList.add("show");
        finish(lbPh);
      };
      if (!list[lbI]) return showPh();
      lbImg.onload = () => {
        lbPh.classList.remove("show");
        lbImg.style.display = "";
        finish(lbImg);
      };
      lbImg.onerror = showPh;
      timeout = setTimeout(showPh, 3000);
      lbImg.src = list[lbI];
      if (lbImg.complete && lbImg.naturalWidth) lbImg.onload();
    });
  }
  function shown() {
    return lbPh.classList.contains("show") ? lbPh : lbImg;
  }
  // Genie: the photo pours out of (or back into) the card like the macOS genie effect
  function genie(el, from, opening) {
    const to = el.getBoundingClientRect();
    const sx = from.width / to.width,
      sy = from.height / to.height;
    const dx = from.left + from.width / 2 - (to.left + to.width / 2),
      dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const below = dy > 0;
    const pinch = (p) =>
      below
        ? `polygon(0% 0%,100% 0%,${100 - p}% 100%,${p}% 100%)`
        : `polygon(${p}% 0%,${100 - p}% 0%,100% 100%,0% 100%)`;
    const ease = (a, b, t) => a + (b - a) * t;
    let f = [
      {
        offset: 0,
        transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`,
        clipPath: pinch(0),
        opacity: 0.4,
      },
      {
        offset: 0.3,
        transform: `translate(${dx * 0.6}px,${dy * 0.55}px) scale(${ease(sx, 1, 0.25)},${ease(sy, 1, 0.75)})`,
        clipPath: pinch(40),
        opacity: 1,
      },
      {
        offset: 0.65,
        transform: `translate(${dx * 0.18}px,${dy * 0.12}px) scale(${ease(sx, 1, 0.8)},1)`,
        clipPath: pinch(14),
        opacity: 1,
      },
      {
        offset: 1,
        transform: "translate(0,0) scale(1,1)",
        clipPath: pinch(0),
        opacity: 1,
      },
    ];
    if (!opening)
      f = f
        .slice()
        .reverse()
        .map((k) => ({ ...k, offset: 1 - k.offset }));
    return el.animate(f, {
      duration: opening ? 720 : 560,
      easing: opening
        ? "cubic-bezier(.22,.8,.25,1)"
        : "cubic-bezier(.55,0,.75,.2)",
      fill: "none",
    }).finished;
  }
  async function lbOpen(card) {
    if (lbBusy) return;
    lbBusy = true;
    lbList = [...root.querySelectorAll(".proj:not(.hide)")];
    lbP = lbList.indexOf(card);
    lbI = 0;
    lb.classList.add("open", "anim");
    lockScroll();
    opening = true;
    openingCancelled = false;
    element("lbClose").focus();
    const el = await lbLoad();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (
      !disposed &&
      !openingCancelled &&
      !reduce &&
      el.getBoundingClientRect().width
    ) {
      await genie(el, card.getBoundingClientRect(), true).catch(() => {});
    }
    opening = false;
    lb.classList.remove("anim");
    lbBusy = false;
  }
  async function lbClose() {
    if (!lb.classList.contains("open")) return;
    if (opening) {
      openingCancelled = true;
      lb.classList.remove("open", "anim");
      unlockScroll();
      return;
    }
    if (lbBusy) return;
    lbBusy = true;
    const card = lbList[lbP],
      r = card.getBoundingClientRect(),
      onScreen = r.bottom > 0 && r.top < innerHeight;
    lb.classList.add("anim");
    if (onScreen && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const el = shown();
      const a = genie(el, r, false);
      el.style.opacity = "0";
      await a.catch(() => {});
    }
    lb.classList.remove("open");
    unlockScroll();
    setTimeout(() => {
      lb.classList.remove("anim");
      lbImg.style.opacity = "";
      lbPh.style.opacity = "";
      lbBusy = false;
    }, 350);
  }
  async function lbSwap() {
    lbBusy = true;
    const el = shown();
    el.style.opacity = "0";
    await new Promise((r) => setTimeout(r, 180));
    const n = await lbLoad();
    lbImg.style.opacity = "";
    lbPh.style.opacity = "";
    n.style.opacity = "1";
    lbBusy = false;
  }
  function lbStep(d) {
    if (lbBusy) return;
    const n = photosOf(lbList[lbP]).length;
    if (n > 1 && lbI + d >= 0 && lbI + d < n) {
      lbI += d;
    } else {
      lbP = (lbP + d + lbList.length) % lbList.length;
      lbI = d < 0 ? photosOf(lbList[lbP]).length - 1 : 0;
    }
    lbSwap();
  }
  root
    .querySelectorAll(".proj")
    .forEach((card) => card.addEventListener("click", () => lbOpen(card)));
  element("lbClose").onclick = lbClose;
  element("lbPrev").onclick = () => lbStep(-1);
  element("lbNext").onclick = () => lbStep(1);
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.classList.contains("lb-stage")) lbClose();
  });
  listen("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowRight") lbStep(1);
    if (e.key === "ArrowLeft") lbStep(-1);
  });
  let tx = null;
  lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), {
    passive: true,
  });
  lb.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
    tx = null;
  });

  // Project filter
  element("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]");
    if (!b) return;
    projectFilter = b.dataset.f;
    root
      .querySelectorAll("#filters button")
      .forEach((x) => {
        x.classList.toggle("on", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
    root
      .querySelectorAll(".proj")
      .forEach((card) => {
        const visible = projectFilter === "all" || card.dataset.cat.split(" ").includes(projectFilter);
        card.classList.toggle("hide", !visible);
        if (!visible) return;
        const image = card.querySelector(".ph img");
        const cover = projectFilter === "interior" && image.dataset.interiorCover
          ? image.dataset.interiorCover
          : image.dataset.cover;
        if (image.getAttribute("src") !== cover) image.setAttribute("src", cover);
        const count = photosOf(card).length;
        card.querySelector(".loc").textContent = count + (count === 1 ? " image" : " images");
      });
  });

  // FAQ accordion
  root.querySelectorAll(".qa button").forEach((btn) =>
    btn.addEventListener("click", () => {
      const qa = btn.parentElement,
        a = qa.querySelector(".a"),
        open = qa.classList.contains("open");
      root.querySelectorAll(".qa").forEach((q) => {
        q.classList.remove("open");
        q.querySelector(".a").style.maxHeight = null;
      });
      if (!open) {
        qa.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    }),
  );

  // Job cards pre-fill the form
  root.querySelectorAll(".job").forEach((j) =>
    j.addEventListener("click", () => {
      element("s").value = "Career Enquiry";
      element("m").value =
        "I would like to apply for the " + j.dataset.role + " position.";
    }),
  );

  return () => {
    disposed = true;
    controller.abort();
    timers.forEach((timer) => window.clearTimeout(timer));
    [spy, rv, cn].forEach((observer) => observer.disconnect());
    root
      .getAnimations({ subtree: true })
      .forEach((animation) => animation.cancel());
    unlockScroll();
  };
}
