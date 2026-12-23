import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Briefcase,
  GraduationCap,
  Database,
} from 'lucide-react';
import { PROFILE, RESUME_PATH, SOCIAL_LINKS } from '../data/portfolio';
import { ParticleField } from './ParticleField';
import { SocialIcon } from './SocialIcon';

const CUTOUT_PORTRAIT = './assets/professional-portrait-cutout.png';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(PROFILE.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayText(PROFILE.roles[0]);
      return;
    }

    const currentRole = PROFILE.roles[roleIndex];
    let timeout: number;

    if (!isDeleting && displayText === currentRole) {
      timeout = window.setTimeout(() => setIsDeleting(true), 2300);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
      return;
    } else {
      timeout = window.setTimeout(
        () => {
          setDisplayText((prev) =>
            isDeleting
              ? currentRole.slice(0, prev.length - 1)
              : currentRole.slice(0, prev.length + 1)
          );
        },
        isDeleting ? 40 : 78
      );
    }

    return () => window.clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex items-end pt-[84px] sm:pt-[96px] lg:pt-[106px] xl:pt-[108px] pb-0 overflow-x-clip bg-gradient-to-b from-[#071426] via-[#0B1F3A] to-[#071426]"
    >
      {/* Subtle Editorial Grid & Restrained Warm Ambient Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 editorial-grid opacity-75 [mask-image:radial-gradient(ellipse_78%_70%_at_50%_42%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[10%] w-[32rem] h-[32rem] rounded-full bg-[#D8C3A5]/[0.07] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 w-[24rem] h-[24rem] rounded-full bg-[#E87524]/[0.07] blur-[110px]"
      />
      <ParticleField />

      {/* Decorative Editorial Vertical Rule on Wide Desktop */}
      <div
        aria-hidden="true"
        className="hidden 2xl:block absolute left-10 top-32 bottom-20 w-px bg-gradient-to-b from-transparent via-[#D8C3A5]/20 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-[1.02fr_0.98fr] xl:grid-cols-[0.98fr_1.02fr] gap-6 lg:gap-6 xl:gap-8 items-end">
          {/* Left Content Column (50-55%) */}
          <div className="text-center lg:text-left order-2 lg:order-1 pb-9 sm:pb-10 lg:pb-12 xl:pb-12 lg:self-start xl:pt-2">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#D8C3A5]/30 bg-[#0B1F3A]/85 mb-4"
            >
              <span className="w-2 h-2 rounded-full bg-[#E87524]" aria-hidden="true" />
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#E9DDCB]">
                {PROFILE.badge}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <p className="font-serif italic text-lg sm:text-xl text-[#D8C3A5] mb-1.5">
                Hi, I&apos;m
              </p>
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.85rem] font-bold tracking-[-0.025em] leading-[1.04] text-[#E9DDCB]">
                PALAPARTHI
                <br className="hidden sm:block" />{' '}
                <span className="text-[#F8F5EF]">NAGA</span>{' '}
                <span className="text-[#E87524]">SAI</span>
              </h1>
            </motion.div>

            {/* Thin Editorial Accent Rule */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="origin-center lg:origin-left mx-auto lg:mx-0 mt-3.5 h-[1.5px] w-20 bg-[#E87524]"
              aria-hidden="true"
            />

            {/* Animated Role Designation */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-3.5 h-8 sm:h-10 flex items-center justify-center lg:justify-start"
            >
              <span className="font-serif italic text-xl sm:text-[1.75rem] font-medium text-[#D8C3A5]">
                <span className="text-[#E87524] not-italic font-mono text-base mr-2">—</span>
                <span>{displayText}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[0.95em] bg-[#E87524] ml-1.5 align-middle animate-pulse"
                />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-3.5 max-w-xl mx-auto lg:mx-0 text-[15px] sm:text-base text-[#B9C2CE] leading-[1.68]"
            >
              {PROFILE.heroSubtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold tracking-wide btn-orange hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={RESUME_PATH}
                download="Palaparthi Naga Sai - Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-[#E9DDCB] border border-[#D8C3A5]/45 bg-[#0B1F3A]/65 hover:border-[#E87524] hover:text-[#F8F5EF] transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-[#E87524]" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-3 rounded-lg text-sm font-medium text-[#D8C3A5] hover:text-[#E87524] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#E87524]" />
                <span className="underline decoration-[#D8C3A5]/35 underline-offset-4">
                  Contact Me
                </span>
              </button>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="mt-6 flex items-center justify-center lg:justify-start gap-2.5"
            >
              <span className="hidden sm:inline font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B9C2CE]/80 mr-1">
                Follow
              </span>
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} profile`}
                  title={social.name}
                  className="w-10 h-10 rounded-lg border border-[#263B52] bg-[#0B1F3A]/75 flex items-center justify-center text-[#D8C3A5] hover:text-[#F8F5EF] hover:border-[#E87524] hover:bg-[#E87524]/15 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <SocialIcon name={social.name} className="w-[16px] h-[16px]" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Transparent Cutout Portrait Column (45-50%) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex flex-col items-center lg:items-end justify-end relative"
          >
            {/* Responsive Transparent Portrait Container — no frame, no bg, no cropping */}
            <div className="relative w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[540px] xl:max-w-[610px] h-[330px] sm:h-[420px] lg:h-[490px] xl:h-[580px] flex items-end justify-center bg-transparent">
              {/* Subtle Architectural Decorative Elements Behind Person (never over face) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[10%] bottom-[12%] top-[16%] rounded-full bg-gradient-to-tr from-[#D8C3A5]/[0.11] via-[#E87524]/[0.07] to-transparent blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[8%] w-[78%] aspect-square rounded-full border border-[#D8C3A5]/18"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute left-1/2 -translate-x-1/2 bottom-[14%] w-[62%] aspect-square rounded-full border border-dashed border-[#E87524]/22"
              />
              {/* Fine Burnt Orange Vertical Architectural Rule Behind Right Side */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute right-[7%] top-[18%] h-28 w-[2px] bg-gradient-to-b from-[#E87524] to-transparent"
              />
              {/* Subtle Dotted Graphic Cluster Behind Lower Left Shoulder */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute left-[4%] bottom-[22%] w-24 h-24 editorial-dots opacity-55"
              />

              {/* Exact Uploaded Transparent Cutout Portrait */}
              <img
                src={CUTOUT_PORTRAIT}
                alt="Palaparthi Naga Sai professional portrait"
                style={{
                  objectFit: 'contain',
                  objectPosition: 'center bottom',
                  background: 'transparent',
                }}
                className="relative z-10 w-full h-full select-none pointer-events-none drop-shadow-[0_24px_38px_rgba(0,0,0,0.48)]"
              />

              {/* Floating Card 1: 2 Years Experience (Upper-Left open negative space on xl+) */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.48, duration: 0.5 }}
                className="hidden xl:flex absolute z-20 -left-6 top-[22%] items-center gap-3 px-4 py-2.5 rounded-xl bg-[#0B1F3A]/95 backdrop-blur-md border border-[#D8C3A5]/40 shadow-[0_18px_38px_-14px_rgba(0,0,0,0.65)]"
              >
                <div className="w-8 h-8 rounded-lg bg-[#E87524]/18 border border-[#E87524]/50 flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#F8F5EF] leading-none whitespace-nowrap">
                    2 Years
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#D8C3A5] mt-1 whitespace-nowrap">
                    Experience
                  </p>
                </div>
              </motion.div>

              {/* Floating Card 2: Data Analytics | Python | SQL (Lower-Right open negative space on xl+) */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.58, duration: 0.5 }}
                className="hidden xl:flex absolute z-20 -right-5 top-[66%] items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0B1F3A]/95 backdrop-blur-md border border-[#E87524]/45 shadow-[0_18px_38px_-14px_rgba(0,0,0,0.65)]"
              >
                <Database className="w-3.5 h-3.5 text-[#E87524] shrink-0" aria-hidden="true" />
                <span className="font-mono text-[10.5px] font-medium text-[#E9DDCB] whitespace-nowrap">
                  Data Analytics | Python | SQL
                </span>
              </motion.div>

              {/* Floating Card 3: M.Tech AIML — IIITDM Jabalpur (Bottom-Left open negative space on xl+) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.68, duration: 0.5 }}
                className="hidden xl:flex absolute z-20 -left-10 bottom-7 items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0B1F3A]/95 backdrop-blur-md border border-[#D8C3A5]/45 shadow-[0_18px_38px_-14px_rgba(0,0,0,0.65)]"
              >
                <div className="w-8 h-8 rounded-lg bg-[#D8C3A5]/15 border border-[#D8C3A5]/40 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
                </div>
                <span className="text-xs font-medium text-[#F8F5EF] whitespace-nowrap">
                  M.Tech AIML — <span className="text-[#D8C3A5]">IIITDM Jabalpur</span>
                </span>
              </motion.div>
            </div>

            {/* Clean stacked info cards beneath portrait on mobile/tablet (< xl) — zero overlap with face or blazer */}
            <div className="flex xl:hidden flex-wrap justify-center gap-2.5 mt-4 mb-4 lg:mb-6 w-full max-w-lg">
              <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B1F3A] border border-[#D8C3A5]/35 text-[11px] sm:text-xs font-medium text-[#F8F5EF] shadow-lg">
                <Briefcase className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />
                <span>2 Years Experience</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B1F3A] border border-[#E87524]/45 text-[11px] sm:text-xs font-medium text-[#E9DDCB] shadow-lg">
                <Database className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />
                <span>Data Analytics | Python | SQL</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B1F3A] border border-[#D8C3A5]/35 text-[11px] sm:text-xs font-medium text-[#F8F5EF] shadow-lg">
                <GraduationCap className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />
                <span>M.Tech AIML — IIITDM Jabalpur</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
