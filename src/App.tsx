import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorTrail from './components/CursorTrail';
import ChatWidget from './components/ChatWidget';
import IntroScreen from './components/IntroScreen';

const App: React.FC = () => {
  const [isSpeedDialOpen, setIsSpeedDialOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-8');
          // Unobserve after animating to keep the animated state
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Apply animation classes to all section and glass elements
    const elementsToAnimate = document.querySelectorAll('section, .glass');
    
    elementsToAnimate.forEach((el) => {
      el.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-8');
      observer.observe(el);
    });

    return () => {
      elementsToAnimate.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);

  return (
    <>
      <IntroScreen />
      <CursorTrail />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />

      {/* Premium Multi-Option Speed Dial Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center">
        {/* Secondary Vertical Social Stack */}
        <div
          className={`flex flex-col gap-3.5 mb-4 transition-all duration-300 origin-bottom transform ${
            isSpeedDialOpen
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
              : "opacity-0 translate-y-6 scale-75 pointer-events-none"
          }`}
        >
          {/* LinkedIn FAB */}
          <a
            href="https://www.linkedin.com/in/wayan-deva/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-[#0077B5] text-white flex items-center justify-center shadow-lg hover:shadow-[0_4px_15px_rgba(0,119,181,0.4)] hover:scale-110 active:scale-95 transition-all duration-200 group relative"
            aria-label="LinkedIn"
          >
            <span className="absolute right-14 scale-0 group-hover:scale-100 transition-all duration-200 origin-right whitespace-nowrap bg-[#2F312E] text-white text-xs font-label-md py-1.5 px-3 rounded-lg shadow-md pointer-events-none mr-1 font-medium tracking-wide">
              LinkedIn
            </span>
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          {/* Instagram FAB */}
          <a
            href="https://www.instagram.com/_wynnsea/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#FFB200] via-[#FF007A] to-[#7900FF] text-white flex items-center justify-center shadow-lg hover:shadow-[0_4px_15px_rgba(255,0,122,0.4)] hover:scale-110 active:scale-95 transition-all duration-200 group relative"
            aria-label="Instagram"
          >
            <span className="absolute right-14 scale-0 group-hover:scale-100 transition-all duration-200 origin-right whitespace-nowrap bg-[#2F312E] text-white text-xs font-label-md py-1.5 px-3 rounded-lg shadow-md pointer-events-none mr-1 font-medium tracking-wide">
              Instagram
            </span>
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>

          {/* Chat with AI FAB */}
          <button
            onClick={() => {
              setIsSpeedDialOpen(false);
              setIsChatOpen(true);
            }}
            className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:shadow-[0_4px_15px_rgba(87,96,48,0.4)] hover:scale-110 active:scale-95 transition-all duration-200 group relative"
            aria-label="Chat dengan AI"
          >
            <span className="absolute right-14 scale-0 group-hover:scale-100 transition-all duration-200 origin-right whitespace-nowrap bg-[#2F312E] text-white text-xs font-label-md py-1.5 px-3 rounded-lg shadow-md pointer-events-none mr-1 font-medium tracking-wide">
              Chat AI
            </span>
            <span className="material-symbols-outlined text-[22px]">smart_toy</span>
          </button>
        </div>

        {/* Main Trigger FAB with elegant Matcha organic style matching the UI */}
        <button
          onClick={() => setIsSpeedDialOpen(!isSpeedDialOpen)}
          className={`w-14 h-14 rounded-full text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 relative group matcha-glow ${
            isSpeedDialOpen
              ? "bg-[#2F312E] hover:bg-[#1E201E] hover:shadow-[0_8px_30px_rgba(47,49,46,0.35)]"
              : "bg-primary hover:bg-primary/95 hover:shadow-[0_8px_30px_rgba(87,96,48,0.35)]"
          }`}
          aria-label="Tampilkan Sosial Media"
        >
          {/* Tooltip for trigger */}
          <span className="absolute right-16 scale-0 group-hover:scale-100 transition-all duration-200 origin-right whitespace-nowrap bg-[#2F312E] text-white text-xs font-label-md py-2 px-3.5 rounded-xl shadow-lg pointer-events-none mr-2 font-medium tracking-wide">
            {isSpeedDialOpen ? "Tutup" : "Hubungi Saya"}
          </span>

          {/* Custom chat SVG (icon bebas) that spins out when open */}
          <svg
            className={`w-6 h-6 absolute transition-all duration-300 ${
              isSpeedDialOpen
                ? "rotate-90 scale-0 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.684 10.742h.01m4.053 0h.01m4.053 0h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>

          {/* Elegant Close Cross SVG that spins in when open */}
          <svg
            className={`w-5 h-5 absolute transition-all duration-300 ${
              isSpeedDialOpen
                ? "rotate-0 scale-100 opacity-100"
                : "rotate-[-90deg] scale-0 opacity-0"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  );
};

export default App;
