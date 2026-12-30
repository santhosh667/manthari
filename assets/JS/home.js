/* ============================================================
   MANTHARI — Smooth Home Page Interactions & Scroll Motion
   ============================================================ */
(function () {
  "use strict";

  const heroBg = document.querySelector(".hero-bg");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Initialize AOS with smooth editorial easing
  if (typeof AOS !== "undefined") {
    AOS.init({
      once: true,
      offset: 60,
      duration: 750,
      easing: "ease-out-cubic",
      disable: prefersReduced
    });
  }

  // Subtle parallax + Unseen Studio mouse-reactive depth + golden dust motes on hero
  const heroSection = document.querySelector(".hero");
  const heroContent = document.getElementById("heroContent");
  const heroDust = document.getElementById("heroDustCanvas");

  // Smooth crossfading background slideshow (5 luxury towel photos)
  const heroBgSlides = heroBg ? Array.from(heroBg.querySelectorAll(".hero-bg-slide")) : [];
  if (heroBgSlides.length > 1 && !prefersReduced) {
    let heroSlideIdx = 0;
    window.setInterval(function () {
      heroBgSlides[heroSlideIdx].classList.remove("is-active");
      heroSlideIdx = (heroSlideIdx + 1) % heroBgSlides.length;
      heroBgSlides[heroSlideIdx].classList.add("is-active");
    }, 5500);
  }

  if (heroBg && !prefersReduced) {
    let ticking = false;
    function onHeroScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        const scrollY = window.scrollY || window.pageYOffset;
        if (scrollY < window.innerHeight * 1.2) {
          heroBg.style.translate = `0 ${(scrollY * 0.16).toFixed(1)}px`;
        }
        ticking = false;
      });
    }
    window.addEventListener("scroll", onHeroScroll, { passive: true });
    onHeroScroll();

    // Subtle mouse-driven 3D depth parallax (desktop only)
    if (heroSection && window.matchMedia("(pointer: fine)").matches) {
      let tx = 0, ty = 0, cx = 0, cy = 0, mouseRaf = null;
      function animateHeroParallax() {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;
        heroBg.style.marginLeft = (cx * -18).toFixed(1) + "px";
        heroBg.style.marginTop = (cy * -12).toFixed(1) + "px";
        if (heroContent) {
          heroContent.style.transform = `translate3d(${(cx * 10).toFixed(1)}px, ${(cy * 7).toFixed(1)}px, 0)`;
        }
        if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
          mouseRaf = window.requestAnimationFrame(animateHeroParallax);
        } else {
          mouseRaf = null;
        }
      }
      heroSection.addEventListener("mousemove", function (e) {
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
        if (!mouseRaf) mouseRaf = window.requestAnimationFrame(animateHeroParallax);
      }, { passive: true });
    }
  }

  // Floating golden dust motes canvas (Symphony of Vines atmosphere)
  if (heroDust && !prefersReduced) {
    const dctx = heroDust.getContext("2d");
    let dw = 0, dh = 0, dustRaf = null, dustVisible = true;
    const motes = Array.from({ length: 46 }, function () {
      return {
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 1.9 + 0.55,
        vx: (Math.random() - 0.5) * 0.00018,
        vy: -(Math.random() * 0.00028 + 0.00008),
        alpha: Math.random() * 0.55 + 0.18,
        twinkle: Math.random() * Math.PI * 2
      };
    });

    function resizeDust() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      dw = heroDust.clientWidth || window.innerWidth;
      dh = heroDust.clientHeight || window.innerHeight;
      heroDust.width = Math.max(1, Math.floor(dw * dpr));
      heroDust.height = Math.max(1, Math.floor(dh * dpr));
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawDust(ms) {
      const t = ms * 0.001;
      dctx.clearRect(0, 0, dw, dh);
      motes.forEach(function (m) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
        if (m.x < -0.02) m.x = 1.02;
        if (m.x > 1.02) m.x = -0.02;
        const glow = m.alpha * (0.65 + 0.35 * Math.sin(t * 1.4 + m.twinkle));
        dctx.beginPath();
        dctx.arc(m.x * dw, m.y * dh, m.r, 0, Math.PI * 2);
        dctx.fillStyle = `rgba(232, 200, 152, ${glow.toFixed(3)})`;
        dctx.fill();
      });
      if (dustVisible) {
        dustRaf = window.requestAnimationFrame(drawDust);
      } else {
        dustRaf = null;
      }
    }

    if ("IntersectionObserver" in window && heroSection) {
      new IntersectionObserver(function (entries) {
        dustVisible = entries[0].isIntersecting;
        if (dustVisible && !dustRaf) dustRaf = window.requestAnimationFrame(drawDust);
      }, { threshold: 0.01 }).observe(heroSection);
    }

    resizeDust();
    window.addEventListener("resize", resizeDust, { passive: true });
    dustRaf = window.requestAnimationFrame(drawDust);
  }

  // ============================================================
  // Interactive Loom Thread Scroll-Draw Animation (#pillars)
  // Desktop: horizontal SVG warp & weft stitch left-to-right
  // Mobile: vertical golden thread stitches downward bobbin-to-bobbin
  // ============================================================
  const loomStage = document.getElementById("loomStage");
  const loomMainPath = document.getElementById("loomMainPath");
  const loomWeftPath = document.getElementById("loomWeftPath");
  const loomMobileFill = document.getElementById("loomMobileFill");
  const loomNodes = loomStage ? Array.from(loomStage.querySelectorAll(".loom-node")) : [];

  if (loomStage && loomMainPath && loomWeftPath) {
    const mainLen = loomMainPath.getTotalLength ? loomMainPath.getTotalLength() : 1400;
    const weftLen = loomWeftPath.getTotalLength ? loomWeftPath.getTotalLength() : 1400;

    loomMainPath.style.strokeDasharray = mainLen;
    loomWeftPath.style.strokeDasharray = weftLen;

    if (prefersReduced) {
      loomMainPath.style.strokeDashoffset = 0;
      loomWeftPath.style.strokeDashoffset = 0;
      if (loomMobileFill) loomMobileFill.style.height = "100%";
      loomNodes.forEach(function (n) { n.classList.add("is-threaded"); });
    } else {
      let loomTicking = false;
      function updateLoomThread() {
        if (loomTicking) return;
        loomTicking = true;
        window.requestAnimationFrame(function () {
          const rect = loomStage.getBoundingClientRect();
          const vh = window.innerHeight;

          // Desktop horizontal weave progress
          const progress = Math.min(1, Math.max(0, (vh * 0.88 - rect.top) / (vh * 0.58)));
          loomMainPath.style.strokeDashoffset = (mainLen * (1 - progress)).toFixed(1);
          loomWeftPath.style.strokeDashoffset = (weftLen * (1 - Math.min(1, progress * 0.92))).toFixed(1);

          // Mobile vertical thread progress connecting Thread 01 -> 02 -> 03 -> 04
          if (loomMobileFill && window.innerWidth <= 575) {
            const mProgress = Math.min(1, Math.max(0, (vh * 0.72 - rect.top) / Math.max(1, rect.height - 90)));
            loomMobileFill.style.height = (mProgress * 100).toFixed(1) + "%";

            loomNodes.forEach(function (node) {
              const nr = node.getBoundingClientRect();
              node.classList.toggle("is-threaded", nr.top + 40 <= vh * 0.72);
            });
          }

          loomTicking = false;
        });
      }
      window.addEventListener("scroll", updateLoomThread, { passive: true });
      window.addEventListener("resize", updateLoomThread, { passive: true });
      updateLoomThread();
    }
  }

  // ============================================================
  // Palmo-Inspired Pinned Product Scroll Showcase
  // ============================================================
  const productStory = document.getElementById("collections");
  if (productStory && !prefersReduced) {
    const psCopies = Array.from(productStory.querySelectorAll(".ps-copy"));
    const psMedias = Array.from(productStory.querySelectorAll(".ps-media"));
    const psDots = Array.from(productStory.querySelectorAll(".ps-step-dot"));
    const psMobileDots = Array.from(productStory.querySelectorAll(".ps-m-dot"));
    const psPrevBtn = document.getElementById("psPrevBtn");
    const psNextBtn = document.getElementById("psNextBtn");
    const psWatermarks = Array.from(productStory.querySelectorAll(".ps-wm-item"));
    const psCounter = document.getElementById("psCounterCurrent");
    const psProgressFill = document.getElementById("psProgressFill");
    const totalSteps = psMedias.length;
    let activeStep = 0;
    let psTicking = false;

    function setActiveProduct(idx) {
      if (idx === activeStep) return;
      activeStep = idx;
      productStory.dataset.active = String(idx);

      psCopies.forEach(function (el, i) {
        el.classList.toggle("is-active", i === idx);
      });
      psMedias.forEach(function (el, i) {
        el.classList.toggle("is-active", i === idx);
        el.classList.toggle("is-prev", i < idx);
      });
      psDots.forEach(function (el, i) {
        const active = i === idx;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });
      psMobileDots.forEach(function (el, i) {
        const active = i === idx;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });
      psWatermarks.forEach(function (el, i) {
        el.classList.toggle("is-active", i === idx);
      });
      if (psCounter) {
        psCounter.textContent = String(idx + 1).padStart(2, "0");
      }
    }

    // Mobile slider prev / next / dot / touch-swipe controls
    if (psPrevBtn) {
      psPrevBtn.addEventListener("click", function () {
        setActiveProduct((activeStep - 1 + totalSteps) % totalSteps);
      });
    }
    if (psNextBtn) {
      psNextBtn.addEventListener("click", function () {
        setActiveProduct((activeStep + 1) % totalSteps);
      });
    }
    psMobileDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        const idx = parseInt(dot.dataset.goto, 10) || 0;
        setActiveProduct(idx);
      });
    });

    const psGridEl = productStory.querySelector(".ps-grid");
    if (psGridEl) {
      let touchStartX = 0;
      psGridEl.addEventListener("touchstart", function (e) {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      psGridEl.addEventListener("touchend", function (e) {
        if (window.innerWidth > 991) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          if (dx < 0) setActiveProduct((activeStep + 1) % totalSteps);
          else setActiveProduct((activeStep - 1 + totalSteps) % totalSteps);
        }
      }, { passive: true });
    }

    function updateProductScroll() {
      if (psTicking) return;
      psTicking = true;

      window.requestAnimationFrame(function () {
        if (window.innerWidth > 991) {
          const rect = productStory.getBoundingClientRect();
          const maxScroll = productStory.offsetHeight - window.innerHeight;
          const progress = maxScroll > 0 ? Math.min(1, Math.max(0, -rect.top / maxScroll)) : 0;

          if (psProgressFill) {
            psProgressFill.style.width = (Math.max(0.08, progress) * 100).toFixed(2) + "%";
          }

          const step = Math.min(totalSteps - 1, Math.floor(progress * totalSteps));
          setActiveProduct(step);

          // Micro depth tilt & opposing badge parallax within each step
          const local = (progress * totalSteps) - step; // 0..1 inside active step
          const wave = Math.sin(local * Math.PI); // smooth 0 -> 1 -> 0 arch
          const cardTiltY = ((local - 0.5) * -18).toFixed(1);
          const cardTiltR = ((local - 0.5) * 1.8).toFixed(2);
          const imgScale = (1.02 + wave * 0.055).toFixed(3);
          const badgeA = (wave * -12).toFixed(1);
          const badgeB = (wave * 12).toFixed(1);

          productStory.style.setProperty("--ps-tilt-y", cardTiltY + "px");
          productStory.style.setProperty("--ps-tilt-r", cardTiltR + "deg");
          productStory.style.setProperty("--ps-img-scale", imgScale);
          productStory.style.setProperty("--ps-badge-a", badgeA + "px");
          productStory.style.setProperty("--ps-badge-b", badgeB + "px");
        }
        psTicking = false;
      });
    }

    psDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        const targetIdx = parseInt(dot.dataset.goto, 10) || 0;
        const maxScroll = productStory.offsetHeight - window.innerHeight;
        const sectionTop = productStory.getBoundingClientRect().top + window.scrollY;
        const targetScroll = sectionTop + ((targetIdx + 0.15) / totalSteps) * maxScroll;
        if (window.manthariLenis) {
          window.manthariLenis.scrollTo(targetScroll, { duration: 1.2 });
        } else {
          window.scrollTo({ top: targetScroll, behavior: "smooth" });
        }
        setActiveProduct(targetIdx);
      });
    });

    window.addEventListener("scroll", updateProductScroll, { passive: true });
    window.addEventListener("resize", updateProductScroll, { passive: true });
    updateProductScroll();
  }


  // ============================================================
  // Interactive Towel Shade Swatch Board & Subtle 3D Tilt
  // ============================================================
  const swatchBoard = document.getElementById("swatchBoard");
  if (swatchBoard) {
    const swatchDots = Array.from(swatchBoard.querySelectorAll(".swatch-dot"));
    const swatchTint = document.getElementById("swatchTint");
    const swatchBacking = document.getElementById("swatchBacking");
    const swatchLabel = document.getElementById("swatchLabel");
    const swatchFrame = document.getElementById("swatchFrame");

    function selectSwatch(dot) {
      swatchDots.forEach(function (d) {
        d.classList.toggle("is-active", d === dot);
      });
      if (swatchTint && dot.dataset.tint) {
        swatchTint.style.backgroundColor = dot.dataset.tint;
      }
      if (swatchBacking && dot.dataset.color) {
        swatchBacking.style.backgroundColor = dot.dataset.color;
      }
      if (swatchLabel && dot.dataset.label) {
        swatchLabel.textContent = dot.dataset.label;
      }
    }

    swatchDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        selectSwatch(dot);
      });
      dot.addEventListener("mouseenter", function () {
        selectSwatch(dot);
      });
    });

    if (swatchFrame && window.matchMedia("(pointer: fine)").matches && !prefersReduced) {
      swatchFrame.addEventListener("mousemove", function (e) {
        const rect = swatchFrame.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        swatchFrame.style.transform = `rotateY(${(px * 7).toFixed(2)}deg) rotateX(${(-py * 7).toFixed(2)}deg)`;
      });
      swatchFrame.addEventListener("mouseleave", function () {
        swatchFrame.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }
  }

  // ============================================================
  // Mobile Loom Journal Snap-Slider Controls (#blogs)
  // ============================================================
  const journalSlider = document.getElementById("journalSlider");
  if (journalSlider) {
    const jCards = Array.from(journalSlider.children);
    const jPrev = document.getElementById("journalPrevBtn");
    const jNext = document.getElementById("journalNextBtn");
    const jDots = Array.from(document.querySelectorAll("#journalDots .ps-m-dot"));
    let jIndex = 0;

    function updateJournalDots(idx) {
      jIndex = idx;
      jDots.forEach(function (dot, i) {
        const active = i === idx;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    function goToJournalSlide(idx) {
      const clamped = (idx + jCards.length) % jCards.length;
      const card = jCards[clamped];
      if (!card) return;
      journalSlider.scrollTo({
        left: card.offsetLeft - journalSlider.offsetLeft,
        behavior: "smooth"
      });
      updateJournalDots(clamped);
    }

    if (jPrev) {
      jPrev.addEventListener("click", function () {
        goToJournalSlide(jIndex - 1);
      });
    }
    if (jNext) {
      jNext.addEventListener("click", function () {
        goToJournalSlide(jIndex + 1);
      });
    }
    jDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        goToJournalSlide(parseInt(dot.dataset.jgoto, 10) || 0);
      });
    });

    let jScrollTimer = null;
    journalSlider.addEventListener("scroll", function () {
      window.clearTimeout(jScrollTimer);
      jScrollTimer = window.setTimeout(function () {
        const center = journalSlider.scrollLeft + journalSlider.clientWidth / 2;
        let closest = 0;
        let minDist = Infinity;
        jCards.forEach(function (c, i) {
          const cCenter = c.offsetLeft - journalSlider.offsetLeft + c.offsetWidth / 2;
          const dist = Math.abs(center - cCenter);
          if (dist < minDist) {
            minDist = dist;
            closest = i;
          }
        });
        updateJournalDots(closest);
      }, 60);
    }, { passive: true });
  }

  // Interactive Expanding Sector Panels
  const sectorAccordion = document.getElementById("sectorAccordion");
  if (sectorAccordion) {
    const panels = Array.from(sectorAccordion.querySelectorAll(".sector-panel"));

    function activatePanel(target) {
      panels.forEach(function (panel) {
        const isActive = panel === target;
        panel.classList.toggle("is-active", isActive);
        panel.setAttribute("aria-expanded", isActive ? "true" : "false");
      });
    }

    panels.forEach(function (panel) {
      panel.addEventListener("mouseenter", function () {
        if (window.innerWidth > 991) activatePanel(panel);
      });
      panel.addEventListener("click", function (e) {
        if (e.target.closest(".sector-cta")) return;
        activatePanel(panel);
      });
      panel.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activatePanel(panel);
        }
      });
    });
  }

  // Close mobile nav collapse smoothly after clicking a link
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

  // ============================================================
  // Professional Enquiry Modal Controller
  // ============================================================
  const modal = document.getElementById("manthariEnquiryModal");
  const modalTitle = document.getElementById("mModalTitle");
  const modalSub = document.getElementById("mModalSub");
  const modalEyebrow = document.getElementById("mModalEyebrow");
  const interestSelect = document.getElementById("mInterest");
  const customDropdown = document.getElementById("mInterestDropdown");
  const dropdownTrigger = customDropdown ? customDropdown.querySelector(".m-select-trigger") : null;
  const dropdownValueLabel = customDropdown ? customDropdown.querySelector(".m-select-value") : null;
  const dropdownOptions = customDropdown ? Array.from(customDropdown.querySelectorAll(".m-select-option")) : [];
  const tooltipEl = document.getElementById("mSelectTooltip");

  function showTooltip(target, text) {
    if (!tooltipEl || !target || !text) return;
    const rect = target.getBoundingClientRect();
    tooltipEl.textContent = text;
    tooltipEl.style.left = rect.left + rect.width / 2 + "px";
    tooltipEl.style.top = rect.top + "px";
    tooltipEl.classList.add("is-visible");
    tooltipEl.setAttribute("aria-hidden", "false");
  }

  function hideTooltip() {
    if (!tooltipEl) return;
    tooltipEl.classList.remove("is-visible");
    tooltipEl.setAttribute("aria-hidden", "true");
  }

  function setDropdownValue(value) {
    if (!customDropdown || !interestSelect) return;
    const match = dropdownOptions.find(function (opt) {
      return opt.dataset.value === value;
    });
    if (!match) return;
    interestSelect.value = value;
    customDropdown.dataset.value = value;
    if (dropdownValueLabel) {
      const labelEl = match.querySelector(".opt-text");
      if (labelEl) dropdownValueLabel.textContent = labelEl.textContent;
    }
    dropdownOptions.forEach(function (opt) {
      const active = opt === match;
      opt.classList.toggle("is-selected", active);
      opt.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function closeDropdown() {
    hideTooltip();
    if (!customDropdown || !customDropdown.classList.contains("is-open")) return;
    customDropdown.classList.remove("is-open");
    if (dropdownTrigger) dropdownTrigger.setAttribute("aria-expanded", "false");
    dropdownOptions.forEach(function (o) {
      o.classList.remove("is-focused");
    });
  }

  if (customDropdown && dropdownTrigger) {
    dropdownTrigger.addEventListener("mouseenter", function () {
      if (!customDropdown.classList.contains("is-open") && dropdownValueLabel) {
        showTooltip(dropdownTrigger, dropdownValueLabel.textContent.trim());
      }
    });
    dropdownTrigger.addEventListener("mouseleave", hideTooltip);

    dropdownTrigger.addEventListener("click", function (e) {
      e.stopPropagation();
      hideTooltip();
      const willOpen = !customDropdown.classList.contains("is-open");
      customDropdown.classList.toggle("is-open", willOpen);
      dropdownTrigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    dropdownOptions.forEach(function (opt) {
      opt.addEventListener("mouseenter", function () {
        const labelEl = opt.querySelector(".opt-text");
        if (labelEl) showTooltip(opt, labelEl.textContent.trim());
      });
      opt.addEventListener("mouseleave", hideTooltip);
      opt.addEventListener("click", function () {
        setDropdownValue(opt.dataset.value);
        closeDropdown();
        dropdownTrigger.focus();
      });
    });

    dropdownTrigger.addEventListener("keydown", function (e) {
      const isOpen = customDropdown.classList.contains("is-open");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!isOpen) {
          customDropdown.classList.add("is-open");
          dropdownTrigger.setAttribute("aria-expanded", "true");
        }
        const currentIdx = dropdownOptions.findIndex(function (o) {
          return o.classList.contains("is-focused") || o.classList.contains("is-selected");
        });
        const nextIdx =
          e.key === "ArrowDown"
            ? (currentIdx + 1) % dropdownOptions.length
            : (currentIdx - 1 + dropdownOptions.length) % dropdownOptions.length;
        dropdownOptions.forEach(function (o, i) {
          o.classList.toggle("is-focused", i === nextIdx);
        });
        dropdownOptions[nextIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && isOpen) {
        e.preventDefault();
        const focused = dropdownOptions.find(function (o) {
          return o.classList.contains("is-focused");
        });
        if (focused) setDropdownValue(focused.dataset.value);
        closeDropdown();
      } else if (e.key === "Escape" && isOpen) {
        e.stopPropagation();
        closeDropdown();
      }
    });

    document.addEventListener("click", function (e) {
      if (!customDropdown.contains(e.target)) closeDropdown();
    });
  }

  const formWrap = document.getElementById("mModalFormWrap");
  const successWrap = document.getElementById("mModalSuccess");
  const form = document.getElementById("mEnquiryForm");
  const errorBox = document.getElementById("mFormError");
  const submitBtn = document.getElementById("mSubmitBtn");
  const sendAnotherBtn = document.getElementById("mSendAnother");
  const nameInput = document.getElementById("mName");

  let lastTrigger = null;

  function openModal(trigger) {
    if (!modal) return;
    lastTrigger = trigger || null;

    if (trigger) {
      if (trigger.dataset.modalTitle && modalTitle) {
        modalTitle.textContent = trigger.dataset.modalTitle;
      }
      if (trigger.dataset.modalSub && modalSub) {
        modalSub.textContent = trigger.dataset.modalSub;
      }
      if (trigger.dataset.modalEyebrow && modalEyebrow) {
        modalEyebrow.textContent = trigger.dataset.modalEyebrow;
      }
      if (trigger.dataset.modalInterest) {
        setDropdownValue(trigger.dataset.modalInterest);
      }
    }

    closeDropdown();

    // Reset to form view on open
    if (formWrap) formWrap.hidden = false;
    if (successWrap) successWrap.hidden = true;
    if (errorBox) errorBox.hidden = true;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open-lock");
    if (window.manthariLenis) window.manthariLenis.stop();

    window.setTimeout(function () {
      if (nameInput) nameInput.focus();
    }, 180);
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    closeDropdown();
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open-lock");
    if (window.manthariLenis) window.manthariLenis.start();
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-open-enquiry]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(btn);
    });
  });

  if (modal) {
    modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener("click", function () {
      if (form) form.reset();
      setDropdownValue("Premiums");
      if (successWrap) successWrap.hidden = true;
      if (formWrap) formWrap.hidden = false;
      if (nameInput) nameInput.focus();
    });
  }

  if (form) {
    form.querySelectorAll(".m-field-input").forEach(function (field) {
      field.addEventListener("input", function () {
        field.classList.remove("is-invalid");
        if (errorBox) errorBox.hidden = true;
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = (form.name.value || "").trim();
      const email = (form.email.value || "").trim();
      const phone = (form.phone.value || "").trim();
      const interest = form.interest.value || "General Enquiry";
      const message = (form.message.value || "").trim();

      let invalid = false;
      if (!name) {
        form.name.classList.add("is-invalid");
        invalid = true;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        form.email.classList.add("is-invalid");
        invalid = true;
      }
      if (!message) {
        form.message.classList.add("is-invalid");
        invalid = true;
      }

      if (invalid) {
        if (errorBox) {
          errorBox.textContent = "Please fill in your name, a valid email address, and your order details.";
          errorBox.hidden = false;
        }
        return;
      }

      if (submitBtn) {
        submitBtn.classList.add("is-loading");
        submitBtn.disabled = true;
      }

      const payload = new FormData();
      payload.append(
        "query",
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nInterest: ${interest}\n\nMessage:\n${message}`
      );

      fetch("enquiry-form.php", {
        method: "POST",
        body: payload,
        mode: "no-cors"
      })
        .then(function () {
          if (formWrap) formWrap.hidden = true;
          if (successWrap) successWrap.hidden = false;
          form.reset();
        })
        .catch(function () {
          if (errorBox) {
            errorBox.textContent = "Could not send right now. Please try again or use the full enquiry page.";
            errorBox.hidden = false;
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.classList.remove("is-loading");
            submitBtn.disabled = false;
          }
        });
    });
  }
})();
