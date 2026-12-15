"use strict";
// Infinity Homestay MVP interactions. Compile with `npm run build` to refresh script.js.
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const header = $("#header");
const menuToggle = $("#menuToggle");
const nav = $("#nav");
function setHeaderState() {
  header?.classList.toggle("scrolled", window.scrollY > 30);
}
window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();
menuToggle?.addEventListener("click", () => {
  const open = nav?.classList.toggle("open") ?? false;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
});
nav?.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  }),
);
const todayISO = () => {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
};
const tomorrowISO = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const localDate = new Date(
    tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000,
  );
  return localDate.toISOString().slice(0, 10);
};
const datePairs = [
  [$("#quickIn"), $("#quickOut")],
  [$("#bookingIn"), $("#bookingOut")],
];
datePairs.forEach(([checkin, checkout]) => {
  if (!checkin || !checkout) return;
  checkin.min = todayISO();
  checkout.min = tomorrowISO();
  checkin.addEventListener("change", () => {
    if (!checkin.value) return;
    const dayAfter = new Date(`${checkin.value}T12:00:00`);
    dayAfter.setDate(dayAfter.getDate() + 1);
    const minCheckout = `${dayAfter.getFullYear()}-${String(dayAfter.getMonth() + 1).padStart(2, "0")}-${String(dayAfter.getDate()).padStart(2, "0")}`;
    checkout.min = minCheckout;
    if (!checkout.value || checkout.value < minCheckout)
      checkout.value = minCheckout;
  });
});
const quickForm = $("#quickForm");
quickForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const checkin = $("#quickIn");
  const checkout = $("#quickOut");
  const guests = $("#quickGuests");
  const bIn = $("#bookingIn");
  const bOut = $("#bookingOut");
  const bGuests = $("#bookingGuests");
  if (!checkin?.value || !checkout?.value || checkout.value <= checkin.value) {
    checkout?.setCustomValidity("Check-out must be after check-in.");
    checkout?.reportValidity();
    checkout?.setCustomValidity("");
    return;
  }
  if (bIn && checkin) bIn.value = checkin.value;
  if (bOut && checkout) bOut.value = checkout.value;
  if (bGuests && guests) bGuests.value = guests.value;
  $("#booking")?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
});
$$(".room-select").forEach((button) =>
  button.addEventListener("click", () => {
    const roomSelect = $("#bookingRoom");
    if (roomSelect && button.dataset.room)
      roomSelect.value = button.dataset.room;
    $("#booking")?.scrollIntoView({ behavior: "smooth" });
  }),
);
$$(".filter").forEach((button) =>
  button.addEventListener("click", () => {
    $$(".filter").forEach((item) =>
      item.classList.toggle("active", item === button),
    );
    const filter = button.dataset.filter ?? "all";
    $$(".gallery-item").forEach((figure) =>
      figure.classList.toggle(
        "hidden",
        filter !== "all" && figure.dataset.category !== filter,
      ),
    );
  }),
);
const enquiryForm = $("#enquiryForm");
enquiryForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const getValue = (selector) => $(selector)?.value.trim() ?? "";
  const checkin = getValue("#bookingIn");
  const checkout = getValue("#bookingOut");
  if (!checkin || !checkout || checkout <= checkin) {
    const out = $("#bookingOut");
    out?.setCustomValidity("Check-out must be after check-in.");
    out?.reportValidity();
    out?.setCustomValidity("");
    return;
  }
  const message = [
    "Hello, I would like to enquire about staying at Infinity Homestay.",
    `Name: ${getValue("#guestName")}`,
    `Phone: ${getValue("#guestPhone")}`,
    `Check-in: ${checkin}`,
    `Check-out: ${checkout}`,
    `Guests: ${getValue("#bookingGuests")}`,
    `Room: ${getValue("#bookingRoom")}`,
    `Special requests: ${getValue("#bookingMessage") || "None"}`,
  ].join("\n");
  // Existing WhatsApp number from project; verify with the property before launch.
  const whatsappNumber = "919876543210";
  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer",
  );
});
const year = $("#year");
if (year) year.textContent = String(new Date().getFullYear());
