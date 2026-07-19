import { useLanguage } from "../context/LanguageContext.jsx";

/**
 * LangButton – fixed language toggle, always visible.
 * Renders a 🌐 flag + label that toggles between ES and EN.
 */
export default function LangButton() {
  const { toggleLang, t } = useLanguage();
  return (
    <button
      id="lang-toggle-btn"
      className="lang-btn"
      onClick={toggleLang}
      aria-label="Toggle language"
    >
      🌐 {t("langBtn")}
    </button>
  );
}
