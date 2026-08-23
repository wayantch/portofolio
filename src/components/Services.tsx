import React from 'react';
import { SERVICES } from '../constants/portfolioData';

export const Services: React.FC = () => {
  return (
    <section
      className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto"
      id="services"
    >
      <div className="text-center mb-lg">
        <h2 className="font-headline-md text-headline-md text-dark-olive mb-4">
          Fokus & Minat
        </h2>
        <p className="font-body-md text-body-md text-secondary max-w-2xl mx-auto">
          Bidang-bidang di dunia software engineering yang paling saya minati dan terus saya dalami.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="glass p-md rounded-2xl relative overflow-hidden group matcha-glow border border-primary/10"
          >
            {/* Decorative Corner Circle (matches About metric cards) */}
            <div className="absolute -top-10 -right-10 w-20 h-20 rounded-full border-[1.5px] border-primary/20 bg-primary/[0.03] pointer-events-none group-hover:scale-115 transition-transform duration-500 z-0"></div>

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-primary">
                  {service.icon}
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-dark-olive mb-2">
                {service.title}
              </h3>
              <p className="font-body-sm text-body-sm text-secondary">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
