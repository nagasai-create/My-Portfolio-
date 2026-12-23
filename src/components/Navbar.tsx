import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, RESUME_PATH } from '../data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 180;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#071426]/95 backdrop-blur-xl border-b border-[#263B52] shadow-[0_12px_36px_rgba(0,0,0,0.45)] py-3'
            : 'bg-[#071426]/65 backdrop-blur-md border-b border-[#D8C3A5]/10 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Editorial Brand Mark: NS | Naga Sai */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-3 group shrink-0"
            aria-label="Palaparthi Naga Sai - Home"
          >
            <div className="relative w-9 h-9 rounded-lg border border-[#D8C3A5]/55 bg-[#0B1F3A] flex items-center justify-center transition-colors duration-300 group-hover:border-[#E87524]">
              <span className="font-serif font-bold text-sm tracking-tight text-[#E9DDCB]">
                {PROFILE.shortLogo}
              </span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#E87524] absolute -top-0.5 -right-0.5"
              />
            </div>
            <div className="flex items-center gap-2.5 leading-none">
              <span className="hidden sm:inline-block h-4 w-[1px] bg-[#D8C3A5]/35" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-display font-semibold text-sm sm:text-[15px] text-[#E9DDCB] tracking-tight">
                  {PROFILE.displayLogoName}
                </span>
                <span className="hidden sm:block font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#B9C2CE] mt-0.5">
                  Data · AI / ML
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive ? 'text-[#F8F5EF]' : 'text-[#D8C3A5]/85 hover:text-[#F8F5EF]'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] rounded-full bg-[#E87524]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Compact Tablet Navigation (lg to xl) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex xl:hidden items-center gap-0.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative px-2.5 py-2 text-xs font-medium transition-colors ${
                    isActive ? 'text-[#E87524]' : 'text-[#D8C3A5]/85 hover:text-[#F8F5EF]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] rounded-full bg-[#E87524]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={RESUME_PATH}
              download="Palaparthi Naga Sai - Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide btn-orange"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D8C3A5]/35 bg-[#0B1F3A] text-[#E9DDCB] hover:border-[#E87524] transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#040B15]/80 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[82vw] max-w-xs bg-[#071426] border-l border-[#263B52] p-6 flex flex-col lg:hidden shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between pb-6 border-b border-[#263B52]">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg border border-[#D8C3A5]/55 bg-[#0B1F3A] flex items-center justify-center">
                    <span className="font-serif font-bold text-sm text-[#E9DDCB]">
                      {PROFILE.shortLogo}
                    </span>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm text-[#E9DDCB]">
                      {PROFILE.displayLogoName}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#E87524]">
                      Portfolio
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-lg border border-[#263B52] flex items-center justify-center text-[#D8C3A5] hover:border-[#E87524] hover:text-[#F8F5EF]"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto py-6 flex flex-col gap-1" aria-label="Mobile links">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.035 * idx }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`px-4 py-3 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
                        isActive
                          ? 'bg-[#0B1F3A] text-[#E87524] border-l-2 border-[#E87524]'
                          : 'text-[#D8C3A5] hover:text-[#F8F5EF] hover:bg-[#0B1F3A]/60 border-l-2 border-transparent'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] text-[#B9C2CE]/70">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </nav>

              <div className="pt-5 border-t border-[#263B52]">
                <a
                  href={RESUME_PATH}
                  download="Palaparthi Naga Sai - Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold btn-orange"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
