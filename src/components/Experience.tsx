import React, { useEffect, useRef } from 'react';
import { EXPERIENCES } from '../constants/portfolioData';

export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (sectionRef.current && progressLineRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            // Start filling color ONLY when the timeline reaches the middle of the screen (50% viewport height)
            const centerPoint = viewportHeight * 0.50;

            const scrolled = centerPoint - rect.top;
            const totalHeight = rect.height;

            // Calculate progress percentage through the section based on center-scroll threshold
            let progress = scrolled / totalHeight;
            progress = Math.max(0, Math.min(1, progress));

            // Directly scale the dynamic timeline color line
            progressLineRef.current.style.transform = `scaleY(${progress})`;

            // Stagger-animate active visual states for timeline dots
            const dots = sectionRef.current.querySelectorAll('.timeline-dot');
            dots.forEach((dot, index) => {
              // Distribute thresholds evenly across the timeline based on total items
              let threshold = 0.05;
              if (dots.length > 1) {
                threshold = 0.05 + (index / (dots.length - 1)) * 0.8;
              }

              if (progress >= threshold) {
                dot.classList.add('bg-primary', 'scale-110');
                dot.classList.remove('bg-primary/20');
              } else {
                dot.classList.add('bg-primary/20');
                dot.classList.remove('bg-primary', 'scale-110');
              }
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    // Calculate initial progress on mount
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-xl bg-surface-container-low/30 overflow-visible relative">
      <div className="px-margin-mobile md:px-margin-desktop max-w-3xl mx-auto">
        <h2 className="font-headline-md text-headline-md text-dark-olive mb-lg text-center">Perjalanan Belajar</h2>
        
        <div className="relative space-y-lg">
          {/* Dynamic Scroll-filled Timeline Connector Bar */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[2px] bg-primary/10 -translate-x-1/2 z-0">
            {/* The active visual color fill */}
            <div 
              ref={progressLineRef}
              className="w-full h-full bg-primary origin-top transition-transform duration-75 ease-out rounded-full"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          {EXPERIENCES.map((exp) => {
            // Neutral inactive style initially, class '.timeline-dot' utilized for DOM progress triggers
            const dotClass = "absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary/20 border-4 border-background -translate-x-1/2 z-10 group-hover:scale-125 transition-all duration-300 timeline-dot";

            if (exp.alignLeft) {
              return (
                <div key={exp.title} className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-xl group">
                  <div className="md:text-right md:pr-12 md:pt-1">
                    <span className={`font-label-md text-label-md px-3 py-1 rounded-full ${exp.tagClass}`}>
                      {exp.yearRange}
                    </span>
                  </div>
                  <div className={dotClass}></div>
                  <div className="glass p-md rounded-2xl md:mt-[-4px]">
                    <h4 className="font-headline-sm text-headline-sm text-dark-olive">{exp.title}</h4>
                    <p className="font-body-sm text-body-sm text-secondary">{exp.company}</p>
                    <p className="font-body-md text-body-md text-secondary mt-2">{exp.description}</p>
                  </div>
                </div>
              );
            } else {
              return (
                <div key={exp.title} className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-xl group flex flex-col-reverse md:flex-row">
                  <div className="glass p-md rounded-2xl md:mt-[-4px] md:text-right">
                    <h4 className="font-headline-sm text-headline-sm text-dark-olive">{exp.title}</h4>
                    <p className="font-body-sm text-body-sm text-secondary">{exp.company}</p>
                    <p className="font-body-md text-body-md text-secondary mt-2">{exp.description}</p>
                  </div>
                  <div className={dotClass}></div>
                  <div className="md:pl-12 md:pt-1">
                    <span className={`font-label-md text-label-md px-3 py-1 rounded-full ${exp.tagClass}`}>
                      {exp.yearRange}
                    </span>
                  </div>
                </div>
              );
            }
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
