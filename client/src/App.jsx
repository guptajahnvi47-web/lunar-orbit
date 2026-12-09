import { useEffect, useRef, useState } from 'react';
import { startSky } from './sky.js';
import Header from './components/Header.jsx';
import FlightHud from './components/FlightHud.jsx';
import Hero from './components/Hero.jsx';
import Pillars from './components/Pillars.jsx';
import Services from './components/Services.jsx';
import Why from './components/Why.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const sky = useRef(null);
  const [hud, setHud] = useState({ alt: '0 km', stage: 0 });

  // Space scene: draws on the fixed canvas and reports altitude and stage.
  useEffect(() => startSky(sky.current, setHud), []);

  // Smooth in-page anchor scrolling for every #link on the page.
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const el = document.querySelector(a.getAttribute('href'));
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <canvas id="sky" ref={sky} aria-hidden="true" />
      <Header stage={hud.stage} />
      <FlightHud alt={hud.alt} stage={hud.stage} />
      <main>
        <Hero />
        <Pillars />
        <Services />
        <Why />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
