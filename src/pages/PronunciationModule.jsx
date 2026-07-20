import { useState, useEffect, useRef } from "react";
import { animals } from "../data/animals.js";
import BackButton from "../components/BackButton.jsx";
import LangButton from "../components/LangButton.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

/**
 * PronunciationModule.jsx
 *
 * Displays a grid of animal cards. Clicking a card:
 *  1. Uses the Web Speech API (window.speechSynthesis) to pronounce the
 *     animal's name in English (en-US, default system voice).
 *  2. Shows a sound-wave animation while speaking.
 *  3. Displays the IPA phonetic transcription, Spanish phonetic
 *     approximation, and syllable breakdown.
 *  4. Provides a link to the Cambridge Dictionary entry for reference.
 */
export default function PronunciationModule() {
  const { t, lang } = useLanguage();

  // ID of the animal currently being spoken
  const [speakingId, setSpeakingId] = useState(null);
  // ID of the card being bounced
  const [bouncing, setBouncing] = useState(null);
  // Whether the browser supports speechSynthesis
  const [supported] = useState(() => "speechSynthesis" in window);

  // Keep a reference to the current utterance so we can cancel it
  const utteranceRef = useRef(null);

  // Cancel speech when the component unmounts (e.g. user navigates away)
  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel();
    };
  }, [supported]);

  // ------------------------------------------------------------------ //
  //  Speak a word using the Web Speech API
  // ------------------------------------------------------------------ //
  function speakAnimal(animal) {
    if (!supported) return;

    // Stop any current speech
    window.speechSynthesis.cancel();

    // Bounce animation
    setBouncing(animal.id);
    setTimeout(() => setBouncing(null), 600);

    const utterance = new SpeechSynthesisUtterance(animal.name);
    utterance.lang = "en-US";
    utterance.rate = 0.85;   // slightly slower for clarity
    utterance.pitch = 1.0;

    utterance.onstart = () => setSpeakingId(animal.id);
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }

  function handleStop() {
    if (supported) window.speechSynthesis.cancel();
    setSpeakingId(null);
  }

  // ------------------------------------------------------------------ //
  //  Render
  // ------------------------------------------------------------------ //
  return (
    <div className="page-bg">
      <LangButton />

      <div className="container">
        {/* Navigation row */}
        <div className="pron-nav-row">
          <BackButton />
          <button
            className="stop-btn"
            onClick={handleStop}
            disabled={!speakingId}
            style={{
              opacity: speakingId ? 1 : 0.5,
              cursor: speakingId ? "pointer" : "not-allowed",
              filter: speakingId ? "none" : "grayscale(100%)",
            }}
          >
            ⏹ {t("stopSound") || "Detener"}
          </button>
        </div>

        {/* Header */}
        <header className="module-header">
          <h1>🗣️ {t("pronunciation")}</h1>
          <p>{t("clickToSpeak")}</p>
          {!supported && (
            <p className="pron-unsupported-notice">
              ⚠️ {t("speechUnsupported") || "Tu navegador no soporta síntesis de voz. Usa Chrome o Edge."}
            </p>
          )}
        </header>

        {/* Animal grid */}
        <main>
          <div className="animals-grid pron-grid">
            {animals.map((animal) => {
              const isCurrentlySpeaking = speakingId === animal.id;

              return (
                <article
                  key={animal.id}
                  id={`pron-card-${animal.id}`}
                  className={`animal-card pron-card ${bouncing === animal.id ? "bouncing" : ""} ${isCurrentlySpeaking ? "pron-card--speaking" : ""}`}
                  style={{ "--card-color": animal.color }}
                  onClick={() => speakAnimal(animal)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Pronounce ${animal.name}`}
                  onKeyDown={(e) => e.key === "Enter" && speakAnimal(animal)}
                >
                  {/* Animal image */}
                  <div className="pron-image-wrap">
                    <img
                      src={animal.image}
                      alt={`Cartoon ${animal.name}`}
                      draggable="false"
                    />
                    {/* Sound wave rings – visible while speaking */}
                    {isCurrentlySpeaking && (
                      <span className="pron-wave-ring" aria-hidden="true" />
                    )}
                  </div>

                  {/* Name */}
                  <span className="card-name">
                    {animal.name}
                    {lang === "es" && (
                      <span
                        style={{
                          display: "block",
                          fontSize: "0.82rem",
                          color: "var(--color-text-light)",
                          fontFamily: "var(--font-body)",
                          fontWeight: 600,
                        }}
                      >
                        ({animal.nameEs})
                      </span>
                    )}
                  </span>

                  {/* IPA phonetic transcription */}
                  <div className="pron-phonetic-block">
                    <span className="pron-label">{t("phonetic")}</span>
                    <span className="pron-ipa">{animal.phonetic}</span>
                  </div>



                  {/* Speaking indicator */}
                  {isCurrentlySpeaking && (
                    <span className="pron-speaking-badge" role="status">
                      🔊 {t("speakingNow")}
                    </span>
                  )}

                  {/* Speaker icon hint */}
                  {!isCurrentlySpeaking && (
                    <span className="pron-tap-hint" aria-hidden="true">
                      🔊
                    </span>
                  )}

                  {/* Cambridge Dictionary link (stops propagation so card click doesn't re-fire) */}
                  <a
                    href={animal.cambridgeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pron-cambridge-link"
                    id={`cambridge-link-${animal.id}`}
                    aria-label={`Open Cambridge Dictionary for ${animal.name}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    📖 {t("listenOnCambridge")}
                  </a>
                </article>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
