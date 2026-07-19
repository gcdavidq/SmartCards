import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";

/**
 * BackButton – always-visible "Home" button inside each module.
 * Uses a Link to navigate back to "/" without a full page reload.
 */
export default function BackButton() {
  const { t } = useLanguage();
  return (
    <Link id="back-home-btn" to="/" className="back-btn" aria-label="Go back to home">
      {t("backHome")}
    </Link>
  );
}
