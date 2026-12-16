/* Sports Desktop extras: keyboard shortcuts only.
   The engine is ../app.js (shared with the phone/Duo app);
   this file never touches its state directly — it clicks the
   same controls a mouse would. */
(function setupDesktopShortcuts() {
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target.isContentEditable;
    if (e.key === "/" && !typing) {
      e.preventDefault();
      const search = document.getElementById("search-input");
      if (search) { search.focus(); search.select(); }
      return;
    }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;

    if (/^[1-9]$/.test(e.key)) {
      const btns = document.querySelectorAll("#league-buttons .league-btn");
      const btn = btns[Number(e.key) - 1];
      if (btn) btn.click();
      return;
    }
    const dateBtns = document.querySelectorAll(".date-segmented button");
    const activeIdx = [...dateBtns].findIndex(b => b.classList.contains("active"));
    if (e.key === "ArrowLeft" && activeIdx > 0) dateBtns[activeIdx - 1].click();
    else if (e.key === "ArrowRight" && activeIdx >= 0 && activeIdx < dateBtns.length - 1) dateBtns[activeIdx + 1].click();
    else if (e.key.toLowerCase() === "t") {
      const today = [...dateBtns].find(b => /today/i.test(b.textContent));
      if (today) today.click();
    } else if (e.key.toLowerCase() === "r") {
      const refresh = document.getElementById("refresh-btn");
      if (refresh) refresh.click();
    }
  });
})();
