import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { EDUCATION, CERTIFICATIONS } from '../constants/portfolioData';
import type { CertificationItem } from '../types';

interface ActiveCert {
  cert: CertificationItem;
  rect: { top: number; left: number; width: number; height: number };
}

export const Education: React.FC = () => {
  const [activeCert, setActiveCert] = useState<ActiveCert | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Keep the marquee frozen for as long as the lightbox is open/closing, so it
  // morphs back to the exact pill that was clicked instead of a shifted one.
  const isPaused = isHovering || activeCert !== null;

  const openCert = (cert: CertificationItem, target: HTMLElement) => {
    const rect = target.getBoundingClientRect();
    setActiveCert({
      cert,
      rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
    });
    // paint at the pill's exact position/size first, then transition to the full view
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsOpen(true));
    });
  };

  const closeCert = () => {
    setIsOpen(false);
    window.setTimeout(() => setActiveCert(null), 400);
  };

  return (
    <section
      className="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto"
      id="education"
    >
      <h2 className="font-headline-md text-headline-md text-dark-olive mb-lg text-center">
        Pendidikan & Sertifikasi
      </h2>

      <div className="max-w-3xl mx-auto space-y-md mb-lg">
        {EDUCATION.map((edu) => (
          <div
            key={edu.institution}
            className="glass p-md rounded-2xl border border-primary/10 matcha-glow"
          >
            {edu.image ? (
              <img
                src={edu.image}
                alt={edu.institution}
                className="w-full h-40 md:h-48 object-cover rounded-xl mb-4"
              />
            ) : (
              // TODO: isi `image` di EDUCATION (portfolioData.ts) untuk mengganti placeholder ini
              <div className="w-full h-40 md:h-48 rounded-xl bg-surface-container-low border border-dashed border-primary/25 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-4xl text-primary/30">
                  image
                </span>
              </div>
            )}

            <span className="font-label-md text-label-md text-primary bg-primary-fixed px-3 py-1 rounded-full inline-block mb-3">
              {edu.period}
            </span>
            <h3 className="font-headline-sm text-headline-sm text-dark-olive">
              {edu.institution}
            </h3>
            <p className="font-body-sm text-body-sm text-secondary mb-2">
              {edu.program}
            </p>
            <p className="font-body-md text-body-md text-secondary">
              {edu.description}
            </p>
          </div>
        ))}
      </div>

      {/* Sertifikasi - running text (marquee) kanan ke kiri, berhenti saat hover, klik untuk lihat gambar */}
      <div>
        <h3 className="font-headline-sm text-headline-sm text-dark-olive mb-4 text-center">
          Sertifikasi
        </h3>
        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <div
            className="flex w-max gap-sm animate-marquee"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {[...CERTIFICATIONS, ...CERTIFICATIONS].map((cert, index) => (
              <button
                key={`${cert.name}-${index}`}
                type="button"
                onClick={(e) => openCert(cert, e.currentTarget)}
                className="glass px-4 py-2.5 rounded-full font-body-sm text-body-sm text-secondary border border-primary/10 hover:border-primary/45 hover:bg-white/60 transition-all cursor-pointer flex items-center gap-2 shrink-0 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0"></span>
                <span>
                  {cert.name}{' '}
                  <span className="text-secondary/60">
                    · {cert.issuer}, {cert.year}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox: memorph dari bentuk pill teks menjadi tampilan gambar sertifikat.
          Diportalkan ke document.body agar backdrop-nya benar-benar full-viewport —
          section ini menjadi containing block untuk elemen fixed di dalamnya begitu
          animasi scroll-reveal global (App.tsx) menambahkan translate-y, jadi tanpa
          portal backdrop-nya hanya menutupi kotak section, bukan seluruh layar. */}
      {activeCert &&
        createPortal(
          <div
          className={`fixed inset-0 z-60 transition-colors duration-300 ${
            isOpen ? 'bg-black/50' : 'bg-black/0'
          }`}
          onClick={closeCert}
        >
          <div
            className="fixed bg-white shadow-2xl overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={
              isOpen
                ? {
                    top: '50%',
                    left: '50%',
                    width: 'min(90vw, 420px)',
                    height: 'min(80vh, 480px)',
                    transform: 'translate(-50%, -50%)',
                    borderRadius: '24px',
                  }
                : {
                    top: activeCert.rect.top,
                    left: activeCert.rect.left,
                    width: activeCert.rect.width,
                    height: activeCert.rect.height,
                    transform: 'translate(0, 0)',
                    borderRadius: '9999px',
                  }
            }
            onClick={(e) => e.stopPropagation()}
          >
            {/* Text pill content, fades out as it morphs open */}
            <div
              className={`absolute inset-0 flex items-center justify-center gap-2 px-4 transition-opacity duration-150 ${
                isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0"></span>
              <span className="font-body-sm text-body-sm text-secondary whitespace-nowrap">
                {activeCert.cert.name}{' '}
                <span className="text-secondary/60">
                  · {activeCert.cert.issuer}, {activeCert.cert.year}
                </span>
              </span>
            </div>

            {/* Image content: fades in slowly after the pill morphs open, but fades
                out quickly (no delay) when closing so it doesn't linger and blend
                with the text while the card is shrinking back down. */}
            <div
              className={`absolute inset-0 flex flex-col transition-opacity ${
                isOpen
                  ? 'duration-300 delay-150 opacity-100'
                  : 'duration-150 opacity-0 pointer-events-none'
              }`}
            >
              {activeCert.cert.image ? (
                <img
                  src={activeCert.cert.image}
                  alt={activeCert.cert.name}
                  className="w-full h-full object-cover"
                />
              ) : activeCert.cert.file ? (
                <div className="flex-1 relative bg-surface-container-low">
                  <iframe
                    src={activeCert.cert.file}
                    title={activeCert.cert.name}
                    className="w-full h-full border-0"
                  />
                  <a
                    href={activeCert.cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-white/90 hover:bg-white text-primary font-label-md text-label-md px-3 py-1.5 rounded-full shadow-md transition-colors"
                  >
                    <span className="material-symbols-outlined text-base">open_in_new</span>
                    Buka PDF
                  </a>
                </div>
              ) : (
                <div className="flex-1 bg-surface-container-low flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <span className="material-symbols-outlined text-5xl text-primary/30">
                    image
                  </span>
                  <p className="font-body-sm text-body-sm text-secondary">
                    Gambar sertifikat belum diunggah
                  </p>
                </div>
              )}
              <div className="p-4 bg-white border-t border-primary/10 shrink-0">
                <div className="font-headline-sm text-[15px] font-bold text-dark-olive">
                  {activeCert.cert.name}
                </div>
                <div className="font-body-sm text-body-sm text-secondary">
                  {activeCert.cert.issuer} · {activeCert.cert.year}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={closeCert}
              aria-label="Tutup"
              className={`absolute top-3 right-3 w-10 h-10 rounded-full bg-black/40 text-white flex items-center justify-center transition-opacity duration-200 ${
                isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>
        </div>,
        document.body
        )}
    </section>
  );
};

export default Education;
