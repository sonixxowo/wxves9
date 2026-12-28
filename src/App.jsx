import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import PlayerProvider from './context/PlayerProvider';
import Nav from './components/Nav';
import Footer from './components/Footer';
import MiniPlayer from './components/MiniPlayer';
import Home from './pages/Home';
import Music from './pages/Music';
import Visuals from './pages/Visuals';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function GrainOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[55] opacity-[0.055] mix-blend-overlay">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}

function Page() {
  const location = useLocation();
  return (
    <main key={location.pathname} className="animate-page">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/music" element={<Music />} />
        <Route path="/visuals" element={<Visuals />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <PlayerProvider>
      <ScrollToTop />
      <div className="min-h-screen bg-ink text-bone font-sans overflow-x-hidden">
        <GrainOverlay />
        <Nav />
        <Page />
        <Footer />
        <MiniPlayer />
      </div>
    </PlayerProvider>
  );
}
