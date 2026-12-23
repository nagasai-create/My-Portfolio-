import { motion } from 'framer-motion';
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SocialIcon } from './SocialIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#263B52] bg-[#071426]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-10 sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8"
        >
          {/* Identity */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg border border-[#D8C3A5]/50 bg-[#0B1F3A] flex items-center justify-center">
                <span className="font-serif font-bold text-sm text-[#E9DDCB]">
                  {PROFILE.shortLogo}
                </span>
              </div>
              <span className="font-display text-base font-bold text-[#E9DDCB]">
                {PROFILE.fullName}
              </span>
            </a>
            <p className="mt-3 text-xs text-[#B9C2CE] max-w-xs leading-relaxed">
              Data Analyst &amp; M.Tech AIML student at IIITDM Jabalpur. Building thoughtful analytics and AI solutions.
            </p>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-5 gap-y-2.5 max-w-md"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-[#D8C3A5]/85 hover:text-[#E87524] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-9 h-9 rounded-lg border border-[#263B52] bg-[#0B1F3A] flex items-center justify-center text-[#D8C3A5] hover:text-[#F8F5EF] hover:border-[#E87524] hover:bg-[#E87524]/15 transition-colors"
              >
                <SocialIcon name={social.name} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="mt-6 pt-4 border-t border-[#263B52] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-[#B9C2CE]/80 sm:pr-16">
          <p>&copy; {year} {PROFILE.fullName}. All Rights Reserved.</p>
          <p>Designed and developed with passion by {PROFILE.fullName}.</p>
        </div>
      </div>
    </footer>
  );
}
