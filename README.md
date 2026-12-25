# Nami Agency

Landing de Nami Agency: webs, reservas online, cartas digitales con QR, redes sociales y mantenimiento para restaurantes y pequeños negocios. HTML, CSS y JS sin dependencias.

## Primeros pasos

```bash
git clone https://github.com/JoelPwreira/Nami-Agency.git
cd Nami-Agency
python3 -m http.server 8000
# abre http://localhost:8000
```

## Archivos

- `index.html` — contenido
- `styles.css` — diseño (colores al principio, en `:root`)
- `main.js` — animaciones
- `agendar/` — página para reservar una reunión
- `trabajos/` — capturas de los proyectos que se enseñan en la landing
- `aviso-legal/`, `privacidad/`, `cookies/` — páginas legales
- `fonts/` — fuentes alojadas en la propia web (licencia SIL OFL)
- `logo-nami.svg` — logo para fondos oscuros
- `favicon.svg` — símbolo (n + ola) para la pestaña y el calendario

## Calendario de reuniones

Los botones de agendar llevan a `/agendar`, que muestra la página de citas de Google Calendar.
El enlace se configura en `agendar/agendar.js`:

```js
const BOOKING_URL = "https://calendar.google.com/calendar/appointments/schedules/...";
```

Los horarios, la duración y los huecos libres se gestionan desde Google Calendar.
