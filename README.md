# La Cabaña del Tata – Jardín de Eventos

Sitio web de conversión para el Jardín de Eventos "La Cabaña del Tata" en Huixquilucan de Degollado, Estado de México.

## Estructura del proyecto

```
jardindelT/
├── index.html          # Página principal (single-page)
├── css/
│   └── styles.css      # Estilos completos
├── js/
│   └── main.js         # Interactividad (calendario, formularios, galería)
├── images/             # Carpeta para fotos, videos y assets
│   └── favicon.svg
└── README.md
```

## Cómo configurar

### 1. Número de WhatsApp
En `js/main.js`, cambia la constante `WHATSAPP_NUMBER`:
```js
const WHATSAPP_NUMBER = '521XXXXXXXXXX'; // Tu número real con código de país
```

También actualiza los enlaces de WhatsApp en `index.html` (busca `wa.me/`).

### 2. Google Analytics
En `index.html`, reemplaza `G-XXXXXXXXXX` con tu ID real de Google Analytics.

### 3. Meta Pixel (Facebook)
En `index.html`, reemplaza `PIXEL_ID` con tu ID de píxel de Meta.

### 4. Fechas reservadas
En `js/main.js`, actualiza los arrays `BOOKED_DATES` y `FEW_LEFT_DATES` con las fechas reales:
```js
const BOOKED_DATES = ['2026-05-02', '2026-05-09', ...];
const FEW_LEFT_DATES = ['2026-05-30', ...];
```

### 5. Fotos y videos reales
Reemplaza los placeholders en `index.html`:
- **Hero:** Descomenta la etiqueta `<video>` y agrega `images/hero-video.mp4`
- **Espacios:** Agrega fotos reales en cada `.space-img`
- **Galería:** Reemplaza los `.gallery-placeholder` con `<img>` reales
- **Tour 360°:** Agrega el iframe de Google Street View o Matterport

### 6. Mapa de Google
En `index.html`, actualiza el `<iframe>` del mapa con las coordenadas exactas de tu ubicación.

### 7. Precios
Actualiza los precios en la sección de paquetes según tus tarifas reales.

### 8. Teléfono
Busca y reemplaza `55 1234 5678` y `+525512345678` con tu número real.

### 9. Información Schema.org
Actualiza el JSON-LD en el `<head>` con tus datos reales (dirección, teléfono, URL).

## Secciones incluidas

1. **Hero** – Video/slider con CTA principal y lead magnet
2. **Barra de urgencia** – Contador de fechas disponibles
3. **Espacios** – 3 cards + tabla comparativa de capacidades
4. **Galería** – Filtrable por tipo de evento
5. **Paquetes y Precios** – 3 paquetes escalonados con precios visibles
6. **Calendario interactivo** – Fechas libres/ocupadas en tiempo real
7. **FAQ** – Organizado por categorías (7 temas, schema.org para Google)
8. **Reseñas** – Con nombre, fecha y puntuación (schema.org)
9. **Tour Virtual 360°** – Placeholder para Google Street View / Matterport
10. **Formulario de Reserva** – 5 campos + envío a WhatsApp
11. **Lead Magnet** – Descarga de guía con captura de email
12. **Mapa** – Google Maps embebido
13. **Footer** – Contacto, horarios, legal, redes sociales
14. **WhatsApp flotante** – Chat directo con mensaje predefinido

## Automatizaciones incluidas

- **Meta Pixel** – Tracking de eventos (PageView, Lead)
- **Google Analytics** – Seguimiento de conversiones
- **Schema.org** – FAQPage + EventVenue + AggregateRating para SEO
- **WhatsApp automático** – Mensaje pre-rellenado con datos del formulario
- **Toast de confirmación** – Feedback visual al enviar formulario
- **Animaciones scroll** – Intersection Observer para entrada de elementos

## Para producción

- Conecta el formulario a un backend (API, Google Sheets, o CRM)
- Conecta el lead magnet a un servicio de email marketing (Mailchimp, Brevo)
- Configura el calendario con Google Calendar API para sincronización automática
- Agrega certificado SSL (HTTPS obligatorio)
- Comprime y optimiza todas las imágenes (WebP)
- Configura un CDN para mejor velocidad

## Diseñado por
[Devifly](https://devifly.dev)
