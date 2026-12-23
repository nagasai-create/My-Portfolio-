import { motion } from 'framer-motion';
import { Briefcase, Compass, GraduationCap, MapPin, Target } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CARD_ICONS = [GraduationCap, Briefcase, Compass];

export function About() {
  return (
    <section
      id="about"
      className="relative py-12 sm:py-14 lg:py-[68px] bg-[#F5EFE6] text-[#0B1F3A] overflow-hidden"
    >
      {/* Subtle Architectural Grid on Warm Ivory */}
      <div
        aria-hidden="true"
        className="absolute inset-0 editorial-grid-ivory opacity-75 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_35%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          theme="light"
          index="01"
          eyebrow="Get to Know Me"
          title="MY PROFESSIONAL"
          serifAccent="Journey"
          subtitle="Combining analytical discipline, computer science foundations, and advanced study in Artificial Intelligence & Machine Learning."
        />

        <div className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto">
              {/* Offset Burnt Orange Editorial Corner Accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3.5 -left-3.5 w-28 h-28 border-b-[3px] border-l-[3px] border-[#E87524] rounded-bl-2xl"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3.5 -right-3.5 w-28 h-28 border-t border-r border-[#0B1F3A]/25 rounded-tr-2xl"
              />

              <div className="relative rounded-2xl p-3 bg-[#0B1F3A] shadow-[0_28px_60px_-24px_rgba(11,31,58,0.45)]">
                <div className="relative rounded-xl overflow-hidden aspect-[4/4.2] bg-[#071426]">
                  <img
                    src={PROFILE.portrait}
                    alt="Palaparthi Naga Sai"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071426]/65 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#071426]/90 border border-[#D8C3A5]/35 text-[11.5px] font-medium text-[#E9DDCB]">
                      <MapPin className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />
                      <span>Andhra Pradesh / Jabalpur, India</span>
                    </div>
                  </div>
                </div>

                {/* Compact Core Pillars inside Navy Frame */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  {['Analytics', 'Python & SQL', 'AI / ML'].map((pillar) => (
                    <div
                      key={pillar}
                      className="px-2 py-2 rounded-lg bg-[#071426] border border-[#263B52] font-mono text-[10.5px] uppercase tracking-wider text-[#D8C3A5]"
                    >
                      {pillar}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Navy Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-4"
          >
            {/* Three Deep Navy Information Cards on Ivory */}
            <div className="grid sm:grid-cols-3 gap-3.5">
              {PROFILE.infoCards.map((card, idx) => {
                const Icon = CARD_ICONS[idx % CARD_ICONS.length];
                return (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="rounded-2xl p-4 bg-[#0B1F3A] border border-[#0B1F3A] hover:border-[#E87524] shadow-[0_18px_36px_-22px_rgba(11,31,58,0.55)] transition-colors duration-300"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#071426] border border-[#E87524]/45 flex items-center justify-center mb-2.5">
                      <Icon className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D8C3A5]/80">
                      {card.label}
                    </p>
                    <p className="font-display text-base sm:text-lg font-bold text-[#F8F5EF] mt-0.5">
                      {card.value}
                    </p>
                    <p className="text-xs text-[#B9C2CE] mt-0.5 leading-snug">{card.sub}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Editorial Bio Copy */}
            <div className="space-y-3 text-[15px] text-[#24364B] leading-[1.72]">
              {PROFILE.aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Editorial Career Objective Pull-Quote */}
            <div className="rounded-xl p-4 sm:p-5 bg-[#E9DDCB]/70 border-l-4 border-[#E87524]">
              <div className="flex items-start gap-3.5">
                <Target className="w-5 h-5 text-[#C65D19] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B1F3A]">
                    Career Objective
                  </h3>
                  <p className="mt-1.5 font-serif italic text-[15.5px] sm:text-base text-[#0B1F3A]/90 leading-relaxed">
                    &ldquo;{PROFILE.objective}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
