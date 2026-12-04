// Kawan Desktop — checklist interaktif.
// Semua state hanya hidup di perangkat ini (localStorage browser lokal).
// Tidak ada request jaringan sama sekali.
(function () {
  "use strict";

  var STORAGE_KEY = "kawan-desktop-checklist-v1";
  var boxes = Array.prototype.slice.call(
    document.querySelectorAll("#checklistList input[type='checkbox']")
  );
  var fill = document.getElementById("progressFill");
  var text = document.getElementById("progressText");
  var doneNote = document.getElementById("checklistDone");

  function load() {
    try {
      return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function save(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* penyimpanan lokal tidak tersedia — checklist tetap bisa dipakai */
    }
  }

  function render() {
    var state = {};
    var done = 0;
    boxes.forEach(function (box) {
      state[box.getAttribute("data-key")] = box.checked;
      if (box.checked) done += 1;
      var li = box.closest("li");
      if (li) li.classList.toggle("done", box.checked);
    });
    var total = boxes.length;
    var pct = total === 0 ? 0 : Math.round((done / total) * 100);
    if (fill) fill.style.width = pct + "%";
    if (text) text.textContent = done + " dari " + total + " selesai";
    if (doneNote) doneNote.hidden = !(total > 0 && done === total);
    return state;
  }

  var saved = load();
  boxes.forEach(function (box) {
    if (saved[box.getAttribute("data-key")]) box.checked = true;
    box.addEventListener("change", function () {
      save(render());
    });
  });
  render();

  var resetBtn = document.getElementById("resetChecklist");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      boxes.forEach(function (box) { box.checked = false; });
      save(render());
    });
  }
})();
