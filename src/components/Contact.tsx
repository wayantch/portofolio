import React from 'react';

export const Contact: React.FC = () => {
  return (
    <section className="py-xl px-margin-mobile md:px-margin-desktop relative overflow-hidden" id="contact">
      {/* Immersive Background Ambient Glow behind the Contact Card */}
      <div className="absolute -z-10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto glass p-lg md:p-xl rounded-[40px] text-center matcha-glow border border-primary/15 relative overflow-hidden">
        {/* Floating Sparkles inside the card for consistent organic theme */}
        <div className="absolute top-8 left-8 text-primary/15 animate-float-slow select-none pointer-events-none hidden md:block">
          <svg className="w-8 h-8" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 C50 35, 65 50, 100 50 C65 50, 50 65, 50 100 C50 65, 35 50, 0 50 C35 50, 50 35, 50 0 Z" />
          </svg>
        </div>
        <div className="absolute bottom-8 right-8 text-primary/15 animate-float-delayed select-none pointer-events-none hidden md:block">
          <svg className="w-8 h-8" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 C50 35, 65 50, 100 50 C65 50, 50 65, 50 100 C50 65, 35 50, 0 50 C35 50, 50 35, 50 0 Z" />
          </svg>
        </div>

        {/* Title */}
        <h2 className="font-headline-lg text-4xl sm:text-5xl md:text-6xl text-dark-olive mb-6 tracking-tight leading-tight max-w-2xl mx-auto">
          Mari terhubung.
        </h2>

        {/* Subtitle / Copy */}
        <p className="font-body-lg text-body-lg text-secondary mb-lg max-w-[600px] mx-auto">
          Saya senang bertukar pikiran seputar web development, software engineering, atau sekadar ngobrol soal teknologi terbaru. Jangan ragu untuk menyapa.
        </p>
        
        {/* Polished Button Group - Single prominent CTA button "Lihat Resume" */}
        <div className="flex justify-center max-w-[200px] mx-auto">
          <a
            className="w-full bg-primary hover:bg-primary/95 text-on-primary px-5 py-2 rounded-full font-label-md text-label-md flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_8px_20px_rgba(87,96,48,0.25)] hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
            href="/cv_wayan.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-base">description</span>
            <span>Lihat Resume</span>
          </a>
        </div>

        {/* Dynamic Responsiveness/Trust Factor detail */}
        <div className="mt-8 flex items-center justify-center gap-2 text-secondary/70 font-label-md text-label-md">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          <span>Terbuka untuk diskusi seputar teknologi</span>
        </div>
      </div>
    </section>
  );
};
export default Contact;
