import React, { useEffect, useRef } from 'react';
import { TECH_STACK } from '../constants/portfolioData';

export const Skills: React.FC = () => {
  const reactRef = useRef<HTMLDivElement>(null);
  const htmlRef = useRef<HTMLDivElement>(null);
  const cssRef = useRef<HTMLDivElement>(null);
  const jsRef = useRef<HTMLDivElement>(null);
  const tsRef = useRef<HTMLDivElement>(null);
  const tailwindRef = useRef<HTMLDivElement>(null);
  const mysqlRef = useRef<HTMLDivElement>(null);
  const laravelRef = useRef<HTMLDivElement>(null);
  const gitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          // Smooth scroll parallax for all 9 tech elements
          if (reactRef.current) {
            reactRef.current.style.transform = `translateY(${(scrollY - 400) * 0.08}px)`;
          }
          if (htmlRef.current) {
            htmlRef.current.style.transform = `translateY(${(scrollY - 400) * -0.06}px)`;
          }
          if (cssRef.current) {
            cssRef.current.style.transform = `translateY(${(scrollY - 400) * 0.05}px)`;
          }
          if (jsRef.current) {
            jsRef.current.style.transform = `translateY(${(scrollY - 600) * 0.07}px)`;
          }
          if (tsRef.current) {
            tsRef.current.style.transform = `translateY(${(scrollY - 600) * -0.07}px)`;
          }
          if (tailwindRef.current) {
            tailwindRef.current.style.transform = `translateY(${(scrollY - 600) * -0.09}px)`;
          }
          if (mysqlRef.current) {
            mysqlRef.current.style.transform = `translateY(${(scrollY - 700) * 0.09}px)`;
          }
          if (laravelRef.current) {
            laravelRef.current.style.transform = `translateY(${(scrollY - 700) * -0.08}px)`;
          }
          if (gitRef.current) {
            gitRef.current.style.transform = `translateY(${(scrollY - 700) * 0.06}px)`;
          }

          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="py-xl bg-surface-container-low/30 relative overflow-hidden" id="skills">
      {/* Background Tech Icons - All Skills representation, tiny floating desaturated stamps */}
      
      {/* 1. React.js (Top Left) - Fixed coordinate viewbox */}
      <div ref={reactRef} className="absolute top-[8%] left-[6%] z-0 select-none pointer-events-none opacity-[0.09] transition-transform duration-300 ease-out">
        <div className="animate-float-slow">
          <svg viewBox="-11.5 -10.23174 23 20.46348" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-14 h-14 md:w-20 md:h-20 text-primary">
            <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
            <g stroke="currentColor">
              <ellipse rx="11" ry="4.2"/>
              <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
              <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
            </g>
          </svg>
        </div>
      </div>

      {/* 2. HTML5 (Top Right) */}
      <div ref={htmlRef} className="absolute top-[6%] right-[8%] z-0 select-none pointer-events-none opacity-[0.08] transition-transform duration-300 ease-out">
        <div className="animate-float-delayed">
          <svg className="w-12 h-12 md:w-18 md:h-18 text-primary" viewBox="0 0 512 512" fill="currentColor">
            <path d="M64 32l36.4 406.8L256 480l155.6-41.2L448 32H64zm290.4 150H176.6l4.8 54h168.4l-15.6 173.2-118.2 32-118.2-32-8-88h54l4.2 46 60 16.2 60-16.2 6.6-73.2H120l-14-156h256.8l-8.4 93.2z" />
          </svg>
        </div>
      </div>

      {/* 3. CSS3 (Top Middle-Left) */}
      <div ref={cssRef} className="absolute top-[28%] left-[16%] z-0 select-none pointer-events-none opacity-[0.08] transition-transform duration-300 ease-out">
        <div className="animate-float-slow">
          <svg className="w-12 h-12 md:w-16 md:h-16 text-primary" viewBox="0 0 512 512" fill="currentColor">
            <path d="M64 32l36.4 406.8L256 480l155.6-41.2L448 32H64zm282.8 116H152l4.8 54h176l-10 110-66.8 18-66.8-18-4.2-46H131l8.4 92.4 116.6 31.4 116.6-31.4 16.2-178.4 4-38.4z" />
          </svg>
        </div>
      </div>

      {/* 4. JavaScript (Bottom Left) */}
      <div ref={jsRef} className="absolute bottom-[10%] left-[8%] z-0 select-none pointer-events-none opacity-[0.08] transition-transform duration-300 ease-out">
        <div className="animate-float-delayed">
          <svg className="w-12 h-12 md:w-18 md:h-18 text-primary" viewBox="0 0 512 512" fill="currentColor">
            <path d="M0 0h512v512H0V0zm385.2 342c-13.4-20.2-34.2-32.8-60.6-32.8-30.8 0-47.4 16.8-47.4 40.2 0 49.6 78 51.6 78 107.4 0 31-24 53.6-62.8 53.6-39.6 0-63.6-21-74.6-43.6l38.2-22.2c7.8 14.8 19.8 23 35.8 23 17 0 24.8-8.8 24.8-19.4 0-48-78-49.8-78-105.8 0-33 24.4-52.6 57.6-52.6 28.2 0 48.6 12.6 60 33.6L385.2 342zm-127.4 34v132h-43.2v-132h43.2z" />
          </svg>
        </div>
      </div>

      {/* 5. TypeScript (Middle Right) */}
      <div ref={tsRef} className="absolute top-[35%] right-[14%] z-0 select-none pointer-events-none opacity-[0.08] transition-transform duration-300 ease-out">
        <div className="animate-float-slow">
          <svg className="w-12 h-12 md:w-16 md:h-16 text-primary" viewBox="0 0 512 512" fill="currentColor">
            <path d="M0 0h512v512H0V0zm304.5 382.4c0 30.6-20.1 53.2-56.5 53.2-34.6 0-54.8-19.4-62.8-38.4l35.8-21c5.1 10.2 12.9 17.7 25.5 17.7 13.6 0 20.4-7.1 20.4-17.7 0-26.9-57.8-19-57.8-59.9 0-24.1 19.4-44.2 51-44.2 28.9 0 47.6 12.9 54.8 31l-33.3 19.7c-4.4-9.9-11.6-14.6-20.7-14.6-10.9 0-15.6 5.8-15.6 12.2 0 24.8 57.8 15.6 57.8 57.8v4.2zm111.5-104.4h-42.5v104.4H331v-104.4h-42.5V244h127.5v34z" />
          </svg>
        </div>
      </div>

      {/* 6. Tailwind CSS (Bottom Right) */}
      <div ref={tailwindRef} className="absolute bottom-[6%] right-[6%] z-0 select-none pointer-events-none opacity-[0.09] transition-transform duration-300 ease-out">
        <div className="animate-float-slow">
          <svg className="w-14 h-14 md:w-20 md:h-20 text-primary" viewBox="0 0 100 100" fill="currentColor">
            <path d="M25 30 C30 15, 45 15, 50 30 C55 45, 70 45, 75 30 C70 45, 55 45, 50 30 C45 15, 30 15, 25 30 Z" />
            <path d="M35 50 C40 35, 55 35, 60 50 C65 65, 80 65, 85 50 C80 65, 65 65, 60 50 C55 35, 40 35, 35 50 Z" transform="translate(10, 10)" />
          </svg>
        </div>
      </div>

      {/* 7. MySQL (Middle-Bottom Left) */}
      <div ref={mysqlRef} className="absolute bottom-[35%] left-[4%] md:left-[10%] z-0 select-none pointer-events-none opacity-[0.08] transition-transform duration-300 ease-out">
        <div className="animate-float-delayed">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 md:w-18 md:h-18 text-primary">
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
          </svg>
        </div>
      </div>

      {/* 8. Laravel (Middle-Bottom Right) */}
      <div ref={laravelRef} className="absolute bottom-[30%] right-[3%] md:right-[10%] z-0 select-none pointer-events-none opacity-[0.08] transition-transform duration-300 ease-out">
        <div className="animate-float-slow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 md:w-18 md:h-18 text-primary">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
      </div>

      {/* 9. Git (Middle-Top Right) */}
      <div ref={gitRef} className="absolute top-[50%] right-[4%] md:top-[55%] md:right-[6%] z-0 select-none pointer-events-none opacity-[0.08] transition-transform duration-300 ease-out">
        <div className="animate-float-delayed">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-16 md:h-16 text-primary">
            <circle cx="18" cy="18" r="3" />
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <path d="M18 15V9a4 4 0 0 0-4-4H9" />
            <path d="M6 9v6" />
          </svg>
        </div>
      </div>

      <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto text-center relative z-10">
        <h2 className="font-headline-md text-headline-md text-dark-olive mb-lg">Keahlian Teknis</h2>
        
        <div className="flex flex-wrap justify-center gap-sm md:gap-md max-w-4xl mx-auto">
          {TECH_STACK.map((skill) => (
            <div
              key={skill.name}
              className="glass px-8 py-3 rounded-full font-body-md text-body-md text-secondary border border-primary/10 hover:border-primary/45 transition-all cursor-default flex items-center gap-2 matcha-glow"
            >
              <span className="w-2 h-2 rounded-full bg-primary/60"></span>
              {skill.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;
