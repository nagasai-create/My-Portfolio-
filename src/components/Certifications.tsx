import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, Expand, Trophy, X } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeCert = activeIndex !== null ? CERTIFICATES[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % CERTIFICATES.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % CERTIFICATES.length));
  };

  return (
    <section
      id="certifications"
      className="relative py-12 sm:py-14 lg:py-[68px] bg-[#F5EFE6] text-[#0B1F3A] border-t border-[#D8C3A5]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          theme="light"
          index="06"
          eyebrow="Verified Credentials"
          title="CERTIFICATIONS &"
          serifAccent="Achievements"
          subtitle="Original verified certificates across Power BI analytics, Data Science, Cloud fundamentals, Python programming, and full-stack internships. Click any certificate to inspect."
        />

        {/* Certificates Gallery */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CERTIFICATES.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.06 }}
              className="group rounded-2xl overflow-hidden bg-[#0B1F3A] border border-[#0B1F3A] hover:border-[#E87524] shadow-[0_22px_48px_-26px_rgba(11,31,58,0.45)] transition-all duration-300 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative w-full aspect-[16/11] bg-[#E9DDCB] p-2.5 overflow-hidden cursor-zoom-in text-left"
                aria-label={`Preview certificate: ${cert.title}`}
              >
                <div className="relative w-full h-full rounded-lg overflow-hidden bg-white shadow-inner">
                  <img
                    src={cert.image}
                    alt={cert.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#071426]/0 group-hover:bg-[#071426]/35 transition-colors duration-300 flex items-center justify-center"
                  >
                    <div className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 px-3.5 py-2 rounded-lg bg-[#071426]/92 border border-[#E87524] inline-flex items-center gap-2 text-xs font-medium text-[#F8F5EF]">
                      <Expand className="w-3.5 h-3.5 text-[#E87524]" />
                      <span>Preview</span>
                    </div>
                  </div>
                </div>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#071426]/90 border border-[#D8C3A5]/45 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#E9DDCB]">
                  {cert.category}
                </span>
              </button>

              <div className="p-4 sm:p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs font-mono text-[#D8C3A5]">
                  <Award className="w-3.5 h-3.5 text-[#E87524] shrink-0" aria-hidden="true" />
                  <span className="truncate">{cert.issuer}</span>
                </div>

                <h3 className="font-display text-base sm:text-[17px] font-bold text-[#F8F5EF] mt-1.5 leading-snug group-hover:text-[#E9DDCB] transition-colors">
                  {cert.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-[#B9C2CE] mt-2 mb-3.5 leading-relaxed">
                  {cert.description}
                </p>

                <div className="mt-auto pt-3 flex items-center justify-between gap-2 text-[11px] font-mono text-[#B9C2CE] border-t border-[#263B52]">
                  <span>{cert.date}</span>
                  {cert.score ? (
                    <span className="text-[#E87524] font-semibold">{cert.score}</span>
                  ) : cert.credentialId ? (
                    <span className="truncate max-w-[145px] text-[#D8C3A5]" title={cert.credentialId}>
                      ID: {cert.credentialId}
                    </span>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Notable Achievements & Responsibility */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-8 rounded-2xl p-5 sm:p-6 bg-[#071426] border border-[#263B52] shadow-[0_24px_54px_-28px_rgba(11,31,58,0.5)]"
        >
          <div className="flex items-center gap-3 mb-4 pb-3.5 border-b border-[#263B52]">
            <div className="w-9 h-9 rounded-lg bg-[#E87524]/18 border border-[#E87524]/45 flex items-center justify-center shrink-0">
              <Trophy className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#E9DDCB]">
                Achievements &amp; Responsibilities
              </h3>
              <p className="text-xs text-[#B9C2CE]">
                Research, student leadership, creative arts, and athletics highlights.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-4 bg-[#0B1F3A] border border-[#263B52] hover:border-[#E87524]/55 transition-colors"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E87524]">
                  {item.context}
                </p>
                <h4 className="font-display text-sm font-semibold text-[#F8F5EF] mt-1.5 leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-[#B9C2CE] mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[90] bg-[#040B15]/92 backdrop-blur-lg p-4 sm:p-6 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0B1F3A] border border-[#D8C3A5]/40 shadow-2xl p-4 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#263B52]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E87524]">
                    {activeCert.issuer} · {activeCert.date}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg sm:text-xl font-bold text-[#E9DDCB] mt-0.5"
                  >
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 rounded-lg bg-[#071426] border border-[#D8C3A5]/35 flex items-center justify-center text-[#E9DDCB] hover:border-[#E87524] hover:text-[#E87524] shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative mt-4 rounded-xl overflow-hidden bg-[#071426] border border-[#263B52] p-2 flex items-center justify-center min-h-[240px]">
                <img
                  src={activeCert.image}
                  alt={activeCert.imageAlt}
                  className="w-full max-h-[60vh] object-contain rounded-lg"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-[#B9C2CE] space-y-1">
                  <p>{activeCert.description}</p>
                  {activeCert.credentialId && (
                    <p className="font-mono text-[11px] text-[#D8C3A5]">
                      Credential / Roll ID: {activeCert.credentialId}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous certificate"
                    className="w-9 h-9 rounded-lg bg-[#071426] border border-[#D8C3A5]/35 flex items-center justify-center text-[#E9DDCB] hover:border-[#E87524] hover:text-[#E87524] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-xs text-[#D8C3A5] px-1">
                    {activeIndex + 1} / {CERTIFICATES.length}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next certificate"
                    className="w-9 h-9 rounded-lg bg-[#071426] border border-[#D8C3A5]/35 flex items-center justify-center text-[#E9DDCB] hover:border-[#E87524] hover:text-[#E87524] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
