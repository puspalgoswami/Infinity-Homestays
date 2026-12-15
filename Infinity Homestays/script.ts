// Infinity Homestay MVP interactions. Compile with `npm run build` to refresh script.js.
const $ = <T extends HTMLElement>(selector: string): T | null => document.querySelector<T>(selector);
const $$ = <T extends HTMLElement>(selector: string): T[] => Array.from(document.querySelectorAll<T>(selector));

const header = $('#header');
const menuToggle = $('#menuToggle');
const nav = $('#nav');

function setHeaderState(): void {
  header?.classList.toggle('scrolled', window.scrollY > 30);
}
window.addEventListener('scroll', setHeaderState, { passive: true });
setHeaderState();

menuToggle?.addEventListener('click', () => {
  const open = nav?.classList.toggle('open') ?? false;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
}));

const todayISO = (): string => {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
};
const tomorrowISO = (): string => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const localDate = new Date(tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
};
const datePairs: Array<[HTMLInputElement | null, HTMLInputElement | null]> = [
  [$('#quickIn'), $('#quickOut')], [$('#bookingIn'), $('#bookingOut')]
];
datePairs.forEach(([checkin, checkout]) => {
  if (!checkin || !checkout) return;
  checkin.min = todayISO();
  checkout.min = tomorrowISO();
  checkin.addEventListener('change', () => {
    if (!checkin.value) return;
    const dayAfter = new Date(`${checkin.value}T12:00:00`);
    dayAfter.setDate(dayAfter.getDate() + 1);
    const minCheckout = `${dayAfter.getFullYear()}-${String(dayAfter.getMonth() + 1).padStart(2, '0')}-${String(dayAfter.getDate()).padStart(2, '0')}`;
    checkout.min = minCheckout;
    if (!checkout.value || checkout.value < minCheckout) checkout.value = minCheckout;
  });
});
const quickForm = $('#quickForm');
quickForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const checkin = $('#quickIn') as HTMLInputElement | null;
  const checkout = $('#quickOut') as HTMLInputElement | null;
  const guests = $('#quickGuests') as HTMLSelectElement | null;
  const bIn = $('#bookingIn') as HTMLInputElement | null;
  const bOut = $('#bookingOut') as HTMLInputElement | null;
  const bGuests = $('#bookingGuests') as HTMLSelectElement | null;
  if (!checkin?.value || !checkout?.value || checkout.value <= checkin.value) {
    checkout?.setCustomValidity('Check-out must be after check-in.'); checkout?.reportValidity(); checkout?.setCustomValidity(''); return;
  }
  if (bIn && checkin) bIn.value = checkin.value;
  if (bOut && checkout) bOut.value = checkout.value;
  if (bGuests && guests) bGuests.value = guests.value;
  $('#booking')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
$$<HTMLButtonElement>('.room-select').forEach((button) => button.addEventListener('click', () => {
  const roomSelect = $('#bookingRoom') as HTMLSelectElement | null;
  if (roomSelect && button.dataset.room) roomSelect.value = button.dataset.room;
  $('#booking')?.scrollIntoView({ behavior: 'smooth' });
}));
$$<HTMLButtonElement>('.filter').forEach((button) => button.addEventListener('click', () => {
  $$('.filter').forEach((item) => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter ?? 'all';
  $$('.gallery-item').forEach((figure) => figure.classList.toggle('hidden', filter !== 'all' && figure.dataset.category !== filter));
}));
const enquiryForm = $('#enquiryForm') as HTMLFormElement | null;
enquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const getValue = (selector: string): string => ($(selector) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null)?.value.trim() ?? '';
  const checkin = getValue('#bookingIn');
  const checkout = getValue('#bookingOut');
  if (!checkin || !checkout || checkout <= checkin) {
    const out = $('#bookingOut') as HTMLInputElement | null;
    out?.setCustomValidity('Check-out must be after check-in.'); out?.reportValidity(); out?.setCustomValidity(''); return;
  }
  const message = [
    'Hello, I would like to enquire about staying at Infinity Homestay.',
    `Name: ${getValue('#guestName')}`,
    `Phone: ${getValue('#guestPhone')}`,
    `Check-in: ${checkin}`,
    `Check-out: ${checkout}`,
    `Guests: ${getValue('#bookingGuests')}`,
    `Room: ${getValue('#bookingRoom')}`,
    `Special requests: ${getValue('#bookingMessage') || 'None'}`
  ].join('\n');
  // Existing WhatsApp number from project; verify with the property before launch.
  const whatsappNumber = '919876543210';
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
const year = $('#year');
if (year) year.textContent = String(new Date().getFullYear());
