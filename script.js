/* =========================================================
   MERCEDES-BENZ — SMOOTH MOTION, EVOLUTION & F1 HUD ENGINE
========================================================= */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -------------------------------------------------------
     CURATED EVOLUTION DATA (1886 to 2026)
  ------------------------------------------------------- */
  const EVOLUTION_ERAS = [
    {
      year: "1886",
      model: "1886 · Benz Patent Motorwagen",
      headline: "The birth certificate of the automobile",
      meta: "DRP Patent No. 37435 · Carl Benz · World's First Motorcar",
      kicker: "Origin Era · 1886",
      image: "assets/evo-1886.jpg",
      frameType: "light",
      description:
        "Designed by Carl Benz in 1885 and granted Imperial Patent No. 37435 in Berlin on 29 January 1886, the Benz Patent Motorwagen introduced internal combustion propulsion built from the ground up as a dedicated motor vehicle rather than a converted carriage.",
      specs: [
        { label: "Patent Date", value: "29 Jan 1886" },
        { label: "Patent No.", value: "DRP 37435" },
        { label: "Inventor", value: "Carl Benz" }
      ],
      ctaLabel: "Explore Mercedes-Benz Museum",
      ctaHref: "https://www.mercedes-benz.com/en/art-and-culture/museum/"
    },
    {
      year: "1954",
      model: '1954 · Mercedes-Benz 300 SL "Gullwing"',
      headline: "Motorsport soul, sculptural icon",
      meta: 'W 198 · "Super Light" Tubular Spaceframe · Gullwing Doors',
      kicker: "Sports Car Legend · 1954",
      image: "assets/evo-1954.jpg",
      frameType: "light",
      description:
        'Born directly from the international racing triumphs of the 1952 W 194 race car, the 1954 300 SL brought "Super Light" engineering and mechanical direct fuel injection to the road. Its signature upward opening doors made it an immortal icon of twentieth century design.',
      specs: [
        { label: "Production", value: "1954 to 1957" },
        { label: "Model Code", value: "W 198 I" },
        { label: "Signature", value: "Gullwing Spaceframe" }
      ],
      ctaLabel: "Explore Mercedes-Benz Museum",
      ctaHref: "https://www.mercedes-benz.com/en/art-and-culture/museum/"
    },
    {
      year: "1963",
      model: '1963 · Mercedes-Benz 600 "Large Mercedes"',
      headline: "Sovereign luxury without compromise",
      meta: "W 100 · Central Comfort Hydraulics & Air Suspension",
      kicker: "Flagship Prestige · 1963",
      image: "assets/evo-1963.jpg",
      frameType: "light",
      description:
        "Unveiled at the 1963 Frankfurt International Motor Show, the Mercedes-Benz 600 redefined state of the art flagship engineering. Powered by a bespoke 6.3 litre V8 with whisper quiet hydraulic power controls, it set the blueprint for ultra luxury Mercedes Maybach lineage.",
      specs: [
        { label: "Debut", value: "IAA Frankfurt 1963" },
        { label: "Model Code", value: "W 100" },
        { label: "Powertrain", value: "6.3L V8 · Air Suspension" }
      ],
      ctaLabel: "Explore Mercedes-Benz Museum",
      ctaHref: "https://www.mercedes-benz.com/en/art-and-culture/museum/"
    },
    {
      year: "1981",
      model: "1981 · Mercedes-Benz S Class (W 126)",
      headline: "Pioneering modern occupant safety",
      meta: "World's First Series Production Airbag & Belt Tensioner",
      kicker: "Safety Breakthrough · 1981",
      image: "assets/evo-1981.jpg",
      frameType: "light",
      description:
        "In 1981, the W 126 S Class became the world's first series production passenger car equipped with a driver's airbag and passenger belt tensioner. Unfolding within milliseconds during impact, it transformed automotive occupant safety across the entire global industry.",
      specs: [
        { label: "Milestone Year", value: "1981" },
        { label: "Model Series", value: "W 126 S Class" },
        { label: "Breakthrough", value: "Series Production Airbag" }
      ],
      ctaLabel: "Explore Safety Heritage",
      ctaHref: "https://www.mercedes-benz.com/en/art-and-culture/museum/"
    },
    {
      year: "2026",
      model: "2026 · Mercedes-Benz EQS Flagship Electric",
      headline: "All electric flagship of a new era",
      meta: "Up to 770 km WLTP · One Bow Aerodynamics · MBUX Hyperscreen",
      kicker: "Electric Era · 2026",
      image: "assets/evo-2026.jpg",
      frameType: "light",
      description:
        "Carrying 140 years of innovation into the zero emission era, the all electric EQS flagship fuses record setting aerodynamic efficiency with the pillar to pillar MBUX Hyperscreen, rear axle steering, and whisper quiet luxury touring up to 770 km WLTP.",
      specs: [
        { label: "WLTP Range", value: "Up to 770 km" },
        { label: "Performance", value: "333 hp / 565 Nm" },
        { label: "Cockpit", value: "MBUX Hyperscreen" }
      ],
      ctaLabel: "Explore Official EQS Page",
      ctaHref: "https://www.mercedes-benz.co.id/passengercars/models/saloon/eqs-saloon/overview.html"
    }
  ];

  const FLAGS_SVG = {
    italy:
      '<svg viewBox="0 0 36 24" width="32" height="21" aria-hidden="true"><rect width="12" height="24" fill="#009246"/><rect x="12" width="12" height="24" fill="#ffffff"/><rect x="24" width="12" height="24" fill="#ce2b37"/></svg>',
    uk:
      '<svg viewBox="0 0 36 24" width="32" height="21" aria-hidden="true"><clipPath id="uk-clip"><rect width="36" height="24"/></clipPath><g clip-path="url(#uk-clip)"><rect width="36" height="24" fill="#012169"/><path d="M0 0L36 24M36 0L0 24" stroke="#ffffff" stroke-width="5"/><path d="M0 0L36 24M36 0L0 24" stroke="#c8102e" stroke-width="2.4"/><path d="M18 0V24M0 12H36" stroke="#ffffff" stroke-width="7.5"/><path d="M18 0V24M0 12H36" stroke="#c8102e" stroke-width="4.2"/></g></svg>'
  };

  /* -------------------------------------------------------
     2026 MERCEDES AMG PETRONAS F1 DRIVER ROSTER DATA
  ------------------------------------------------------- */
  const F1_DRIVERS = [
    {
      id: "antonelli",
      name: "KIMI ANTONELLI",
      number: "12",
      nationality: "Italy",
      flagKey: "italy",
      tag: "NO. 12 · 2026 WORLD CHAMPION",
      ovr: "OVR 97",
      ovrPercent: 97,
      image: "assets/driver-antonelli-cutout.png",
      imageAlt: "Andrea Kimi Antonelli #12 full body portrait",
      trait1Label: "MACHINE",
      trait1Value: "MERCEDES AMG F1 W17 E PERFORMANCE",
      trait2Label: "SIGNATURE ACHIEVEMENT",
      trait2Value: "YOUNGEST WORLD CHAMPION IN F1 HISTORY (20 YRS)",
      tabs: {
        performance: [
          { label: "RACE PACE", value: "98 / 100", percent: 98 },
          { label: "QUALIFYING SPEED", value: "96 / 100", percent: 96 },
          { label: "CONSISTENCY (3.3 AVG FINISH)", value: "97 / 100", percent: 97 }
        ],
        season: [
          { label: "2026 CHAMPIONSHIP POINTS", value: "442 PTS · P1", percent: 96 },
          { label: "2026 GRAND PRIX WINS", value: "10 VICTORIES", percent: 92 },
          { label: "2026 PODIUM FINISHES", value: "18 PODIUMS", percent: 94 }
        ],
        career: [
          { label: "CAREER GRAND PRIX STARTS", value: "47 STARTS", percent: 52 },
          { label: "CAREER PODIUMS / WINS", value: "21 PODIUMS · 10 WINS", percent: 84 },
          { label: "CAREER F1 POINTS", value: "592 PTS · BOLOGNA", percent: 78 }
        ]
      }
    },
    {
      id: "russell",
      name: "GEORGE RUSSELL",
      number: "63",
      nationality: "United Kingdom",
      flagKey: "uk",
      tag: "NO. 63 · 2026 WDC P3",
      ovr: "OVR 94",
      ovrPercent: 94,
      image: "assets/driver-russell-cutout.png",
      imageAlt: "George Russell #63 full body portrait",
      trait1Label: "MACHINE",
      trait1Value: "MERCEDES AMG F1 W17 E PERFORMANCE",
      trait2Label: "SIGNATURE ACHIEVEMENT",
      trait2Value: "8× GP WINNER · 14× POLE SITTER · 2026 AUS/AUT/AZE WINNER",
      tabs: {
        performance: [
          { label: "QUALIFYING EXECUTION", value: "96 / 100", percent: 96 },
          { label: "RACECRAFT & DEFENCE", value: "94 / 100", percent: 94 },
          { label: "TYRE & STRATEGY IQ", value: "93 / 100", percent: 93 }
        ],
        season: [
          { label: "2026 CHAMPIONSHIP POINTS", value: "294 PTS · P3", percent: 76 },
          { label: "2026 GRAND PRIX WINS", value: "3 WINS · 3 SPRINTS", percent: 70 },
          { label: "2026 POLE POSITIONS", value: "6 POLES · 9 PODIUMS", percent: 82 }
        ],
        career: [
          { label: "CAREER GRAND PRIX STARTS", value: "175 STARTS", percent: 94 },
          { label: "CAREER PODIUMS / WINS", value: "33 PODIUMS · 8 WINS", percent: 88 },
          { label: "CAREER F1 POINTS", value: "1,327 PTS · KING'S LYNN", percent: 95 }
        ]
      }
    }
  ];

  const SEARCH_INDEX = [
    { title: "Story · Heritage & Brand World", meta: "Video hero overview & divisions (EQ, AMG, Maybach)", badge: "Section", target: "#story" },
    { title: "Mercedes-Benz Museum Stuttgart", meta: "9 exhibition levels, 1,500+ exhibits since 1886", badge: "Museum", target: "#museum" },
    { title: "1886 · Benz Patent Motorwagen", meta: "Evolution 01 · World's first patented automobile", badge: "Evolution", evoIndex: 0, target: "#evolution" },
    { title: '1954 · Mercedes-Benz 300 SL "Gullwing"', meta: "Evolution 02 · Iconic W 198 sports car", badge: "Evolution", evoIndex: 1, target: "#evolution" },
    { title: '1963 · Mercedes-Benz 600 "Large Mercedes"', meta: "Evolution 03 · Sovereign luxury flagship W 100", badge: "Evolution", evoIndex: 2, target: "#evolution" },
    { title: "1981 · Mercedes-Benz S Class (W 126)", meta: "Evolution 04 · First series production airbag", badge: "Evolution", evoIndex: 3, target: "#evolution" },
    { title: "2026 · Mercedes-Benz EQS Flagship Electric", meta: "Evolution 05 · Up to 770 km WLTP electric flagship", badge: "Evolution", evoIndex: 4, target: "#evolution" },
    { title: "F1 Championship Record (9 WCC · 10 WDC)", meta: "144 Grand Prix Wins · 156 Poles · 337 Podiums", badge: "AMG F1", target: "#f1-records" },
    { title: "#12 Andrea Kimi Antonelli · 2026 World Champion", meta: "442 pts · 10 wins · Youngest F1 champion in history", badge: "Driver", driverIndex: 0, target: "#drivers" },
    { title: "#63 George Russell · Mercedes AMG F1 Driver", meta: "294 pts (P3) · 8 career wins · 14 career poles", badge: "Driver", driverIndex: 1, target: "#drivers" },
    { title: "Journal & News (2026 Season)", meta: "Antonelli's title, W17 9th Constructors' crown & Kuala Lumpur", badge: "Journal", target: "#journal" },
    { title: "Our Partners (2026 Roster)", meta: "PETRONAS, INEOS, Microsoft, CrowdStrike, adidas, SAP, Stripe, Vercel & more", badge: "Partners", target: "#partners" },
    { title: "Testimonials · Voices of the Star", meta: "Ola Källenius, Andrea Kimi Antonelli & Lewis Hamilton", badge: "Voices", target: "#testimonials" }
  ];

  /* -------------------------------------------------------
     PRELOAD KEY INTERACTIVE ASSETS FOR ZERO-FLICKER SWITCHING
  ------------------------------------------------------- */
  const preloadQueue = [
    ...F1_DRIVERS.map((d) => d.image),
    ...EVOLUTION_ERAS.map((e) => e.image)
  ];
  const schedulePreload = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 300));
  schedulePreload(() => {
    preloadQueue.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  });

  /* -------------------------------------------------------
     SILKY QUINTIC EASE-OUT ANCHOR SCROLLING
  ------------------------------------------------------- */
  let scrollAnimFrame = null;

  function cancelSmoothScroll() {
    if (scrollAnimFrame !== null) {
      cancelAnimationFrame(scrollAnimFrame);
      scrollAnimFrame = null;
    }
  }

  window.addEventListener("wheel", cancelSmoothScroll, { passive: true });
  window.addEventListener("touchstart", cancelSmoothScroll, { passive: true });

  function smoothScrollTo(targetEl) {
    if (!targetEl) return;
    const headerHeight = document.getElementById("site-header")?.offsetHeight || 76;
    const targetY =
      targetEl.id === "story"
        ? 0
        : Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerHeight);

    if (prefersReducedMotion) {
      window.scrollTo(0, targetY);
      return;
    }

    cancelSmoothScroll();
    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2) return;

    const duration = Math.min(920, Math.max(520, Math.abs(distance) * 0.42));
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      window.scrollTo(0, startY + distance * eased);
      if (t < 1) {
        scrollAnimFrame = requestAnimationFrame(step);
      } else {
        scrollAnimFrame = null;
      }
    }
    scrollAnimFrame = requestAnimationFrame(step);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const targetEl = document.querySelector(hash);
      if (!targetEl) return;
      e.preventDefault();
      smoothScrollTo(targetEl);
    });
  });

  /* -------------------------------------------------------
     UNIFIED rAF SCROLL ENGINE (HEADER, PROGRESS BAR & PARALLAX)
  ------------------------------------------------------- */
  const header = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const heroSection = document.getElementById("story");
  const heroVideo = document.getElementById("hero-video");
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-nav]"));
  const spySections = ["story", "museum", "evolution", "f1", "journal"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let scrollTicking = false;

  function applyScrollVisuals() {
    scrollTicking = false;
    const sy = window.scrollY;

    if (header) {
      header.classList.toggle("is-scrolled", sy > 18);
    }

    if (scrollProgress) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, sy / maxScroll));
      scrollProgress.style.transform = `scaleX(${pct})`;
    }

    if (!prefersReducedMotion && heroVideo && heroSection && window.innerWidth > 680) {
      const heroH = heroSection.offsetHeight || 800;
      if (sy <= heroH) {
        const shift = sy * 0.16;
        heroVideo.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
      }
    }

    const scrollPos = sy + 160;
    let activeId = "story";
    for (const sec of spySections) {
      if (scrollPos >= sec.offsetTop) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === activeId);
    });
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(applyScrollVisuals);
    }
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  applyScrollVisuals();

  /* Load desktop hero video only on >680px viewports & auto-pause offscreen for 60-120fps scrolling */
  let heroVideoLoaded = false;

  function ensureDesktopHeroVideo() {
    if (!heroVideo || heroVideoLoaded || window.innerWidth <= 680) return;
    const src = heroVideo.dataset.src;
    if (!src) return;
    heroVideo.src = src;
    heroVideo.load();
    heroVideoLoaded = true;
    heroVideo.play().catch(() => {});
  }

  ensureDesktopHeroVideo();
  window.addEventListener("resize", ensureDesktopHeroVideo, { passive: true });

  if (heroVideo && heroSection && "IntersectionObserver" in window) {
    const videoVisibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (window.innerWidth <= 680) {
            if (!heroVideo.paused) heroVideo.pause();
            return;
          }
          ensureDesktopHeroVideo();
          if (entry.isIntersecting) {
            heroVideo.play().catch(() => {});
          } else {
            heroVideo.pause();
          }
        });
      },
      { threshold: 0.05 }
    );
    videoVisibilityObserver.observe(heroSection);
  }

  /* -------------------------------------------------------
     MOBILE DRAWER NAVIGATION (SMOOTH BACKDROP FADE)
  ------------------------------------------------------- */
  const openDrawerBtn = document.getElementById("open-drawer");
  const closeDrawerBtn = document.getElementById("close-drawer");
  const drawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerLinks = document.querySelectorAll(".drawer-link");
  const drawerSearchBtn = document.getElementById("drawer-search-btn");
  let drawerHideTimer = null;

  function setDrawerOpen(isOpen) {
    if (!drawer || !drawerBackdrop || !openDrawerBtn) return;
    window.clearTimeout(drawerHideTimer);
    if (isOpen) {
      drawerBackdrop.hidden = false;
      requestAnimationFrame(() => {
        drawerBackdrop.classList.add("is-open");
        drawer.classList.add("is-open");
      });
    } else {
      drawerBackdrop.classList.remove("is-open");
      drawer.classList.remove("is-open");
      drawerHideTimer = window.setTimeout(() => {
        drawerBackdrop.hidden = true;
      }, 390);
    }
    drawer.setAttribute("aria-hidden", String(!isOpen));
    openDrawerBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("no-scroll", isOpen);
  }

  openDrawerBtn?.addEventListener("click", () => setDrawerOpen(true));
  closeDrawerBtn?.addEventListener("click", () => setDrawerOpen(false));
  drawerBackdrop?.addEventListener("click", () => setDrawerOpen(false));
  drawerLinks.forEach((link) => link.addEventListener("click", () => setDrawerOpen(false)));

  drawerSearchBtn?.addEventListener("click", () => {
    setDrawerOpen(false);
    openModal("search-modal");
    setTimeout(() => searchInput?.focus(), 80);
  });

  /* -------------------------------------------------------
     EVOLUTION DRAG CAROUSEL (LERP CURSOR + VELOCITY + RUBBER-BAND)
  ------------------------------------------------------- */
  const evoStage = document.getElementById("evo-stage");
  const evoTrack = document.getElementById("evo-track");
  const evoSlides = Array.from(document.querySelectorAll(".evo-slide"));
  const evoWatermark = document.getElementById("evo-watermark");
  const evoCopy = document.getElementById("evo-copy");
  const evoModel = document.getElementById("evo-model");
  const evoHeadline = document.getElementById("evolution-heading");
  const evoMeta = document.getElementById("evo-meta");
  const evoCounter = document.getElementById("evo-counter");
  const evoDiscoverBtn = document.getElementById("evo-discover-btn");
  const evoPrevBtn = document.getElementById("evo-prev");
  const evoNextBtn = document.getElementById("evo-next");
  const evoEraPills = Array.from(document.querySelectorAll(".evo-era-pill"));
  const evoBars = Array.from(document.querySelectorAll(".evo-bar"));
  const dragCursor = document.getElementById("evo-drag-cursor");

  let evoIndex = 0;
  let evoDragActive = false;
  let evoStartX = 0;
  let evoStartTime = 0;
  let evoCurrentOffset = 0;
  let evoDraggedDistance = 0;
  let evoTextTimer = null;

  function getEvoTargetOffset(index) {
    if (!evoStage || !evoSlides[index]) return 0;
    const stageWidth = evoStage.clientWidth;
    const slide = evoSlides[index];
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    return stageWidth / 2 - slideCenter;
  }

  function setEvoSlide(index, animateText = true) {
    const total = EVOLUTION_ERAS.length;
    const nextIdx = ((index % total) + total) % total;
    const changed = nextIdx !== evoIndex;
    evoIndex = nextIdx;

    if (evoTrack) {
      evoCurrentOffset = getEvoTargetOffset(evoIndex);
      evoTrack.style.transform = `translate3d(${evoCurrentOffset}px, 0, 0)`;
    }

    evoSlides.forEach((slide, idx) => {
      slide.classList.toggle("is-active", idx === evoIndex);
    });

    evoEraPills.forEach((pill, idx) => {
      const active = idx === evoIndex;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });

    evoBars.forEach((bar, idx) => {
      bar.classList.toggle("is-active", idx === evoIndex);
    });

    if (evoCounter) {
      evoCounter.textContent = `${String(evoIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }

    const era = EVOLUTION_ERAS[evoIndex];
    const applyCopy = () => {
      if (evoWatermark) evoWatermark.textContent = era.year;
      if (evoModel) evoModel.textContent = era.model;
      if (evoHeadline) evoHeadline.textContent = era.headline;
      if (evoMeta) evoMeta.textContent = era.meta;
      evoCopy?.classList.remove("is-switching");
      evoWatermark?.classList.remove("is-switching");
    };

    window.clearTimeout(evoTextTimer);
    if (changed && animateText && !prefersReducedMotion) {
      evoCopy?.classList.add("is-switching");
      evoWatermark?.classList.add("is-switching");
      evoTextTimer = window.setTimeout(applyCopy, 150);
    } else {
      applyCopy();
    }
  }

  evoPrevBtn?.addEventListener("click", () => setEvoSlide(evoIndex - 1));
  evoNextBtn?.addEventListener("click", () => setEvoSlide(evoIndex + 1));

  [...evoEraPills, ...evoBars].forEach((btn) => {
    btn.addEventListener("click", () => setEvoSlide(Number(btn.dataset.evoIndex || 0)));
  });

  evoSlides.forEach((slide, idx) => {
    slide.addEventListener("click", () => {
      if (Math.abs(evoDraggedDistance) < 10 && idx !== evoIndex) {
        setEvoSlide(idx);
      }
    });
  });

  document.querySelectorAll("[data-jump-evo]").forEach((el) => {
    el.addEventListener("click", () => {
      const targetIdx = Number(el.dataset.jumpEvo || 0);
      setEvoSlide(targetIdx);
    });
  });

  evoDiscoverBtn?.addEventListener("click", () => {
    showDetail(EVOLUTION_ERAS[evoIndex]);
  });

  /* GPU Lerp Floating Drag Cursor & Velocity-Aware Dragging */
  let cursorHovering = false;
  let cursorTargetX = 0;
  let cursorTargetY = 0;
  let cursorCurrX = 0;
  let cursorCurrY = 0;
  let cursorScale = 0.78;
  let cursorTargetScale = 0.78;
  let cursorRaf = null;

  function animateDragCursor() {
    if (!dragCursor) return;
    cursorCurrX += (cursorTargetX - cursorCurrX) * 0.2;
    cursorCurrY += (cursorTargetY - cursorCurrY) * 0.2;
    cursorScale += (cursorTargetScale - cursorScale) * 0.22;
    dragCursor.style.transform = `translate3d(${cursorCurrX.toFixed(1)}px, ${cursorCurrY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${cursorScale.toFixed(3)})`;

    const stillMoving =
      cursorHovering ||
      Math.abs(cursorTargetX - cursorCurrX) > 0.3 ||
      Math.abs(cursorTargetY - cursorCurrY) > 0.3 ||
      Math.abs(cursorTargetScale - cursorScale) > 0.01;

    if (stillMoving) {
      cursorRaf = requestAnimationFrame(animateDragCursor);
    } else {
      cursorRaf = null;
    }
  }

  function startCursorLoop() {
    if (cursorRaf === null && !prefersReducedMotion) {
      cursorRaf = requestAnimationFrame(animateDragCursor);
    }
  }

  if (evoStage && evoTrack) {
    evoStage.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || !dragCursor) return;
      cursorHovering = true;
      cursorTargetX = e.clientX;
      cursorTargetY = e.clientY;
      cursorCurrX = e.clientX;
      cursorCurrY = e.clientY;
      cursorTargetScale = 1;
      dragCursor.classList.add("is-visible");
      startCursorLoop();
    });

    evoStage.addEventListener("pointerleave", () => {
      cursorHovering = false;
      cursorTargetScale = 0.78;
      dragCursor?.classList.remove("is-visible", "is-pressed");
    });

    evoStage.addEventListener("pointermove", (e) => {
      if (dragCursor && e.pointerType === "mouse") {
        cursorTargetX = e.clientX;
        cursorTargetY = e.clientY;
        startCursorLoop();
      }
      if (!evoDragActive) return;
      let dx = e.clientX - evoStartX;
      evoDraggedDistance = dx;

      // Subtle elastic rubber-band resistance at first & last slides
      if ((evoIndex === 0 && dx > 0) || (evoIndex === EVOLUTION_ERAS.length - 1 && dx < 0)) {
        dx *= 0.28;
      }
      evoTrack.style.transform = `translate3d(${evoCurrentOffset + dx}px, 0, 0)`;
    });

    evoStage.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      evoDragActive = true;
      evoStartX = e.clientX;
      evoStartTime = performance.now();
      evoDraggedDistance = 0;
      evoStage.classList.add("is-dragging");
      evoTrack.classList.add("is-dragging");
      cursorTargetScale = 0.85;
      dragCursor?.classList.add("is-pressed");
      evoStage.setPointerCapture?.(e.pointerId);
    });

    const endEvoDrag = (e) => {
      if (!evoDragActive) return;
      evoDragActive = false;
      evoStage.classList.remove("is-dragging");
      evoTrack.classList.remove("is-dragging");
      cursorTargetScale = cursorHovering ? 1 : 0.78;
      dragCursor?.classList.remove("is-pressed");
      if (e?.pointerId !== undefined) {
        try {
          evoStage.releasePointerCapture(e.pointerId);
        } catch (_) {}
      }

      const elapsed = Math.max(1, performance.now() - evoStartTime);
      const velocity = Math.abs(evoDraggedDistance) / elapsed;
      const shouldAdvance = Math.abs(evoDraggedDistance) > 58 || (velocity > 0.35 && Math.abs(evoDraggedDistance) > 24);

      if (shouldAdvance && evoDraggedDistance < 0 && evoIndex < EVOLUTION_ERAS.length - 1) {
        setEvoSlide(evoIndex + 1);
      } else if (shouldAdvance && evoDraggedDistance > 0 && evoIndex > 0) {
        setEvoSlide(evoIndex - 1);
      } else {
        setEvoSlide(evoIndex, false);
      }
    };

    evoStage.addEventListener("pointerup", endEvoDrag);
    evoStage.addEventListener("pointercancel", endEvoDrag);
  }

  window.addEventListener("resize", () => setEvoSlide(evoIndex, false), { passive: true });
  requestAnimationFrame(() => setEvoSlide(0, false));

  /* -------------------------------------------------------
     F1 CHAMPIONSHIP COUNT-UP ANIMATION
  ------------------------------------------------------- */
  const recordNumbers = document.querySelectorAll(".record-number[data-count]");
  if (recordNumbers.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const countObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count || 0);
          const duration = 1100;
          const start = performance.now();

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = String(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = String(target);
            }
          };
          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    recordNumbers.forEach((el) => countObserver.observe(el));
  }

  /* -------------------------------------------------------
     GAME-STYLE F1 DRIVER SELECTOR HUD (DIRECTIONAL TRANSITIONS)
  ------------------------------------------------------- */
  const driverFigureWrap = document.getElementById("driver-figure-wrap");
  const driverImage = document.getElementById("driver-image");
  const driverFlag = document.getElementById("driver-flag");
  const driverGhostNum = document.getElementById("driver-ghost-num");
  const driverName = document.getElementById("driver-name");
  const driverTag = document.getElementById("driver-tag");
  const driverOvr = document.getElementById("driver-ovr");
  const driverOvrBar = document.getElementById("driver-ovr-bar");
  const driverBarsEl = document.getElementById("driver-bars");
  const driverTrait1Label = document.getElementById("driver-trait-1-label");
  const driverTrait1Value = document.getElementById("driver-trait-1-value");
  const driverTrait2Label = document.getElementById("driver-trait-2-label");
  const driverTrait2Value = document.getElementById("driver-trait-2-value");
  const driverCounter = document.getElementById("driver-counter");
  const driverPrevBtn = document.getElementById("driver-prev");
  const driverNextBtn = document.getElementById("driver-next");
  const driverTabBtns = Array.from(document.querySelectorAll(".driver-tab[data-driver-tab]"));

  let activeDriverIndex = 0;
  let activeDriverTab = "performance";
  let driverSwitchTimer = null;

  function renderDriverBars(driver, tabKey) {
    if (!driverBarsEl) return;
    const rows = driver.tabs[tabKey] || driver.tabs.performance;
    driverBarsEl.innerHTML = rows
      .map(
        (row, idx) => `
          <div class="stat-bar-row">
            <div class="stat-bar-head">
              <span class="stat-bar-name">${row.label}</span>
              <span class="stat-bar-val">${row.value}</span>
            </div>
            <div class="stat-bar-track">
              <div class="stat-bar-fill" style="--bar-delay: ${idx * 85}ms;" data-target-width="${row.percent}%"></div>
            </div>
          </div>
        `
      )
      .join("");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        driverBarsEl.querySelectorAll(".stat-bar-fill").forEach((bar) => {
          bar.style.width = bar.dataset.targetWidth || "0%";
        });
      });
    });
  }

  function renderDriver(index, animateSwitch = true, direction = "next") {
    const total = F1_DRIVERS.length;
    activeDriverIndex = ((index % total) + total) % total;
    const driver = F1_DRIVERS[activeDriverIndex];

    const applyDriverData = () => {
      if (driverImage) {
        driverImage.src = driver.image;
        driverImage.alt = driver.imageAlt;
      }
      if (driverFlag) {
        driverFlag.innerHTML = FLAGS_SVG[driver.flagKey] || "";
        driverFlag.title = driver.nationality;
        driverFlag.setAttribute("aria-label", driver.nationality);
      }
      if (driverGhostNum) driverGhostNum.textContent = driver.number;
      if (driverName) driverName.textContent = driver.name;
      if (driverTag) driverTag.textContent = driver.tag;
      if (driverOvr) driverOvr.textContent = driver.ovr;
      if (driverOvrBar) driverOvrBar.style.width = `${driver.ovrPercent}%`;
      if (driverTrait1Label) driverTrait1Label.textContent = driver.trait1Label;
      if (driverTrait1Value) driverTrait1Value.textContent = driver.trait1Value;
      if (driverTrait2Label) driverTrait2Label.textContent = driver.trait2Label;
      if (driverTrait2Value) driverTrait2Value.textContent = driver.trait2Value;
      if (driverCounter) {
        driverCounter.textContent = `${String(activeDriverIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      }
      renderDriverBars(driver, activeDriverTab);
      driverFigureWrap?.classList.remove("is-switching-next", "is-switching-prev");
      driverGhostNum?.classList.remove("is-switching");
    };

    window.clearTimeout(driverSwitchTimer);
    if (animateSwitch && driverFigureWrap && !prefersReducedMotion) {
      const cls = direction === "prev" ? "is-switching-prev" : "is-switching-next";
      driverFigureWrap.classList.add(cls);
      driverGhostNum?.classList.add("is-switching");
      driverSwitchTimer = window.setTimeout(applyDriverData, 180);
    } else {
      applyDriverData();
    }
  }

  driverPrevBtn?.addEventListener("click", () => renderDriver(activeDriverIndex - 1, true, "prev"));
  driverNextBtn?.addEventListener("click", () => renderDriver(activeDriverIndex + 1, true, "next"));

  driverTabBtns.forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      activeDriverTab = tabBtn.dataset.driverTab || "performance";
      driverTabBtns.forEach((btn) => {
        const active = btn === tabBtn;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      renderDriverBars(F1_DRIVERS[activeDriverIndex], activeDriverTab);
    });
  });

  renderDriver(0, false);

  /* -------------------------------------------------------
     SMOOTH ANIMATED MODAL HELPERS (SEARCH & EVOLUTION DETAILS)
  ------------------------------------------------------- */
  let lastFocusedEl = null;
  const modalHideTimers = new Map();

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    window.clearTimeout(modalHideTimers.get(modalId));
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
    });
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    const timer = window.setTimeout(() => {
      modal.hidden = true;
    }, prefersReducedMotion ? 0 : 280);
    modalHideTimers.set(modalId, timer);
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });

  /* Detail Modal */
  const detailMediaWrap = document.querySelector(".detail-media-wrap");
  const detailImg = document.getElementById("detail-image");
  const detailBadge = document.getElementById("detail-badge");
  const detailKicker = document.getElementById("detail-kicker");
  const detailTitle = document.getElementById("detail-modal-title");
  const detailDesc = document.getElementById("detail-desc");
  const detailSpecs = document.getElementById("detail-specs");
  const detailCta = document.getElementById("detail-cta");

  function showDetail(item) {
    if (!item) return;
    detailMediaWrap?.classList.toggle("is-vehicle", item.frameType === "vehicle");
    detailMediaWrap?.classList.toggle("is-light", item.frameType === "light");
    if (detailImg) {
      detailImg.src = item.image;
      detailImg.alt = item.model;
    }
    if (detailBadge) detailBadge.textContent = item.year;
    if (detailKicker) detailKicker.textContent = item.kicker;
    if (detailTitle) detailTitle.textContent = item.model;
    if (detailDesc) detailDesc.textContent = item.description;
    if (detailSpecs) {
      detailSpecs.innerHTML = item.specs
        .map(
          (spec) =>
            `<div class="detail-spec-item"><dt>${spec.label}</dt><dd>${spec.value}</dd></div>`
        )
        .join("");
    }
    if (detailCta) {
      detailCta.href = item.ctaHref;
      detailCta.firstChild.textContent = `${item.ctaLabel} `;
    }
    openModal("detail-modal");
  }

  /* -------------------------------------------------------
     INTERACTIVE SEARCH OVERLAY (LIVE FILTER + CLICK + ENTER)
  ------------------------------------------------------- */
  const openSearchBtn = document.getElementById("open-search");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  const searchResults = document.getElementById("search-results");
  let currentMatches = [];

  function navigateSearchItem(item) {
    if (!item) return;
    closeModal("search-modal");
    if (typeof item.evoIndex === "number") {
      setEvoSlide(item.evoIndex);
    }
    if (typeof item.driverIndex === "number") {
      renderDriver(item.driverIndex);
    }
    if (item.target) {
      const targetEl = document.querySelector(item.target);
      if (targetEl) {
        window.setTimeout(() => smoothScrollTo(targetEl), 120);
      }
    }
  }

  function renderSearchResults(query = "") {
    if (!searchResults) return;
    const normalized = query.trim().toLowerCase();
    if (searchClear) {
      searchClear.hidden = normalized.length === 0;
    }

    const matches = normalized
      ? SEARCH_INDEX.filter(
          (item) =>
            item.title.toLowerCase().includes(normalized) ||
            item.meta.toLowerCase().includes(normalized) ||
            item.badge.toLowerCase().includes(normalized)
        )
      : SEARCH_INDEX.slice(0, 7);

    currentMatches = matches;

    if (matches.length === 0) {
      searchResults.innerHTML =
        '<p class="search-empty">No matching results found. Try searching for "1886", "300 SL", "Antonelli", "Russell", or "F1".</p>';
      return;
    }

    searchResults.innerHTML = "";
    matches.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";
      btn.innerHTML = `
        <span>
          <span class="search-result-title">${item.title}</span>
          <span class="search-result-meta">${item.meta}</span>
        </span>
        <span class="search-result-badge">${item.badge}</span>
      `;
      btn.addEventListener("click", () => navigateSearchItem(item));
      searchResults.appendChild(btn);
    });
  }

  openSearchBtn?.addEventListener("click", () => {
    renderSearchResults(searchInput?.value || "");
    openModal("search-modal");
    setTimeout(() => searchInput?.focus(), 80);
  });

  searchInput?.addEventListener("input", (e) => {
    renderSearchResults(e.target.value);
  });

  searchClear?.addEventListener("click", () => {
    if (!searchInput) return;
    searchInput.value = "";
    renderSearchResults("");
    searchInput.focus();
  });

  searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (currentMatches.length > 0) {
      navigateSearchItem(currentMatches[0]);
    }
  });

  /* Global Keyboard Shortcuts */
  document.addEventListener("keydown", (e) => {
    const typing =
      document.activeElement?.tagName === "INPUT" ||
      document.activeElement?.tagName === "TEXTAREA";

    if (e.key === "Escape") {
      closeModal("search-modal");
      closeModal("detail-modal");
      setDrawerOpen(false);
    } else if (e.key === "/" && !typing) {
      e.preventDefault();
      renderSearchResults("");
      openModal("search-modal");
      setTimeout(() => searchInput?.focus(), 80);
    } else if (!typing && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const evoRect = evoStage?.getBoundingClientRect();
      if (evoRect && evoRect.top < window.innerHeight * 0.75 && evoRect.bottom > window.innerHeight * 0.25) {
        setEvoSlide(e.key === "ArrowRight" ? evoIndex + 1 : evoIndex - 1);
      }
    }
  });

  /* -------------------------------------------------------
     TESTIMONIALS CAROUSEL (AUTOPLAY, BUTTONS, DOTS, SWIPE)
  ------------------------------------------------------- */
  const carousel = document.getElementById("testimonial-carousel");
  const track = document.getElementById("carousel-track");
  const slides = Array.from(document.querySelectorAll(".testimonial-slide"));
  const dots = Array.from(document.querySelectorAll(".carousel-dot"));
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const testimonialCounter = document.getElementById("testimonial-counter");

  let currentSlide = 0;
  let autoTimer = null;

  function goToSlide(index) {
    if (!track || slides.length === 0) return;
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = `translate3d(-${currentSlide * 100}%, 0, 0)`;

    slides.forEach((slide, idx) => {
      const active = idx === currentSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    dots.forEach((dot, idx) => {
      const active = idx === currentSlide;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });

    if (testimonialCounter) {
      testimonialCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    autoTimer = window.setInterval(() => goToSlide(currentSlide + 1), 6500);
  }

  function stopAutoplay() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  prevBtn?.addEventListener("click", () => {
    goToSlide(currentSlide - 1);
    startAutoplay();
  });

  nextBtn?.addEventListener("click", () => {
    goToSlide(currentSlide + 1);
    startAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.slide || 0));
      startAutoplay();
    });
  });

  carousel?.addEventListener("mouseenter", stopAutoplay);
  carousel?.addEventListener("mouseleave", startAutoplay);

  let touchStartX = 0;
  carousel?.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  carousel?.addEventListener(
    "touchend",
    (e) => {
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) > 45) {
        goToSlide(deltaX > 0 ? currentSlide - 1 : currentSlide + 1);
        startAutoplay();
      }
    },
    { passive: true }
  );

  goToSlide(0);
  startAutoplay();

  /* -------------------------------------------------------
     SCROLL REVEAL INTERSECTION OBSERVER (CLEAN GPU CLEANUP)
  ------------------------------------------------------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add("is-visible");
            el.addEventListener(
              "transitionend",
              () => el.classList.add("is-settled"),
              { once: true }
            );
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible", "is-settled"));
  }
})();
