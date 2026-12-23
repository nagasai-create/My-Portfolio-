import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap, Code2, BarChart3 } from 'lucide-react';
import { HIGHLIGHTS } from '../data/portfolio';

const ICONS = [Briefcase, GraduationCap, Code2, BarChart3];

function CountUpValue({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }

    const duration = 850;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export function Highlights() {
  return (
    <section
      aria-label="Professional highlights"
      className="relative z-10 py-6 sm:py-7 bg-[#071426] border-y border-[#263B52]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
        >
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.label}
                className="navy-card navy-card-hover rounded-2xl p-4 sm:p-[18px] flex items-start gap-3.5"
              >
                <div className="flex flex-col items-center gap-1.5 shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-[#071426] border border-[#E87524]/45 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#E87524]" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[9.5px] text-[#E87524]/85 tracking-widest">
                    0{idx + 1}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xl sm:text-[1.4rem] font-bold text-[#E9DDCB] leading-tight">
                    {item.numericValue !== undefined ? (
                      <CountUpValue target={item.numericValue} suffix={item.suffix} />
                    ) : (
                      item.value
                    )}
                  </p>
                  <p className="text-xs font-semibold text-[#F8F5EF] mt-1">{item.label}</p>
                  <p className="text-xs text-[#B9C2CE] mt-0.5 leading-snug">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
