/* ============================================================
   MANTHARI — GLOBAL LUXURY ENQUIRY MODAL CONTROLLER
   Intercepts all enquiry buttons/links across EVERY page.
   ============================================================ */
(function () {
  "use strict";

  const modal = document.getElementById("globalEnquiryModal");
  if (!modal) return;

  const eyebrowEl = document.getElementById("gmEyebrow");
  const titleEl = document.getElementById("gmTitle");
  const subEl = document.getElementById("gmSub");
  const imgEl = document.getElementById("gmImg");
  const formArea = document.getElementById("gmFormArea");
  const successArea = document.getElementById("gmSuccess");
  const form = document.getElementById("gmForm");
  const submitBtn = document.getElementById("gmSubmitBtn");

  const selectWrap = document.getElementById("gmSelect");
  const selectTrigger = document.getElementById("gmSelectTrigger");
  const selectLabel = document.getElementById("gmSelectLabel");
  const selectHidden = document.getElementById("gmInterestInput");
  const selectOpts = selectWrap ? Array.from(selectWrap.querySelectorAll("[role='option']")) : [];

  function closeDropdown() {
    if (!selectWrap || !selectTrigger) return;
    selectWrap.classList.remove("is-open");
    selectTrigger.setAttribute("aria-expanded", "false");
  }

  function setInterest(val) {
    const cleanVal = val || "Custom Private Label";
    if (selectHidden) selectHidden.value = cleanVal;
    let matched = null;
    selectOpts.forEach(function (opt) {
      const ov = opt.getAttribute("data-value") || "";
      const isHit = ov.toLowerCase() === cleanVal.toLowerCase() || ov.toLowerCase().includes(cleanVal.toLowerCase());
      if (isHit && !matched) matched = opt;
      opt.classList.toggle("is-selected", false);
    });
    if (!matched && selectOpts.length) matched = selectOpts[0];
    if (matched) {
      matched.classList.add("is-selected");
      if (selectHidden) selectHidden.value = matched.getAttribute("data-value") || cleanVal;
      if (selectLabel) selectLabel.textContent = matched.getAttribute("data-label") || cleanVal;
    }
  }

  if (selectTrigger && selectWrap) {
    selectTrigger.addEventListener("click", function (e) {
      e.stopPropagation();
      const willOpen = !selectWrap.classList.contains("is-open");
      selectWrap.classList.toggle("is-open", willOpen);
      selectTrigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    selectOpts.forEach(function (opt) {
      opt.addEventListener("click", function () {
        setInterest(opt.getAttribute("data-value"));
        closeDropdown();
      });
    });

    document.addEventListener("click", function (e) {
      if (!selectWrap.contains(e.target)) closeDropdown();
    });
  }

  function openModal(trigger) {
    if (eyebrowEl) eyebrowEl.textContent = (trigger && trigger.getAttribute("data-modal-eyebrow")) || "Direct Export Desk";
    if (titleEl) titleEl.textContent = (trigger && trigger.getAttribute("data-modal-title")) || "Start Your Enquiry";
    if (subEl) subEl.textContent = (trigger && trigger.getAttribute("data-modal-sub")) || "Tell us about your volume, GSM, colors, or private label requirements.";
    const imgSrc = trigger && (trigger.getAttribute("data-img") || trigger.getAttribute("data-modal-img"));
    if (imgEl && imgSrc) imgEl.src = imgSrc;

    const interest = trigger && (trigger.getAttribute("data-modal-interest") || trigger.getAttribute("data-edition"));
    setInterest(interest || "Custom Private Label");
    closeDropdown();

    if (formArea) formArea.style.display = "block";
    if (successArea) successArea.classList.remove("is-visible");
    modal.classList.add("is-open");
    document.body.classList.add("gm-modal-lock");
  }

  function closeModal() {
    closeDropdown();
    modal.classList.remove("is-open");
    document.body.classList.remove("gm-modal-lock");
  }

  // Intercept ALL enquiry triggers & #enquiry / enquiry.php links globally in capture phase
  document.addEventListener("click", function (e) {
    const trigger = e.target.closest("[data-open-enquiry], [data-col-open-enquiry], [data-sh-open-modal], a[href='#enquiry'], a[href='enquiry.php']");
    if (!trigger) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openModal(trigger);
  }, true);

  document.querySelectorAll("[data-gm-close]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector("span").textContent = "Sending...";
      }

      const summary =
        "Page: " + window.location.pathname + "\n" +
        "Interest: " + (selectHidden ? selectHidden.value : "") + "\n" +
        "Name: " + (document.getElementById("gmName").value || "") + "\n" +
        "Email: " + (document.getElementById("gmEmail").value || "") + "\n" +
        "Company: " + (document.getElementById("gmCompany").value || "") + "\n" +
        "Message: " + (document.getElementById("gmMsg").value || "");

      const fd = new FormData();
      fd.append("query", summary);

      fetch("enquiry-form.php", {
        method: "POST",
        body: fd,
        headers: { "X-Requested-With": "XMLHttpRequest" }
      })
        .then(function (res) {
          return res.json().catch(function () { return { status: res.ok ? "success" : "error" }; });
        })
        .then(function (data) {
          if (data && data.status === "success") {
            if (formArea) formArea.style.display = "none";
            if (successArea) successArea.classList.add("is-visible");
            form.reset();
          } else {
            let errBox = document.getElementById("gmErrorBox");
            if (!errBox && formArea) {
              errBox = document.createElement("div");
              errBox.id = "gmErrorBox";
              errBox.style.cssText = "margin-top:12px;padding:11px 14px;border-radius:12px;background:#fdf1f0;border:1px solid rgba(180,56,48,0.3);color:#8a2923;font-size:0.84rem;font-weight:500;";
              form.appendChild(errBox);
            }
            if (errBox) {
              errBox.textContent = "Could not send enquiry email right now. Please check SMTP settings or email info@manthari.in.";
            }
          }
        })
        .catch(function () {
          let errBox = document.getElementById("gmErrorBox");
          if (!errBox && formArea) {
            errBox = document.createElement("div");
            errBox.id = "gmErrorBox";
            errBox.style.cssText = "margin-top:12px;padding:11px 14px;border-radius:12px;background:#fdf1f0;border:1px solid rgba(180,56,48,0.3);color:#8a2923;font-size:0.84rem;font-weight:500;";
            form.appendChild(errBox);
          }
          if (errBox) {
            errBox.textContent = "Network error while sending enquiry. Please try again or email info@manthari.in.";
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.querySelector("span").textContent = "Send Enquiry";
          }
        });
    });
  }

  window.openManthariEnquiry = openModal;
})();
