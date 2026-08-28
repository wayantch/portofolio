import React, { useEffect, useRef } from "react";

export const Hero: React.FC = () => {
  const leafRef = useRef<HTMLDivElement>(null);
  const sparkleRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const twigRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          // Parallax effect on scroll
          if (leafRef.current) {
            leafRef.current.style.transform = `translateY(${scrollY * 0.15}px)`;
          }
          if (sparkleRef.current) {
            sparkleRef.current.style.transform = `translateY(${scrollY * -0.08}px)`;
          }
          if (blobRef.current) {
            blobRef.current.style.transform = `translateY(${scrollY * 0.2}px)`;
          }
          if (twigRef.current) {
            twigRef.current.style.transform = `translateY(${scrollY * -0.12}px)`;
          }
          if (gridRef.current) {
            gridRef.current.style.transform = `translateY(${scrollY * 0.05}px)`;
          }

          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center pt-24 px-margin-mobile md:px-margin-desktop text-center relative overflow-hidden bg-background">
      {/* Decorative Matcha Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Floating Corner Background Elements with Scroll Parallax (Organic & Wellness Concept) */}
      {/* Left-Center Grid Accent */}
      <div
        ref={gridRef}
        className="absolute left-4 top-1/2 -translate-y-1/2 lg:left-96 rotate-12 z-0 pointer-events-none select-none hidden lg:block transition-transform duration-300 ease-out"
        style={{ mixBlendMode: "multiply" }}
      >
        <div className="grid grid-cols-3 gap-2 opacity-35">
          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className={`w-5 h-5 rounded-[8px] border border-primary/15 bg-primary/5 backdrop-blur-[1px] shadow-[0_0_20px_rgba(87,96,48,0.06)] ${
                index % 2 === 0 ? "bg-primary/7" : ""
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right-Center Grid Accent */}
      <div
        ref={gridRef}
        className="absolute right-4 top-64 -translate-y-1/2 lg:right-96 rotate-12 z-0 pointer-events-none select-none hidden lg:block transition-transform duration-300 ease-out"
        style={{ mixBlendMode: "multiply" }}
      >
        <div className="grid grid-cols-3 gap-2 opacity-35">
          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className={`w-5 h-5 rounded-[8px] border border-primary/15 bg-primary/5 backdrop-blur-[1px] shadow-[0_0_20px_rgba(87,96,48,0.06)] ${
                index % 2 === 0 ? "bg-primary/7" : ""
              }`}
            />
          ))}
        </div>
      </div>

      {/* Top Left: Monstera Leaf */}
      <div
        ref={leafRef}
        className="absolute top-12 left-4 md:top-24 md:left-20 z-0 select-none pointer-events-none opacity-25 transition-transform duration-300 ease-out"
      >
        <div className="animate-float-slow">
          <svg
            className="w-28 h-28 md:w-52 md:h-52 text-primary"
            viewBox="0 0 200 200"
            fill="currentColor"
          >
            <path d="M20,180 C50,140 100,110 160,100 C140,80 110,60 90,30 C120,50 140,90 165,105 C170,75 160,50 145,20 C165,45 175,80 170,110 C185,100 195,80 195,60 C195,90 185,115 172,125 C178,145 170,165 155,175 C140,165 130,150 120,135 C100,150 75,160 50,165 Z" />
          </svg>
        </div>
      </div>

      {/* Top Right: Serene Wellness Sparkle */}
      <div
        ref={sparkleRef}
        className="absolute top-20 right-4 md:top-32 md:right-28 z-0 select-none pointer-events-none opacity-30 transition-transform duration-300 ease-out"
      >
        <div className="animate-float-delayed">
          <svg
            className="w-20 h-20 md:w-36 md:h-36 text-primary"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path d="M50 0 C50 35, 65 50, 100 50 C65 50, 50 65, 50 100 C50 65, 35 50, 0 50 C35 50, 50 35, 50 0 Z" />
          </svg>
        </div>
      </div>

      {/* Bottom Left: Fluid Organic Blobs */}
      <div
        ref={blobRef}
        className="absolute bottom-16 left-4 md:bottom-32 md:left-24 z-0 select-none pointer-events-none opacity-20 transition-transform duration-300 ease-out"
      >
        <div className="animate-float-delayed">
          <svg
            className="w-24 h-24 md:w-44 md:h-44 text-primary"
            viewBox="0 0 200 200"
            fill="currentColor"
          >
            <path d="M50,150 C20,100 30,50 80,30 C130,10 180,40 170,90 C160,140 130,180 80,180 C50,180 80,200 50,150 Z" />
            <circle cx="160" cy="160" r="15" />
            <circle cx="30" cy="80" r="10" />
          </svg>
        </div>
      </div>

      {/* Bottom Right: Twig and Leaves Branch */}
      <div
        ref={twigRef}
        className="absolute bottom-20 right-4 md:bottom-40 md:right-20 z-0 select-none pointer-events-none opacity-25 transition-transform duration-300 ease-out"
      >
        <div className="animate-float-slow">
          <svg
            className="w-28 h-28 md:w-52 md:h-52 text-primary"
            viewBox="0 0 200 200"
            fill="currentColor"
            transform="rotate(45 100 100)"
          >
            <path d="M30,170 C50,150 80,110 120,100 C110,85 90,75 70,70 C95,75 110,90 125,102 C130,85 125,65 115,45 C130,65 135,85 132,105 C145,95 155,80 160,65 C160,85 152,105 140,112 C145,128 140,145 130,155 C120,145 112,130 105,118 C90,130 65,145 40,152 Z" />
          </svg>
        </div>
      </div>

      <div className="z-10 animate-fade-in-up w-full">
        {/* Available for Work Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary font-label-md text-label-md mb-8 border border-primary/20">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          Data Center & IT Enthusiast
        </div>

        {/* Larger Name Typography with Subtly Floating Staggered Letters (Split into Two Lines) */}
        <h1 className="font-headline-lg text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-dark-olive mb-6 max-w-5xl mx-auto leading-[1.05] tracking-tight select-none flex flex-col items-center gap-1 sm:gap-2">
          {/* First Line: Wayan Deva */}
          <span className="block">
            {"Wayan Deva".split("").map((char, index) => {
              if (char === " ") {
                return (
                  <span key={index} className="inline-block">
                    &nbsp;
                  </span>
                );
              }
              return (
                <span
                  key={index}
                  className="inline-block hover:text-primary transition-colors duration-300"
                  style={{
                    animation: "float-letter 5s ease-in-out infinite",
                    animationDelay: `${index * 0.12}s`,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>

          {/* Second Line: Adhisthanaya */}
          <span className="block">
            {"Adhisthanaya".split("").map((char, index) => {
              // Maintain the wave delay continuously: "Wayan Deva" has 10 characters (including space)
              const globalIndex = index + 10;
              if (char === " ") {
                return (
                  <span key={index} className="inline-block">
                    &nbsp;
                  </span>
                );
              }
              return (
                <span
                  key={index}
                  className="inline-block hover:text-primary transition-colors duration-300"
                  style={{
                    animation: "float-letter 5s ease-in-out infinite",
                    animationDelay: `${globalIndex * 0.12}s`,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        </h1>

        <div className="flex gap-5 items-center justify-center w-full mx-auto mb-4">
          <div className="w-20 h-1 bg-linear-to-r from-transparent to-primary [clip-path:polygon(0%_50%,200%_0%,100%_100%)]"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <div className="w-20 h-1 bg-linear-to-r from-primary to-transparent [clip-path:polygon(0%_0%,100%_50%,0%_100%)]"></div>
        </div>
        <p className="font-headline-sm text-headline-sm text-secondary mb-4 flex flex-wrap justify-center gap-x-4">
          <span>Junior Software Engineer • Data Center Enthusiast</span>
        </p>
      </div>

      {/* Subtle organic desaturated background waves at the bottom boundary */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-0 pointer-events-none opacity-50 select-none">
        <svg
          className="relative block w-full h-10 md:h-15"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          {/* Wave Layer 1 */}
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,90.13,26.11,146,39.3,203.48,51.21,261.1,55.19A343.32,343.32,0,0,0,321.39,56.44Z"
            className="fill-primary/4 dark:fill-primary-fixed/3"
          ></path>
          {/* Wave Layer 2 */}
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A342.2,342.2,0,0,1,0,37.38V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className="fill-primary/2.5 dark:fill-primary-fixed/1.5"
          ></path>
        </svg>
      </div>
    </section>
  );
};
export default Hero;
