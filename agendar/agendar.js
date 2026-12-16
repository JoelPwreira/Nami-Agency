/* ==========================================================
   CALENDARIO DE REUNIONES (Google Calendar)
   ----------------------------------------------------------
   Pega aquí el enlace de vuestra página de citas. Debe empezar por
   https://calendar.google.com/calendar/
   (los enlaces cortos calendar.app.google no se pueden incrustar).
   ========================================================== */
const BOOKING_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2ge2mQ5evz4sGdgeu_-iLVyW7R9n45Fvq9v0je0C0fRinH_1MD-5GfNEhODAeGtWf9oF-u2B0J";

if (BOOKING_URL.startsWith("https://calendar.google.com/calendar/")) {
  const url = new URL(BOOKING_URL);
  document.getElementById("booking-link").href = url.href;
  document.getElementById("booking-alt").hidden = false;

  // El calendario instala cookies de Google: solo se carga si el visitante lo acepta.
  document.getElementById("booking-show").addEventListener("click", () => {
    url.searchParams.set("gv", "true"); // versión para incrustar
    const frame = document.createElement("iframe");
    frame.src = url.href;
    frame.title = "Calendario para reservar una reunión con Nami Agency";
    const box = document.getElementById("booking");
    box.classList.add("is-loading", "is-open");
    frame.addEventListener("load", () => box.classList.remove("is-loading"));
    box.replaceChildren(frame);
    frame.focus();
  });
}
