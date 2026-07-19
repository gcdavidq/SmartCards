import { useState } from "react";
import { animals } from "../data/animals.js";
import BackButton from "../components/BackButton.jsx";
import LangButton from "../components/LangButton.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

/**
 * VideoModule.jsx
 * Grid of animal cards. Clicking opens a modal with a YouTube embed.
 * Pressing ESC or clicking the overlay closes the modal.
 */
export default function VideoModule() {
  const { t, lang } = useLanguage();
  const [activeAnimal, setActiveAnimal] = useState(null);

  function openVideo(animal) {
    setActiveAnimal(animal);
  }

  function closeVideo() {
    setActiveAnimal(null);
  }

  // Close on ESC key
  function handleOverlayKeyDown(e) {
    if (e.key === "Escape") closeVideo();
  }

  return (
    <div className="page-bg">
      <LangButton />

      {/* Video modal */}
      {activeAnimal && (
        <div
          className="video-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Video of ${activeAnimal.name}`}
          onClick={closeVideo}
          onKeyDown={handleOverlayKeyDown}
          tabIndex={-1}
        >
          <div
            className="video-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="video-modal-header">
              <h3>
                {activeAnimal.emoji} {activeAnimal.name}
                {lang === "es" && (
                  <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "1rem", opacity: 0.7, marginLeft: "0.5rem" }}>
                    ({activeAnimal.nameEs})
                  </span>
                )}
              </h3>
              <button
                id="close-video-btn"
                className="video-close-btn"
                onClick={closeVideo}
                aria-label="Close video"
              >
                ✕ {t("closeVideo")}
              </button>
            </div>
            <div className="video-iframe-wrap">
              <iframe
                id={`video-iframe-${activeAnimal.id}`}
                src={activeAnimal.videoUrl}
                title={`${activeAnimal.name} video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      <div className="container">
        <BackButton />

        <header className="module-header">
          <h1>🎬 {t("videoTitle")}</h1>
          <p>{t("videoSubtitle")}</p>
        </header>

        <main>
          <div className="animals-grid">
            {animals.map((animal) => (
              <article
                key={animal.id}
                id={`video-card-${animal.id}`}
                className="animal-card"
                style={{ "--card-color": animal.color }}
                onClick={() => openVideo(animal)}
                role="button"
                tabIndex={0}
                aria-label={`Watch video for ${animal.name}`}
                onKeyDown={(e) => e.key === "Enter" && openVideo(animal)}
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
                {/* Play button badge */}
                <span
                  style={{
                    background: animal.color,
                    color: "white",
                    borderRadius: "999px",
                    padding: "0.3rem 1rem",
                    fontSize: "0.85rem",
                    fontFamily: "var(--font-heading)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  ▶ {t("watchVideo")}
                </span>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
