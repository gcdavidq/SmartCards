/**
 * LanguageContext.jsx
 * Provides bilingual (ES/EN) support throughout the app.
 * Any component can call useLanguage() to get { lang, toggleLang, t }
 * where t(key) returns the translated string for the current language.
 */

import { createContext, useContext, useState } from "react";

const translations = {
  es: {
    appTitle: "SmartCards",
    appSubtitle: "¡Aprende animales en inglés!",
    sounds: "Sonidos",
    soundsDesc: "Escucha los sonidos de los animales",
    match: "Emparejar",
    matchDesc: "Une la imagen con el nombre correcto",
    videos: "Videos",
    videosDesc: "Mira a los animales en su hábitat",
    // Pronunciation module
    pronunciation: "Pronunciación",
    pronunciationDesc: "Aprende a pronunciar cada animal",
    clickToSpeak: "¡Toca para pronunciar!",
    phonetic: "Fonética IPA",
    syllables: "Sílabas",
    phoneticEs: "Cómo suena en español",
    listenOnCambridge: "Escuchar en Cambridge",
    speakingNow: "Pronunciando...",
    speechUnsupported: "Tu navegador no soporta síntesis de voz. Usa Chrome o Edge.",
    backHome: "🏠 Inicio",
    clickToListen: "¡Toca para escuchar!",
    soundError: "Sonido no disponible",
    soundErrorMsg: "Coloca el archivo",
    soundErrorMsg2: "en /public/sounds/",
    stopSound: "Detener sonido",
    // Match module
    matchTitle: "¡Emparejar!",
    matchSubtitle: "Une cada imagen con su nombre en inglés",
    animals: "Animales",
    names: "Nombres",
    correct: "¡Correcto! 🎉",
    tryAgain: "¡Inténtalo de nuevo! 🌟",
    congrats: "¡Felicitaciones!",
    congratsMsg: "¡Emparejaste todos los animales! Eres increíble 🌟",
    playAgain: "¡Jugar de nuevo!",
    score: "Puntos",
    // Video module
    videoTitle: "Videos de Animales",
    videoSubtitle: "Toca un animal para ver su video",
    watchVideo: "Ver video",
    closeVideo: "Cerrar",
    // Lang button
    langBtn: "English",
  },
  en: {
    appTitle: "SmartCards",
    appSubtitle: "Learn animals in English!",
    sounds: "Sounds",
    soundsDesc: "Listen to animal sounds",
    match: "Matching",
    matchDesc: "Match the image to the correct name",
    videos: "Videos",
    videosDesc: "Watch animals in their habitat",
    // Pronunciation module
    pronunciation: "Pronunciation",
    pronunciationDesc: "Learn how to pronounce each animal",
    clickToSpeak: "Tap to hear the pronunciation!",
    phonetic: "IPA Phonetics",
    syllables: "Syllables",
    phoneticEs: "Sounds like in Spanish",
    listenOnCambridge: "Listen on Cambridge",
    speakingNow: "Speaking...",
    speechUnsupported: "Your browser doesn't support speech synthesis. Use Chrome or Edge.",
    backHome: "🏠 Home",
    clickToListen: "Tap to listen!",
    soundError: "Sound unavailable",
    soundErrorMsg: "Place the file",
    soundErrorMsg2: "in /public/sounds/",
    stopSound: "Stop sound",
    // Match module
    matchTitle: "Matching Game!",
    matchSubtitle: "Match each image to its English name",
    animals: "Animals",
    names: "Names",
    correct: "Correct! 🎉",
    tryAgain: "Try again! 🌟",
    congrats: "Congratulations!",
    congratsMsg: "You matched all the animals! You are amazing 🌟",
    playAgain: "Play again!",
    score: "Score",
    // Video module
    videoTitle: "Animal Videos",
    videoSubtitle: "Tap an animal to watch its video",
    watchVideo: "Watch video",
    closeVideo: "Close",
    // Lang button
    langBtn: "Español",
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("es");

  const toggleLang = () => setLang((prev) => (prev === "es" ? "en" : "es"));

  const t = (key) => translations[lang][key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
