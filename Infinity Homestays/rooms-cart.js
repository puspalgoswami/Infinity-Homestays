(() => {
  const buttons = [...document.querySelectorAll("[data-room-select]")];
  const count = document.getElementById("selectedRoomCount");
  const list = document.getElementById("selectedRoomList");
  const enquiry = document.getElementById("roomEnquiryBtn");
  const clear = document.getElementById("clearRoomSelection");
  const selected = new Set();
  function update() {
    count.textContent = selected.size;
    list.textContent = selected.size
      ? [...selected].join(" · ") + " selected. Rates are confirmed with the host."
      : "Choose rooms below to build your enquiry.";
    enquiry.disabled = !selected.size;
    clear.disabled = !selected.size;
  }
  buttons.forEach((btn) => btn.addEventListener("click", () => {
    const name = btn.dataset.roomSelect;
    if (selected.has(name)) {
      selected.delete(name);
      btn.textContent = "＋ Add to selection";
      btn.setAttribute("aria-pressed", "false");
      btn.closest(".room-card")?.classList.remove("room-selected");
    } else {
      selected.add(name);
      btn.textContent = "✓ Selected";
      btn.setAttribute("aria-pressed", "true");
      btn.closest(".room-card")?.classList.add("room-selected");
    }
    update();
  }));
  clear?.addEventListener("click", () => {
    selected.clear();
    buttons.forEach(btn => {
      btn.textContent = "＋ Add to selection";
      btn.setAttribute("aria-pressed", "false");
      btn.closest(".room-card")?.classList.remove("room-selected");
    });
    update();
  });
  enquiry.addEventListener("click", () => {
    if (!selected.size) return;
    const names = encodeURIComponent([...selected].join(", "));
    location.href = "contact.html?rooms=" + names;
  });
  update();
})();
