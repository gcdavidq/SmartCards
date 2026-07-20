import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import SoundModule from "./pages/SoundModule.jsx";
import MatchModule from "./pages/MatchModule.jsx";
import VideoModule from "./pages/VideoModule.jsx";
import PronunciationModule from "./pages/PronunciationModule.jsx";

/**
 * App.jsx – Root router
 * Add new routes here if you add more modules in the future.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sounds" element={<SoundModule />} />
      <Route path="/match" element={<MatchModule />} />
      <Route path="/videos" element={<VideoModule />} />
      <Route path="/pronunciation" element={<PronunciationModule />} />
    </Routes>
  );
}

