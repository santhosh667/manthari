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
})();
