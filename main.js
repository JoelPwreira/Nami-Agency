/* ==========================================================
   CONFIGURACIÓN DEL CALENDARIO
   ----------------------------------------------------------
   Pon aquí tu enlace de Cal.com (lo que va después de "cal.com/").
   Ejemplo: si tu página de reservas es https://cal.com/nami-agency/30min
   escribe "nami-agency/30min".
   ========================================================== */
const CAL_LINK = "nami-agency/30min";
const CAL_BRAND_COLOR = "#FF6B5B";

/* ---------- Año del pie ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Nav al hacer scroll ---------- */
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Animaciones de entrada ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-in"));
}

/* ---------- Brillo que sigue al ratón en las tarjetas ---------- */
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

/* ---------- Calendario (Cal.com) ---------- */
const calUrl = `https://cal.com/${CAL_LINK}`;
document.getElementById("cal-open").href = calUrl;

let calStarted = false;
function loadCalendar() {
  if (calStarted) return;
  calStarted = true;

  // Código oficial de Cal.com para incrustar el calendario
  (function (C, A, L) {
    let p = function (a, ar) { a.q.push(ar); };
    let d = C.document;
    C.Cal = C.Cal || function () {
      let cal = C.Cal; let ar = arguments;
      if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; }
      if (ar[0] === L) {
        const api = function () { p(api, arguments); };
        const namespace = ar[1]; api.q = api.q || [];
        if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); }
        else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");

  Cal("init", "reunion", { origin: "https://cal.com" });
  Cal.ns.reunion("inline", {
    elementOrSelector: "#cal-inline",
    calLink: CAL_LINK,
    config: { layout: "month_view", theme: "light" },
  });
  Cal.ns.reunion("ui", {
    theme: "light",
    cssVarsPerTheme: { light: { "cal-brand": CAL_BRAND_COLOR } },
    hideEventTypeDetails: false,
    layout: "month_view",
  });
  Cal.ns.reunion("on", {
    action: "linkReady",
    callback: () => document.querySelector(".cal-loading")?.remove(),
  });
  Cal.ns.reunion("on", { action: "linkFailed", callback: showCalFallback });
}

// Si el calendario no carga (enlace mal puesto, sin conexión…),
// mostramos un aviso bonito con un botón a la página de reservas.
function showCalFallback() {
  const box = document.getElementById("cal-inline");
  box.innerHTML = `
    <div class="cal-fallback">
      <div class="cal-fallback__icon">
        <svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </div>
      <b>Reserva tu llamada</b>
      <p>Elige día y hora en nuestro calendario y te enviaremos la invitación al momento.</p>
      <a class="btn btn--coral" href="${calUrl}" target="_blank" rel="noopener">Ver horarios disponibles</a>
    </div>`;
}

// Cargamos el calendario cuando el visitante se acerca a la sección
// (la página carga más rápido) o al pulsar cualquier botón "Agendar".
const agenda = document.getElementById("agenda");
if ("IntersectionObserver" in window) {
  const calIo = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { loadCalendar(); calIo.disconnect(); }
  }, { rootMargin: "600px 0px" });
  calIo.observe(agenda);
} else {
  loadCalendar();
}
document.querySelectorAll('a[href="#agenda"]').forEach((a) => a.addEventListener("click", loadCalendar));
