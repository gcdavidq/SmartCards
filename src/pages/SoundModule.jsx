import { useState, useRef } from "react";
import { animals } from "../data/animals.js";
import BackButton from "../components/BackButton.jsx";
import LangButton from "../components/LangButton.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

/**
 * SoundModule.jsx
 * Displays a grid of animal cards. Clicking a card plays the animal sound
 * and triggers a bounce animation. Shows a friendly error if the MP3 is missing.
 */
export default function SoundModule() {
  const { t, lang } = useLanguage();
  // Track which card is currently bouncing (by animal id)
  const [bouncing, setBouncing] = useState(null);
  // Track sound error per animal id
  const [errors, setErrors] = useState({});
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  function handleCardClick(animal) {
    // Trigger bounce animation
    setBouncing(animal.id);
    setTimeout(() => setBouncing(null), 600);

    // Clear previous error for this animal
    setErrors((prev) => ({ ...prev, [animal.id]: false }));

    // Stop any currently playing audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(animal.soundFile);
    audioRef.current = audio;

    setIsPlaying(true);
    audio.addEventListener('ended', () => setIsPlaying(false));

    audio.play().catch(() => {
      // MP3 file not found or browser blocked autoplay
      setIsPlaying(false);
      setErrors((prev) => ({ ...prev, [animal.id]: true }));
    });
  }

  function handleStopSound() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }

  return (
    <div className="page-bg">
      <LangButton />
      <div className="container">
        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <BackButton />
          <button 
            className="stop-btn" 
            onClick={handleStopSound}
            disabled={!isPlaying}
            style={{ 
              opacity: isPlaying ? 1 : 0.5, 
              cursor: isPlaying ? 'pointer' : 'not-allowed',
              filter: isPlaying ? 'none' : 'grayscale(100%)'
            }}
          >
            ⏹ {t("stopSound") || "Detener"}
          </button>
        </div>

        {/* Header */}
        <header className="module-header">
          <h1>🔊 {t("sounds")}</h1>
          <p>{t("clickToListen")}</p>
        </header>

        {/* Animal grid */}
        <main>
          <div className="animals-grid">
            {animals.map((animal) => (
              <article
                key={animal.id}
                id={`sound-card-${animal.id}`}
                className={`animal-card ${bouncing === animal.id ? "bouncing" : ""}`}
                style={{ "--card-color": animal.color }}
                onClick={() => handleCardClick(animal)}
                role="button"
                tabIndex={0}
                aria-label={`Play sound for ${animal.name}`}
                onKeyDown={(e) => e.key === "Enter" && handleCardClick(animal)}
              >
                <img
                  src={animal.image}
                  alt={`Cartoon ${animal.name}`}
                  draggable="false"
                />
                <span className="card-name">
                  {animal.name}
                  {lang === "es" && (
                    <span style={{ display: "block", fontSize: "0.85rem", color: "var(--color-text-light)", fontFamily: "var(--font-body)", fontWeight: 600 }}>
                      ({animal.nameEs})
                    </span>
                  )}
                </span>

                {/* Friendly error message if MP3 is missing */}
                {errors[animal.id] && (
                  <span className="sound-error-badge" role="alert">
                    🔇 {t("soundError")}
                    <br />
                    {t("soundErrorMsg")} {animal.soundFile}
                    <br />
                    {t("soundErrorMsg2")}
                  </span>
                )}
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
