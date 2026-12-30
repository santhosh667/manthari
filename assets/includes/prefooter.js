/* ============================================================
   MANTHARI — COMMON PRE-FOOTER LX SHOWCASE ANIMATION
   Runs across ALL website pages via assets/includes/footer.php
   ============================================================ */
(function () {
  "use strict";

  const lxShowcase = document.getElementById("manthariShowcase");
  if (!lxShowcase) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lxSlides = Array.from(lxShowcase.querySelectorAll(".lx-slide"));
  const lxHeader = document.getElementById("lxHeaderCopy");
  const lxBottom = document.getElementById("lxBottomCopy");
  const lxBloom = document.getElementById("lxBloom");
  const lxCenterSlot = document.getElementById("lxCenterSlot");
  const lxLetter = document.getElementById("lxCenterLetter");
  const lxPhotoBox = document.getElementById("lxPhotoBox");
  const lxTrack = document.getElementById("lxTrack");
  const lxWords = Array.from(lxShowcase.querySelectorAll(".lx-word"));

  let lxCurrentSlide = 0;
  let targetProgress = 0;
  let smoothProgress = 0;
  let rafId = null;

  function clamp01(v) {
    return Math.min(1, Math.max(0, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function setLxSlide(idx) {
    if (idx === lxCurrentSlide || !lxSlides.length) return;
    lxCurrentSlide = idx;
    lxSlides.forEach(function (img, i) {
      img.classList.toggle("is-active", i === idx);
    });
  }

  function applyLxFrame(p) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw <= 767;

    const pullBack = easeInOutCubic(clamp01(p / 0.62));
    const inv = 1 - pullBack;
    const swap = easeOutCubic(clamp01((p - 0.5) / 0.22));
    const photoOpacity = 1 - swap;
    const copyIn = easeOutCubic(clamp01((p - 0.66) / 0.28));
    const wordsIn = easeOutCubic(clamp01((p - 0.14) / 0.28));

    lxWords.forEach(function (w) {
      w.style.opacity = wordsIn.toFixed(3);
    });

    const trackScale = lerp(1, isMobile ? 2.15 : 2.6, inv);
    if (lxTrack) {
      lxTrack.style.transform = `scale(${trackScale.toFixed(4)})`;
    }

    const baseFontPx = isMobile
      ? Math.min(Math.max(vw * 0.122, 44.8), 70.4)
      : Math.min(Math.max(vw * 0.118, 73.6), 188.8);
    const letterW = baseFontPx * 0.42;
    const letterH = baseFontPx * 0.82;

    const startBigW = (vw * (isMobile ? 0.74 : 0.72)) / trackScale;
    const startBigH = (vh * (isMobile ? 0.46 : 0.78)) / trackScale;

    const curW = lerp(letterW, startBigW, inv);
    const curH = lerp(letterH, startBigH, inv);
    const curMargin = lerp(0, (vw * (isMobile ? 0.045 : 0.055)) / trackScale, inv);

    if (lxCenterSlot) {
      lxCenterSlot.style.width = curW.toFixed(1) + "px";
      lxCenterSlot.style.height = curH.toFixed(1) + "px";
      lxCenterSlot.style.marginLeft = curMargin.toFixed(1) + "px";
      lxCenterSlot.style.marginRight = curMargin.toFixed(1) + "px";
    }

    if (lxPhotoBox) {
      lxPhotoBox.style.opacity = photoOpacity.toFixed(3);
      lxPhotoBox.style.transform = `scale(${lerp(1, 0.58, swap).toFixed(3)})`;
    }

    if (lxLetter) {
      lxLetter.style.opacity = swap.toFixed(3);
      lxLetter.style.transform = `translateY(${((1 - swap) * 105).toFixed(1)}%)`;
    }

    if (lxHeader) {
      lxHeader.style.opacity = copyIn.toFixed(3);
      const topBase = isMobile ? Math.max(baseFontPx * 0.78, 44) : Math.min(Math.max(vw * 0.082, 66), 108);
      const topOffset = topBase + (1 - copyIn) * 24;
      lxHeader.style.transform = `translate(-50%, calc(-100% - ${topOffset.toFixed(1)}px))`;
    }
    if (lxBottom) {
      lxBottom.style.opacity = copyIn.toFixed(3);
      const botBase = isMobile ? Math.max(baseFontPx * 0.92, 52) : Math.min(Math.max(vw * 0.106, 88), 138);
      const botOffset = botBase + (1 - copyIn) * 22;
      lxBottom.style.transform = `translate(-50%, ${botOffset.toFixed(1)}px)`;
    }

    if (lxBloom) {
      lxBloom.style.opacity = copyIn.toFixed(3);
    }

    if (p < 0.55) {
      const slideIdx = Math.min(lxSlides.length - 1, Math.floor((p / 0.55) * lxSlides.length));
      setLxSlide(slideIdx);
    }
  }

  function readLxTarget() {
    if (prefersReduced) {
      applyLxFrame(1);
      return;
    }
    const rect = lxShowcase.getBoundingClientRect();
    const maxScroll = lxShowcase.offsetHeight - window.innerHeight;
    targetProgress = maxScroll > 0 ? clamp01(-rect.top / maxScroll) : 0;

    if (!rafId) {
      rafId = window.requestAnimationFrame(animateLx);
    }
  }

  function animateLx() {
    smoothProgress += (targetProgress - smoothProgress) * 0.068;
    applyLxFrame(smoothProgress);

    if (Math.abs(targetProgress - smoothProgress) > 0.0003) {
      rafId = window.requestAnimationFrame(animateLx);
    } else {
      smoothProgress = targetProgress;
      applyLxFrame(smoothProgress);
      rafId = null;
    }
  }

  window.addEventListener("scroll", readLxTarget, { passive: true });
  window.addEventListener("resize", readLxTarget, { passive: true });
  if (!prefersReduced) {
    applyLxFrame(0);
  }
  readLxTarget();

  // Organic Flowing Wavy Silk-Ribbon Canvas
  const waveCanvas = document.getElementById("lxWaveCanvas");
  if (waveCanvas) {
    const ctx = waveCanvas.getContext("2d");
    let w = 0;
    let h = 0;
    let waveRaf = null;
    let waveVisible = false;

    const ribbons = [
      { offset: -0.22, width: 92, speed: 0.42, phase: 0.0, c1: "rgba(96, 56, 54, 0.0)", c2: "rgba(182, 128, 108, 0.42)", c3: "rgba(232, 198, 164, 0.16)" },
      { offset: -0.14, width: 70, speed: 0.55, phase: 1.1, c1: "rgba(74, 44, 44, 0.0)", c2: "rgba(154, 102, 88, 0.36)", c3: "rgba(218, 178, 146, 0.18)" },
      { offset: -0.06, width: 84, speed: 0.48, phase: 2.3, c1: "rgba(110, 68, 60, 0.0)", c2: "rgba(218, 174, 134, 0.46)", c3: "rgba(248, 224, 196, 0.22)" },
      { offset: 0.02, width: 58, speed: 0.62, phase: 3.4, c1: "rgba(86, 48, 52, 0.0)", c2: "rgba(176, 118, 106, 0.38)", c3: "rgba(226, 186, 154, 0.18)" },
      { offset: 0.09, width: 96, speed: 0.38, phase: 4.5, c1: "rgba(118, 76, 62, 0.0)", c2: "rgba(228, 186, 144, 0.44)", c3: "rgba(255, 232, 206, 0.18)" },
      { offset: 0.17, width: 66, speed: 0.52, phase: 5.2, c1: "rgba(82, 48, 50, 0.0)", c2: "rgba(166, 112, 98, 0.34)", c3: "rgba(216, 172, 138, 0.14)" },
      { offset: 0.25, width: 108, speed: 0.34, phase: 0.7, c1: "rgba(68, 38, 40, 0.0)", c2: "rgba(136, 86, 78, 0.28)", c3: "rgba(196, 152, 122, 0.12)" },
      { offset: 0.33, width: 78, speed: 0.46, phase: 1.9, c1: "rgba(74, 42, 42, 0.0)", c2: "rgba(122, 74, 68, 0.22)", c3: "rgba(182, 134, 110, 0.1)" }
    ];

    function resizeWave() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = waveCanvas.clientWidth || window.innerWidth;
      h = waveCanvas.clientHeight || window.innerHeight;
      waveCanvas.width = Math.max(1, Math.floor(w * dpr));
      waveCanvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawWave(timeMs) {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "screen";

      const startX = w * 0.26;
      const startY = -h * 0.12;
      const midX = w * 0.46;
      const midY = h * 0.46;
      const endX = w * 0.78;
      const endY = h * 1.18;

      ribbons.forEach(function (r, idx) {
        const sway1 = Math.sin(t * r.speed + r.phase) * w * 0.045;
        const sway2 = Math.cos(t * (r.speed * 0.8) + r.phase * 1.3) * w * 0.06;
        const spread = r.offset * w * 0.82;
        const thickness = r.width * (w / 1440) * (0.85 + 0.18 * Math.sin(t * 0.7 + idx));

        const sx = startX + spread * 0.45 + sway1 * 0.4;
        const sy = startY;
        const cx1 = midX - w * 0.08 + spread * 0.22 + sway1;
        const cy1 = midY * 0.6;
        const cx2 = midX + w * 0.06 + spread * 0.72 + sway2;
        const cy2 = midY * 1.32;
        const ex = endX + spread * 1.18 + sway2 * 1.1;
        const ey = endY;

        const grad = ctx.createLinearGradient(sx, sy, ex, ey);
        grad.addColorStop(0.0, r.c1);
        grad.addColorStop(0.28, r.c2);
        grad.addColorStop(0.62, r.c3);
        grad.addColorStop(0.84, r.c2);
        grad.addColorStop(1.0, "rgba(0, 0, 0, 0)");

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(cx1, cy1, cx2, cy2, ex, ey);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(18, thickness);
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(cx1, cy1, cx2, cy2, ex, ey);
        ctx.strokeStyle = "rgba(246, 224, 198, 0.08)";
        ctx.lineWidth = Math.max(4, thickness * 0.18);
        ctx.stroke();
      });

      ctx.globalCompositeOperation = "source-over";
      if (waveVisible && !prefersReduced) {
        waveRaf = window.requestAnimationFrame(drawWave);
      } else {
        waveRaf = null;
      }
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(function (entries) {
        waveVisible = entries[0].isIntersecting;
        if (waveVisible && !waveRaf) {
          waveRaf = window.requestAnimationFrame(drawWave);
        }
      }, { threshold: 0.01 });
      observer.observe(lxShowcase);
    } else {
      waveVisible = true;
    }

    resizeWave();
    window.addEventListener("resize", resizeWave, { passive: true });
    drawWave(0);
  }
})();
