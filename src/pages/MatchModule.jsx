import { useState, useCallback, useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { animals } from "../data/animals.js";
import BackButton from "../components/BackButton.jsx";
import LangButton from "../components/LangButton.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

/**
 * shuffle – Returns a new array in a random order (Fisher-Yates).
 */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * MatchModule.jsx
 * Click-click matching game:
 *  - Left column: shuffled animal images
 *  - Right column: shuffled animal names
 *  - Select one image then one name. Correct → green + locked.
 *    Wrong → red flash + auto-reset after 800ms.
 *  - All matched → confetti + celebration modal.
 */
export default function MatchModule() {
  const { t, lang } = useLanguage();

  const [imageOrder, setImageOrder]     = useState(() => shuffle(animals));
  const [nameOrder, setNameOrder]       = useState(() => shuffle(animals));
  const [selectedImg, setSelectedImg]   = useState(null); // animal.id
  const [selectedName, setSelectedName] = useState(null); // animal.id
  const [matched, setMatched]           = useState(new Set());
  const [wrongPair, setWrongPair]       = useState(null); // { img, name }
  const [feedback, setFeedback]         = useState(null); // "correct" | "wrong"
  const [showCongrats, setShowCongrats] = useState(false);
  const total = animals.length;

  const containerRef = useRef(null);
  const [lines, setLines] = useState([]);

  // Calculate coordinates for lines between matched items
  const updateLines = useCallback(() => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    
    const newLines = Array.from(matched).map(id => {
      const imgEl = document.getElementById(`img-card-${id}`);
      const nameEl = document.getElementById(`name-card-${id}`);
      const animalData = animals.find((a) => a.id === id);
      
      if (imgEl && nameEl && animalData) {
        const imgRect = imgEl.getBoundingClientRect();
        const nameRect = nameEl.getBoundingClientRect();
        
        return {
          id,
          color: animalData.color,
          // Calculate center-right of image card and center-left of name card relative to container
          x1: imgRect.right - containerRect.left,
          y1: imgRect.top + (imgRect.height / 2) - containerRect.top,
          x2: nameRect.left - containerRect.left,
          y2: nameRect.top + (nameRect.height / 2) - containerRect.top
        };
      }
      return null;
    }).filter(Boolean);
    
    setLines(newLines);
  }, [matched]);

  // Update lines when matches change or window resizes
  useEffect(() => {
    // Slight delay to allow CSS transitions to finish before measuring
    const timeoutId = setTimeout(updateLines, 50);
    window.addEventListener("resize", updateLines);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", updateLines);
    };
  }, [updateLines, matched, imageOrder, nameOrder]);

  // When we have both selected, evaluate the match
  useEffect(() => {
    if (selectedImg !== null && selectedName !== null) {
      if (selectedImg === selectedName) {
        // Correct!
        const newMatched = new Set([...matched, selectedImg]);
        setMatched(newMatched);
        setFeedback("correct");
        setSelectedImg(null);
        setSelectedName(null);
        setTimeout(() => setFeedback(null), 900);

        if (newMatched.size === total) {
          // All matched – fire confetti after a short delay
          setTimeout(() => {
            confetti({
              particleCount: 180,
              spread: 100,
              origin: { y: 0.55 },
              colors: ["#FF6B35", "#FFD166", "#06D6A0", "#A855F7", "#FF8FAB"],
            });
            setShowCongrats(true);
          }, 400);
        }
      } else {
        // Wrong
        setWrongPair({ img: selectedImg, name: selectedName });
        setFeedback("wrong");
        setTimeout(() => {
          setSelectedImg(null);
          setSelectedName(null);
          setWrongPair(null);
          setFeedback(null);
        }, 800);
      }
    }
  }, [selectedImg, selectedName]); // eslint-disable-line

  const handleImageClick = useCallback(
    (id) => {
      if (matched.has(id) || wrongPair) return;
      setSelectedImg((prev) => (prev === id ? null : id));
    },
    [matched, wrongPair]
  );

  const handleNameClick = useCallback(
    (id) => {
      if (matched.has(id) || wrongPair) return;
      setSelectedName((prev) => (prev === id ? null : id));
    },
    [matched, wrongPair]
  );

  function resetGame() {
    setImageOrder(shuffle(animals));
    setNameOrder(shuffle(animals));
    setSelectedImg(null);
    setSelectedName(null);
    setMatched(new Set());
    setWrongPair(null);
    setFeedback(null);
    setShowCongrats(false);
  }

  const progress = Math.round((matched.size / total) * 100);

  return (
    <div className="page-bg">
      <LangButton />

      {/* Feedback toast */}
      {feedback && (
        <div
          className={`feedback-toast ${feedback}`}
          role="status"
          aria-live="polite"
        >
          {feedback === "correct" ? t("correct") : t("tryAgain")}
        </div>
      )}

      {/* Congrats modal */}
      {showCongrats && (
        <div className="congrats-overlay" role="dialog" aria-modal="true">
          <div className="congrats-box">
            <span className="congrats-emoji">🎉</span>
            <h2>{t("congrats")}</h2>
            <p>{t("congratsMsg")}</p>
            <button
              id="play-again-btn"
              className="btn-play-again"
              onClick={resetGame}
            >
              {t("playAgain")}
            </button>
          </div>
        </div>
      )}

      <div className="container">
        <BackButton />

        <header className="module-header">
          <h1>🎯 {t("matchTitle")}</h1>
          <p>{t("matchSubtitle")}</p>

          {/* Progress bar */}
          <div style={{ maxWidth: 400, margin: "0.8rem auto 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--color-text-light)", fontWeight: 700, marginBottom: "0.3rem" }}>
              <span>{t("score")}: {matched.size}/{total}</span>
              <span>{progress}%</span>
            </div>
            <div className="progress-bar-wrap">
              <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </header>

        <main>
          <div className="match-layout" ref={containerRef}>
            {/* SVG Overlay for matched lines */}
            <svg className="match-lines-svg">
              {lines.map((line) => (
                <line
                  key={line.id}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  className="match-line"
                  style={{ stroke: line.color }}
                />
              ))}
            </svg>

            {/* Left – Images */}
            <div className="match-column">
              <p className="match-column-label">🖼️ {t("animals")}</p>
              <div className="match-cards-wrap">
                {imageOrder.map((animal) => {
                const isSelected = selectedImg === animal.id;
                const isMatched  = matched.has(animal.id);
                const isWrong    = wrongPair?.img === animal.id;
                return (
                  <button
                    key={animal.id}
                    id={`img-card-${animal.id}`}
                    className={`match-image-card ${isSelected ? "selected" : ""} ${isMatched ? "matched" : ""} ${isWrong ? "wrong" : ""}`}
                    onClick={() => handleImageClick(animal.id)}
                    aria-pressed={isSelected}
                    aria-label={`Image of ${animal.name}`}
                    disabled={isMatched}
                    style={{
                      width: "100%",
                      backgroundColor: isMatched ? `${animal.color}1A` : "white",
                      borderColor: isMatched ? animal.color : undefined,
                    }}
                  >
                    <img
                      src={animal.image}
                      alt={`Cartoon ${animal.name}`}
                      draggable="false"
                    />
                    {isMatched && <span style={{ fontSize: "1.3rem" }}>✅</span>}
                  </button>
                );
              })}
              </div>
            </div>

            {/* Right – Names */}
            <div className="match-column">
              <p className="match-column-label">📝 {t("names")}</p>
              <div className="match-cards-wrap">
                {nameOrder.map((animal) => {
                const isSelected = selectedName === animal.id;
                const isMatched  = matched.has(animal.id);
                const isWrong    = wrongPair?.name === animal.id;
                return (
                  <button
                    key={animal.id}
                    id={`name-card-${animal.id}`}
                    className={`match-name-card ${isSelected ? "selected" : ""} ${isMatched ? "matched" : ""} ${isWrong ? "wrong" : ""}`}
                    onClick={() => handleNameClick(animal.id)}
                    aria-pressed={isSelected}
                    aria-label={`Name: ${animal.name}`}
                    disabled={isMatched}
                    style={{
                      width: "100%",
                      backgroundColor: isMatched ? `${animal.color}1A` : undefined,
                      borderColor: isMatched ? animal.color : undefined,
                    }}
                  >
                    {animal.emoji} {animal.name}
                    {lang === "es" && !isMatched && (
                      <span style={{ fontSize: "0.75rem", display: "block", color: "var(--color-text-light)", fontFamily: "var(--font-body)", fontWeight: 600 }}>
                        ({animal.nameEs})
                      </span>
                    )}
                  </button>
                );
              })}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
