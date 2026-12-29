(function () {
  // Elements
  const searchInput = document.querySelector(".psearch input");
  const chips = Array.from(document.querySelectorAll(".chips .chip"));
  const rows = Array.from(document.querySelectorAll(".products .prow"));

  // Create a small "result count" line under the search box
  const searchWrap = document.querySelector(".psearch");
  const resultLine = document.createElement("div");
  resultLine.className = "presult";
  resultLine.id = "presult-line";
  resultLine.textContent = "";
  searchWrap.appendChild(resultLine);

  // Helpers
  const normalize = (s) => (s || "").toLowerCase().replace(/\s+/g, " ").trim();

  // Cache text content for each row (title/hand/desc/bullets)
  const rowCache = rows.map((el) => {
    const copy = el.querySelector(".pcol-copy");
    const text = normalize(copy ? copy.innerText : el.innerText);
    return { el, text };
  });

  const setActiveChip = (chip) => {
    chips.forEach((c) => c.classList.remove("active"));
    if (chip) chip.classList.add("active");
  };

  const applyFilter = (query) => {
    const q = normalize(query);
    const tokens = q ? q.split(" ") : [];

    let shown = 0;
    rowCache.forEach(({ el, text }) => {
      const match = !q || tokens.every((t) => text.includes(t));
      el.classList.toggle("is-hidden", !match);
      if (match) shown++;
    });

    // Result line text
    if (!q) {
      resultLine.textContent = ""; // nothing when empty
    } else {
      resultLine.textContent = `${shown} result${shown === 1 ? "" : "s"} found`;
    }
  };

  // Events
  searchInput.addEventListener("input", (e) => {
    setActiveChip(null);
    applyFilter(e.target.value);
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const value = chip.textContent.trim();
      searchInput.value = value;
      setActiveChip(chip);
      applyFilter(value);
    });
  });

  // Initial
  applyFilter(""); // show all by default
})();
