import React, { useState } from 'react';
import { SERVICES } from '../constants/portfolioData';
import type { ServiceCategory } from '../types';

const TABS: { key: ServiceCategory; label: string; icon: string }[] = [
  { key: 'it', label: 'IT', icon: 'code' },
  { key: 'datacenter', label: 'Data Center', icon: 'dns' },
];

export const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('it');
  const filteredServices = SERVICES.filter((service) => service.category === activeTab);

  return (
    <section
      className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto"
      id="services"
    >
      <div className="text-center mb-lg">
        <h2 className="font-headline-md text-headline-md text-dark-olive mb-4">
          Fokus & Minat
        </h2>
        <p className="font-body-md text-body-md text-secondary max-w-2xl mx-auto mb-6">
          Dua sudut pandang yang saya jalani: dunia IT/Software Engineering dan Data Center. Pilih salah satu untuk melihat fokusnya.
        </p>

        {/* Toggle IT / Data Center */}
        <div className="inline-flex glass p-1.5 rounded-full border border-primary/10 gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-5 py-2 rounded-full font-label-md text-label-md transition-all duration-300 cursor-pointer ${
                activeTab === tab.key
                  ? 'bg-primary text-white shadow-md'
                  : 'text-secondary hover:bg-white/50'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {tab.icon}
              </span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {filteredServices.map((service) => (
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
