# Nami Agency

Landing de Nami, agencia de marketing B2B. HTML, CSS y JS sin dependencias.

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
- `main.js` — animaciones y calendario
- `logo-nami.svg` — logo para fondos oscuros
- `favicon.svg` — símbolo (n + ola) para la pestaña y el calendario

## Calendario de reuniones

El botón «Agendar una reunión» lleva al calendario de Cal.com incrustado al final de la página.
Para conectarlo a tu cuenta, cambia esta línea al principio de `main.js`:

```js
const CAL_LINK = "nami-agency/30min";
```

Si el enlace no existe, la página muestra un botón «Ver horarios disponibles» en vez del calendario.
