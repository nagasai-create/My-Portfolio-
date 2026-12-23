import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Code2,
  Sparkles,
} from 'lucide-react';
import { CONTENT_CREATION } from '../data/portfolio';
import { SocialIcon } from './SocialIcon';

const CATEGORY_ICONS = [Sparkles, Code2, Briefcase, BarChart3, BookOpen];

export function ContentCreation() {
  return (
    <section
      id="content-creation"
      className="relative py-12 sm:py-14 lg:py-[68px] bg-[#071426] border-t border-[#263B52]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-[#D8C3A5]/35 bg-[#0B1F3A] p-6 sm:p-8 lg:p-9 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.65)]"
        >
          {/* Decorative top burnt-orange hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#E87524] via-[#D8C3A5] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#E87524]/10 blur-[100px]"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[1px] w-7 bg-[#E87524]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#E87524]">
                  07 · {CONTENT_CREATION.brand} Channel
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-bold tracking-tight text-[#E9DDCB] leading-tight">
                BEYOND TECHNOLOGY —{' '}
                <span className="font-serif italic font-semibold text-[#E87524]">
                  Content Creation
                </span>
              </h2>

              <p className="text-[15px] sm:text-base text-[#B9C2CE] leading-[1.8] max-w-2xl">
                {CONTENT_CREATION.description}
              </p>

              {/* Content Categories */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {CONTENT_CREATION.categories.map((cat, idx) => {
                  const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
                  return (
                    <span
                      key={cat}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-medium bg-[#071426] border border-[#263B52] text-[#E9DDCB]"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />
                      {cat}
                    </span>
                  );
                })}
              </div>

              {/* Channel CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={CONTENT_CREATION.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold btn-orange hover:-translate-y-0.5"
                >
                  <SocialIcon name="youtube" className="w-4 h-4" />
                  <span>Visit YouTube Channel</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={CONTENT_CREATION.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium text-[#E9DDCB] bg-[#071426] border border-[#D8C3A5]/35 hover:border-[#E87524] transition-colors"
                >
                  <SocialIcon name="instagram" className="w-4 h-4 text-[#E87524]" />
                  <span>Follow on Instagram</span>
                </a>
              </div>
            </div>

            {/* Right Editorial Brand Card (Sand-accented matte frame) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl p-5 bg-[#F5EFE6] text-[#0B1F3A] border border-[#D8C3A5] shadow-2xl">
                <div className="flex items-center gap-3 pb-3.5 border-b border-[#D8C3A5]">
                  <div className="w-12 h-12 rounded-xl bg-[#0B1F3A] border border-[#E87524]/60 flex items-center justify-center shrink-0">
                    <span className="font-serif font-bold text-[#E9DDCB] text-lg">NS</span>
                  </div>
                  <div>
                    <p className="font-display font-bold text-lg text-[#0B1F3A] leading-tight">
                      {CONTENT_CREATION.brand}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#C65D19]">
                      AI · Coding · Careers
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-[#071426] border border-[#263B52] p-3.5 space-y-3">
                  <div className="w-full rounded-lg overflow-hidden bg-[#0B1F3A] border border-[#263B52] flex items-center justify-center">
                    <img
                      src="./assets/nstechlife-banner.jpg"
                      alt="NSTechLife YouTube channel banner — Learn Today, Build Skills, Brighter Tomorrow"
                      loading="lazy"
                      className="w-full h-auto object-contain block"
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#B9C2CE]">
                    <span>Handle: @NSTechBoy</span>
                    <span className="text-[#E87524] font-mono">Tech Education</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
