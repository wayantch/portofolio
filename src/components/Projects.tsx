import React, { useEffect, useRef } from "react";
import { PROJECTS } from "../constants/portfolioData";

export const Projects: React.FC = () => {
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const sparkleRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const isDesktop = window.innerWidth >= 1024;

          if (isDesktop) {
            // Highly pronounced parallax speed translations for distinct visual separation
            if (card1Ref.current) {
              card1Ref.current.style.transform = `translateY(${(scrollY - 1100) * 0.1}px)`;
            }
            if (card2Ref.current) {
              // Negative coefficient moves card 2 upwards, crossing card 1 and card 3 on scroll
              card2Ref.current.style.transform = `translateY(${(scrollY - 1400) * -0.15}px)`;
            }
            if (card3Ref.current) {
              card3Ref.current.style.transform = `translateY(${(scrollY - 1700) * 0.08}px)`;
            }
            if (watermarkRef.current) {
              watermarkRef.current.style.transform = `translateX(-50%) translateY(${(scrollY - 1300) * 0.22}px)`;
            }
            if (sparkleRef.current) {
              sparkleRef.current.style.transform = `translateY(${(scrollY - 1200) * -0.08}px)`;
            }
            if (leafRef.current) {
              leafRef.current.style.transform = `translateY(${(scrollY - 1500) * 0.12}px)`;
            }
          } else {
            // Reset transforms on mobile viewports for clean, stacked accessibility
            if (card1Ref.current) card1Ref.current.style.transform = "none";
            if (card2Ref.current) card2Ref.current.style.transform = "none";
            if (card3Ref.current) card3Ref.current.style.transform = "none";
            if (watermarkRef.current)
              watermarkRef.current.style.transform = "translateX(-50%)";
            if (sparkleRef.current) sparkleRef.current.style.transform = "none";
            if (leafRef.current) leafRef.current.style.transform = "none";
          }

          ticking = false;
        });

        ticking = true;
      }
    };

    // Calculate initial positions
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto overflow-visible relative"
      id="work"
    >
      {/* Decorative Glow Panel */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none select-none"></div>

      {/* Abstract Background Typography Watermark (Parallax) */}
      <div
        ref={watermarkRef}
        className="absolute top-36 left-1/2 -translate-x-1/2 select-none pointer-events-none text-primary/[0.03] font-headline-lg text-[13vw] tracking-widest uppercase font-extrabold text-center whitespace-nowrap z-0"
        style={{ transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        Karya Pilihan
      </div>

      {/* Decorative Floating Sparkle */}
      <div
        ref={sparkleRef}
        className="absolute right-4 top-[25%] z-0 select-none pointer-events-none opacity-20 hidden md:block"
        style={{ transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <div className="animate-float-slow">
          <svg
            className="w-24 h-24 text-primary"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path d="M50 0 C50 35, 65 50, 100 50 C65 50, 50 65, 50 100 C50 65, 35 50, 0 50 C35 50, 50 35, 50 0 Z" />
          </svg>
        </div>
      </div>

      {/* Decorative Floating Leaf */}
      <div
        ref={leafRef}
        className="absolute left-0 bottom-[20%] z-0 select-none pointer-events-none opacity-15 hidden md:block"
        style={{ transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <div className="animate-float-delayed">
          <svg
            className="w-36 h-36 text-primary"
            viewBox="0 0 200 200"
            fill="currentColor"
            transform="rotate(-25 100 100)"
          >
            <path d="M20,180 C50,140 100,110 160,100 C140,80 110,60 90,30 C120,50 140,90 165,105 C170,75 160,50 145,20 C165,45 175,80 170,110 C185,100 195,80 195,60 C195,90 185,115 172,125 C178,145 170,165 155,175 C140,165 130,150 120,135 C100,150 75,160 50,165 Z" />
          </svg>
        </div>
      </div>

      <h2 className="font-headline-md text-headline-md text-dark-olive mb-16 relative z-10">
        Karya Terpilih
      </h2>

      {/* Abstract Staggered Grid-less Flow Container */}
      <div className="flex flex-col gap-y-20 lg:gap-y-0 relative w-full overflow-visible">
        {/* Project 1: Sistem Penggajian Ayumi (Staggered Left, Large Leaf-Curve Card) */}
        <div
          ref={card1Ref}
          className="w-full lg:w-[62%] mr-auto z-10 relative pb-12"
          style={{ transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
        >
          <div className="relative group">
            {/* Image Wrapper */}
            <div className="h-[350px] lg:h-[520px] rounded-[80px_24px_80px_24px] overflow-hidden border border-primary/10 shadow-md transition-all duration-500 relative">
              <img
                alt={PROJECTS[0].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-alt={PROJECTS[0].dataAlt}
                src={PROJECTS[0].image}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-olive/20 to-transparent"></div>
            </div>

            {/* Pop-out Explanation Box */}
            <div className="absolute bottom-[-32px] left-6 lg:left-12 right-6 lg:right-auto lg:max-w-[85%] z-20">
              <div className="glass bg-white/95 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/40 shadow-xl matcha-glow transition-transform duration-300 group-hover:-translate-y-1">
                <span className="font-label-md text-label-md  mb-2 tracking-widest uppercase block">
                  {PROJECTS[0].category}
                </span>
                <h3 className="font-headline-md text-headline-md text-dark-olive mb-2">
                  {PROJECTS[0].title}
                </h3>
                <p className=" font-body-sm text-body-sm mb-4 max-w-[500px]">
                  {PROJECTS[0].description}
                </p>
                {PROJECTS[0].actionText && (
                  <button className="w-fit bg-primary text-white hover:bg-primary/90 hover:scale-105 active:scale-95 px-5 py-2.5 rounded-full transition-all duration-300 transform font-label-md text-label-md cursor-pointer shadow-md">
                    {PROJECTS[0].actionText}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Project 2: Ringgit Catering (Staggered Right, Smaller Overlapping Card) */}
        <div
          ref={card2Ref}
          className="w-full lg:w-[48%] ml-auto lg:-mt-[120px] z-20 relative lg:pr-8 pb-12"
          style={{ transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
        >
          <div className="relative group">
            {/* Image Wrapper */}
            <div className="h-[300px] lg:h-[460px] rounded-[24px_80px_24px_80px] overflow-hidden border border-primary/10 shadow-md transition-all duration-500 relative">
              <img
                alt={PROJECTS[1].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-alt={PROJECTS[1].dataAlt}
                src={PROJECTS[1].image}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-olive/20 to-transparent"></div>
            </div>

            {/* Pop-out Explanation Box */}
            <div className="absolute bottom-[-32px] left-4 lg:left-6 right-4 lg:right-auto lg:max-w-[90%] z-20">
              <div className="glass bg-white/95 backdrop-blur-md p-6 rounded-2xl border border-white/40 shadow-xl matcha-glow transition-transform duration-300 group-hover:-translate-y-1">
                <span className="font-label-md text-label-md  mb-2 tracking-widest uppercase block">
                  {PROJECTS[1].category}
                </span>
                <h3 className="font-headline-sm text-headline-sm text-dark-olive mb-2 break-words">
                  {PROJECTS[1].title}
                </h3>
                <p className=" font-body-sm text-body-sm mb-4">
                  {PROJECTS[1].description}
                </p>
                {PROJECTS[1].actionText && (
                  <button className="w-fit bg-primary text-white hover:bg-primary/90 hover:scale-105 active:scale-95 px-5 py-2.5 rounded-full transition-all duration-300 transform font-label-md text-label-md cursor-pointer shadow-md">
                    {PROJECTS[1].actionText}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Project 3: Echo Green Solutions (Staggered Left-Center, Medium Card) */}
        <div
          ref={card3Ref}
          className="w-full lg:w-[56%] mr-auto ml-0 lg:ml-[8%] lg:-mt-64 z-10 relative pb-12"
          style={{ transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
        >
          <div className="relative group">
            {/* Image Wrapper */}
            <div className="h-[320px] lg:h-[480px] rounded-[80px_24px_80px_24px] overflow-hidden border border-primary/10 shadow-md transition-all duration-500 relative">
              <img
                alt={PROJECTS[2].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-alt={PROJECTS[2].dataAlt}
                src={PROJECTS[2].image}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-olive/20 to-transparent"></div>
            </div>

            {/* Pop-out Explanation Box */}
            <div className="absolute bottom-[-32px] left-6 lg:left-12 right-6 lg:right-auto lg:max-w-[85%] z-20">
              <div className="glass bg-white/95 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/40 shadow-xl matcha-glow transition-transform duration-300 group-hover:-translate-y-1">
                <span className="font-label-md text-label-md mb-2 tracking-widest uppercase block">
                  {PROJECTS[2].category}
                </span>
                <h3 className="font-headline-sm text-headline-sm text-dark-olive mb-2">
                  {PROJECTS[2].title}
                </h3>
                <p className="font-body-sm text-body-sm mb-4">
                  {PROJECTS[2].description}
                </p>
                {PROJECTS[2].actionText && (
                  <button
                    onClick={() =>
                      window.open(PROJECTS[2].actionLink, "_blank")
                    }
                    className="w-fit bg-primary text-white hover:bg-primary/90 hover:scale-105 active:scale-95 px-5 py-2.5 rounded-full transition-all duration-300 transform font-label-md text-label-md cursor-pointer shadow-md"
                  >
                    {PROJECTS[2].actionText}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
