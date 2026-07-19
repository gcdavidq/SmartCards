# FlashCards 🐾 – Aprende Animales en Inglés

Aplicación web interactiva para niños que están aprendiendo vocabulario de animales en inglés.

## 🚀 Cómo correr el proyecto

```bash
npm install
npm run dev
```

La app estará disponible en `http://localhost:5173`

## 🔊 Archivos de audio (acción manual requerida)

Coloca 5 archivos MP3 cortos en la carpeta `/public/sounds/`:

| Archivo           | Animal     | Fuente sugerida                        |
|-------------------|------------|----------------------------------------|
| `lion.mp3`        | León       | https://freesound.org (busca "lion roar") |
| `giraffe.mp3`     | Jirafa     | https://freesound.org (busca "giraffe") |
| `crocodile.mp3`   | Cocodrilo  | https://freesound.org (busca "crocodile") |
| `monkey.mp3`      | Mono       | https://freesound.org (busca "monkey") |
| `zebra.mp3`       | Cebra      | https://freesound.org (busca "zebra") |

> Si un MP3 no está disponible, la app mostrará un mensaje amigable en su lugar (no crashea).

## ➕ Cómo agregar un nuevo animal

1. **Edita `src/data/animals.js`** y agrega un nuevo objeto al array:
   ```js
   {
     id: "elephant",          // identificador único en minúsculas
     name: "Elephant",        // nombre en inglés
     nameEs: "Elefante",      // nombre en español
     emoji: "🐘",
     image: "/images/elephant.png",     // ruta en /public/images/
     soundFile: "/sounds/elephant.mp3", // ruta en /public/sounds/
     videoUrl: "https://www.youtube.com/embed/TU_VIDEO_ID?autoplay=1&rel=0",
     color: "#64748B",        // color acento de la tarjeta (hex)
   }
   ```
2. **Agrega la imagen** del animal en `/public/images/elephant.png` (ilustración cartoon, PNG transparente ~300×300px).
3. **Agrega el audio** en `/public/sounds/elephant.mp3` (máx ~5 segundos).
4. **¡Listo!** No es necesario modificar ningún componente. La app detecta el array dinámicamente.

## 🏗️ Estructura del proyecto

```
FLASHCARDS/
├── public/
│   ├── images/         ← Ilustraciones cartoon (PNG)
│   └── sounds/         ← Sonidos de animales (MP3)
├── src/
│   ├── context/
│   │   └── LanguageContext.jsx  ← Textos ES/EN + toggle
│   ├── data/
│   │   └── animals.js           ← ⭐ Fuente de verdad de los datos
│   ├── components/
│   │   ├── BackButton.jsx
│   │   └── LangButton.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── SoundModule.jsx
│   │   ├── MatchModule.jsx
│   │   └── VideoModule.jsx
│   ├── App.jsx         ← Router principal
│   ├── main.jsx        ← Entry point
│   └── index.css       ← Sistema de diseño global
├── index.html
└── vite.config.js
```

## 🌐 Idiomas

La app incluye un botón **🌐** en la esquina superior derecha para cambiar entre Español e Inglés.  
Para agregar un nuevo idioma, edita el objeto `translations` en `src/context/LanguageContext.jsx`.

## 📦 Build para producción

```bash
npm run build
```

Los archivos estáticos quedan en `/dist` y pueden desplegarse en Vercel, Netlify o cualquier hosting estático.
