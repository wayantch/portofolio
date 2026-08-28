import React from 'react';
import { STATS, METRIC_CARDS } from '../constants/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto"
      id="about"
    >
      <div className="grid md:grid-cols-2 gap-lg items-center">
        {/* Left: Image Container with overlay statistics and interactive keychain */}
        <div className="relative">
          {/* Keychain Grommet / Eyelet */}
          <div className="absolute top-[22px] left-[22px] w-5 h-5 rounded-full bg-zinc-300 border-[2.5px] border-zinc-400 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] z-30 flex items-center justify-center pointer-events-none">
            <div className="w-1.5 h-1.5 rounded-full bg-neutral-900 shadow-inner"></div>
          </div>

          {/* Metal Keyring (Loops through the eyelet) */}
          <div className="absolute top-[3px] left-[3px] w-12 h-12 rounded-full border-[3px] border-zinc-400 bg-transparent shadow-[0_4px_6px_rgba(0,0,0,0.15),inset_0_2px_4px_rgba(255,255,255,0.4)] z-30 pointer-events-none rotate-[30deg]">
            <div className="w-[85%] h-[85%] rounded-full border border-zinc-500/20 m-auto"></div>
          </div>

          {/* Chain Links */}
          <div className="absolute top-[40px] left-[23px] w-2.5 h-5 border-2 border-zinc-400/80 bg-zinc-300 rounded-full rotate-[15deg] z-20 shadow-sm pointer-events-none"></div>

          {/* Hanging Acrylic Charm (Swings gently, speeds up on hover) */}
          <div className="absolute top-[52px] left-[10px] z-25 origin-[top_center] animate-swing hover:animate-[swing_1.2s_ease-in-out_infinite] select-none cursor-pointer group transition-all duration-300">
            {/* Metal jump ring */}
            <div className="w-2 h-3.5 border-2 border-zinc-400 bg-zinc-300 rounded-full mx-auto shadow-sm -mb-1 relative z-10 pointer-events-none"></div>

            {/* Acrylic/Glassmorphic Charm Tag */}
            <div className="glass px-3.5 py-2 rounded-2xl border border-white/50 shadow-[0_12px_20px_-4px_rgba(89,99,50,0.25)] flex items-center gap-2 backdrop-blur-md bg-white/30 hover:bg-white/50 active:scale-95 transition-all duration-300 matcha-glow">
              {/* Branch/Leaf Organic SVG Icon */}
              <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-white/20 transition-colors">
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2c0 5.523 4.477 10 10 10S12 12 12 2z" />
                  <path d="M12 2c0 5.523-4.477 10-10 10S12 12 12 2z" />
                  <path d="M12 2v20" />
                </svg>
              </div>

              <div className="flex flex-col items-start leading-none">
                <span className="font-label-md text-[10px] text-white tracking-widest font-bold">
                  WDA
                </span>
                <span className="text-[8px] text-white/60 font-semibold mt-0.5 tracking-wider">
                  wyntch
                </span>
              </div>

              {/* Glowing mini bead indicator */}
              <div className="w-1.5 h-1.5 rounded-full bg-primary/60 shadow-[0_0_8px_rgba(87,96,48,0.8)] animate-pulse"></div>
            </div>
          </div>

          <div className="glass p-4 rounded-[32px] border border-primary/10 matcha-glow">
            <img
              alt="Wayan Deva Adhisthanaya"
              className="w-full h-[500px] object-cover rounded-[24px] "
              data-alt="A professional portrait of a young male creative with a serene expression, set against a soft beige and matcha green textured background. The lighting is soft and directional, creating a gentle depth and premium editorial feel. The aesthetic is clean, minimal, and aligns with the wellness-focused organic visual style of the brand."
              src="/pp.jpeg"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Stats Overlays - Floating Ambient Animation applied via animate-float-slow */}
          <div className="absolute -bottom-8 -right-8 glass p-6 rounded-2xl border border-primary/10 shadow-lg hidden md:block animate-float-slow">
            <div className="grid grid-cols-2 gap-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-headline-md text-headline-md ">
                    {stat.value}
                  </div>
                  <div className="font-label-md text-label-md ">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-md">
          <h2 className="font-headline-md text-headline-md text-dark-olive ">
            <span className="bg-[#dde8ab] ">
              Antusias mengulik dunia IT, software engineering, dan data center setiap hari.
            </span>
          </h2>

          <p className="font-body-lg text-body-lg text-dark-olive pt-4">
            <span className="">
              Saya senang mendalami React dan arsitektur berbasis komponen,
              serta terus penasaran mempelajari hal baru di dunia software
              engineering. Di sisi lain, saya juga mendalami dunia data
              center — mulai dari commissioning kelistrikan, Integrated
              Systems Test (IST), hingga monitoring sistem pendinginan.
              Saya percaya bahwa kode yang rapi dan infrastruktur yang solid
              sama-sama menjadi fondasi dari sistem digital yang kuat.
            </span>
          </p>

          <div className="grid grid-cols-2 gap-md pt-md">
            {METRIC_CARDS.map((card) => (
              <div
                key={card.label}
                className="glass p-md rounded-xl relative overflow-hidden group matcha-glow"
              >
                {/* Decorative Corner Circle (1/8th visible) */}
                <div className="absolute -top-10 -right-10 w-20 h-20 rounded-full border-[1.5px] border-primary/20 bg-primary/[0.03] pointer-events-none group-hover:scale-115 transition-transform duration-500 z-0"></div>

                <div className="relative z-10">
                  <div className="font-headline-sm text-headline-sm text-primary mb-1">
                    {card.value}
                  </div>
                  <div className="font-body-sm text-body-sm text-secondary">
                    {card.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
