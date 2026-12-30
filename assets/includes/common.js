/* ============================================================
   MANTHARI — SHARED GLOBAL UI SCRIPT
   Powers sticky navbar, scroll progress bar, mobile nav close,
   and floating back-to-top button across ALL website pages.
   ============================================================ */
(function () {
  "use strict";

  const navbar = document.querySelector(".navbar.m-navbar");
  const progressBar = document.getElementById("scrollProgress");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const scrollTopRing = document.getElementById("scrollTopProgress");
  const ringCircumference = 2 * Math.PI * 23;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Initialize Lenis silky inertia smooth scrolling (matches lxtrendship.com feel)
  let lenis = null;
  if (typeof Lenis !== "undefined" && !prefersReduced) {
    lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5
    });
    window.manthariLenis = lenis;

    function lenisRaf(time) {
      lenis.raf(time);
      window.requestAnimationFrame(lenisRaf);
    }
    window.requestAnimationFrame(lenisRaf);

    // Smoothly handle in-page anchor links through Lenis
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        const id = anchor.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: 0, duration: 1.15 });
        }
      });
    });
  }

  let ticking = false;

  function updateScrollUI() {
    if (ticking) return;
    ticking = true;

    window.requestAnimationFrame(function () {
      const scrollY = window.scrollY || window.pageYOffset;

      if (navbar) {
        navbar.classList.toggle("is-scrolled", scrollY > 40);
      }

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (progressBar) {
        progressBar.style.width = (ratio * 100).toFixed(2) + "%";
      }

      if (scrollTopBtn) {
        scrollTopBtn.classList.toggle("is-visible", scrollY > 300);
      }

      if (scrollTopRing) {
        scrollTopRing.style.strokeDashoffset = (ringCircumference * (1 - ratio)).toFixed(2);
      }

      ticking = false;
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function () {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.25 });
      } else {
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? "auto" : "smooth"
        });
      }
    });
  }

  // Close mobile navbar collapse smoothly after clicking a link
  const navCollapse = document.getElementById("navbarSupportedContent");
  if (navCollapse) {
    navCollapse.querySelectorAll("a.nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (navCollapse.classList.contains("show") && typeof bootstrap !== "undefined") {
          const instance = bootstrap.Collapse.getInstance(navCollapse);
          if (instance) instance.hide();
        }
      });
    });
  }

  // Common Architectural Woven Silk Loader (all pages except index.php)
  const loader = document.getElementById("manthariLoader");
  if (loader) {
    const loaderPercent = document.getElementById("mLoaderPercent");
    const loaderSub = document.getElementById("mLoaderSub");
    const canvas = document.getElementById("mLoaderCanvas");
    const statusSteps = [
      { at: 0, text: "Combing long-staple cotton" },
      { at: 32, text: "Tensioning golden warp threads" },
      { at: 66, text: "Inspecting weave density" },
      { at: 96, text: "Ready to explore" }
    ];

    let cw = 0;
    let ch = 0;
    const ctx = canvas && !prefersReduced ? canvas.getContext("2d") : null;
    const motes = [];

    function resizeCanvas() {
      if (!ctx || !canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = window.innerWidth;
      ch = window.innerHeight;
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    if (ctx) {
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas, { passive: true });
      for (let i = 0; i < 36; i++) {
        motes.push({
          x: Math.random() * cw,
          y: Math.random() * ch,
          r: 0.9 + Math.random() * 1.9,
          vy: -0.25 - Math.random() * 0.55,
          vx: (Math.random() - 0.5) * 0.25,
          a: 0.16 + Math.random() * 0.34
        });
      }
    }

    function drawWeave(timeSec, pct) {
      if (!ctx) return;
      ctx.clearRect(0, 0, cw, ch);

      const waveAmp = (1 - pct * 0.0065) * 26;
      const threadCount = cw < 640 ? 14 : 26;

      // Flowing curved golden silk warp threads across full viewport
      for (let i = 0; i < threadCount; i++) {
        const xBase = (cw / (threadCount + 1)) * (i + 1);
        const phase = i * 0.42 + timeSec * 1.35;
        ctx.beginPath();
        ctx.strokeStyle = i % 5 === 0
          ? "rgba(226, 197, 152, 0.18)"
          : "rgba(194, 150, 90, 0.075)";
        ctx.lineWidth = i % 5 === 0 ? 1.15 : 0.75;

        const steps = 16;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const y = t * ch;
          const curve = Math.sin(t * Math.PI * 2 + phase) * waveAmp * Math.sin(t * Math.PI);
          const x = xBase + curve;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 3 sweeping horizontal silk weft ribbons
      for (let j = 0; j < 3; j++) {
        const yBase = ch * (0.24 + j * 0.26);
        ctx.beginPath();
        ctx.strokeStyle = j === 1
          ? "rgba(226, 197, 152, 0.14)"
          : "rgba(194, 150, 90, 0.06)";
        ctx.lineWidth = j === 1 ? 1.2 : 0.8;
        for (let x = 0; x <= cw; x += 28) {
          const y = yBase + Math.sin(x * 0.0045 + timeSec * (1.2 + j * 0.25) + j) * (14 + waveAmp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Floating warm gold dust motes
      for (let m = 0; m < motes.length; m++) {
        const p = motes[m];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -6) {
          p.y = ch + 6;
          p.x = Math.random() * cw;
        }
        ctx.beginPath();
        ctx.fillStyle = "rgba(232, 206, 162, " + p.a.toFixed(2) + ")";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const startTime = performance.now();
    const MIN_MS = prefersReduced ? 220 : 1080;
    const MAX_MS = 2800;
    let pageReady = document.readyState === "complete";
    let displayP = 0;
    let finished = false;
    let lastStatusIdx = -1;

    if (!pageReady) {
      window.addEventListener("load", function () { pageReady = true; }, { once: true });
      window.setTimeout(function () { pageReady = true; }, MAX_MS);
    }

    function tick(now) {
      if (finished) return;
      const elapsed = now - startTime;
      const timeTarget = Math.min(100, (elapsed / MIN_MS) * 100);
      const targetP = pageReady ? timeTarget : Math.min(88, timeTarget);

      displayP += (targetP - displayP) * (prefersReduced ? 1 : 0.16);
      if (targetP >= 100 && displayP > 99.1) displayP = 100;

      const rounded = Math.round(displayP);
      loader.style.setProperty("--ml-p", displayP.toFixed(2) + "%");
      if (loaderPercent) loaderPercent.textContent = String(rounded).padStart(2, "0");

      for (let s = statusSteps.length - 1; s >= 0; s--) {
        if (rounded >= statusSteps[s].at) {
          if (s !== lastStatusIdx && loaderSub) {
            lastStatusIdx = s;
            loaderSub.textContent = statusSteps[s].text;
          }
          break;
        }
      }

      drawWeave(elapsed / 1000, displayP);

      if (displayP >= 100) {
        finished = true;
        window.setTimeout(function () {
          loader.classList.add("is-done");
          document.documentElement.classList.remove("m-loading");
          window.setTimeout(function () {
            loader.classList.add("is-hidden");
            window.removeEventListener("resize", resizeCanvas);
          }, 1050);
        }, prefersReduced ? 60 : 180);
        return;
      }

      window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }
})();
