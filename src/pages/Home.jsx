import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import LangButton from "../components/LangButton.jsx";

/**
 * Home.jsx – Landing page with the 3 module cards.
 */
export default function Home() {
  const { t } = useLanguage();

  const modules = [
    {
      id: "sounds",
      to: "/sounds",
      icon: "🔊",
      titleKey: "sounds",
      descKey: "soundsDesc",
    },
    {
      id: "match",
      to: "/match",
      icon: "🎯",
      titleKey: "match",
      descKey: "matchDesc",
    },
    {
      id: "videos",
      to: "/videos",
      icon: "🎬",
      titleKey: "videos",
      descKey: "videosDesc",
    },
    {
      id: "pronunciation",
      to: "/pronunciation",
      icon: "🗣️",
      titleKey: "pronunciation",
      descKey: "pronunciationDesc",
    },
  ];

  return (
    <div className="page-bg">
      <LangButton />
      <div className="container">
        {/* Hero */}
        <header className="home-hero">
          <span className="hero-emoji">🐾</span>
          <h1>{t("appTitle")}</h1>
          <p>{t("appSubtitle")}</p>
        </header>

        {/* Module cards */}
        <main>
          <div className="modules-grid">
            {modules.map((mod) => (
              <Link
                key={mod.id}
                id={`module-card-${mod.id}`}
                to={mod.to}
                className="module-card"
                aria-label={`Go to ${t(mod.titleKey)} module`}
              >
                <span className="module-icon">{mod.icon}</span>
                <h2>{t(mod.titleKey)}</h2>
                <p>{t(mod.descKey)}</p>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
