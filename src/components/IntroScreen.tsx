import React, { useEffect, useState } from 'react';

const HOLD_MS = 1300;
const EXIT_MS = 700;

export const IntroScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    document.body.classList.add('overflow-hidden');

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      document.body.classList.remove('overflow-hidden');
      setIsVisible(false);
      return;
    }

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setHasEntered(true));
    });
    const exitTimer = window.setTimeout(() => setIsExiting(true), HOLD_MS);
    const removeTimer = window.setTimeout(() => {
      setIsVisible(false);
      document.body.classList.remove('overflow-hidden');
    }, HOLD_MS + EXIT_MS);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
      document.body.classList.remove('overflow-hidden');
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-100 bg-background flex flex-col items-center justify-center overflow-hidden transition-opacity duration-700 ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div
        className={`relative z-10 flex flex-col items-center transition-all duration-700 ease-out ${
          hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <span className="font-label-md text-label-md text-primary tracking-[0.3em] uppercase mb-3">
          Wynnsea
        </span>
        <h1 className="font-headline-lg text-5xl sm:text-6xl text-dark-olive tracking-tight">
          Welcome
        </h1>

        <div className="flex gap-3 items-center justify-center mt-6">
          <div className="w-8 h-1 bg-gradient-to-r from-transparent to-primary [clip-path:polygon(0%_50%,100%_0%,100%_100%)]"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <div className="w-8 h-1 bg-gradient-to-r from-primary to-transparent [clip-path:polygon(0%_0%,100%_50%,0%_100%)]"></div>
        </div>
      </div>
    </div>
  );
};

export default IntroScreen;
