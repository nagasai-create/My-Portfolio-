import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  index?: string;
  title: string;
  serifAccent?: string;
  accentWord?: string;
  subtitle?: string;
  align?: 'center' | 'left';
  theme?: 'dark' | 'light';
}

export function SectionHeader({
  eyebrow,
  index,
  title,
  serifAccent,
  accentWord,
  subtitle,
  align = 'center',
  theme = 'dark',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  const isLight = theme === 'light';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-7 sm:mb-8 md:mb-9 ${isCenter ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-2.5 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-[1px] w-7 bg-[#E87524]" aria-hidden="true" />
        <span
          className={`font-mono text-[11px] font-medium uppercase tracking-[0.22em] ${
            isLight ? 'text-[#C65D19]' : 'text-[#E87524]'
          }`}
        >
          {index ? `${index} · ` : ''}
          {eyebrow}
        </span>
        {isCenter && <span className="h-[1px] w-7 bg-[#E87524]" aria-hidden="true" />}
      </div>

      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight leading-[1.12] ${
          isLight ? 'text-[#0B1F3A]' : 'text-[#E9DDCB]'
        }`}
      >
        {title}{' '}
        {serifAccent && (
          <span
            className={`font-serif italic font-semibold ${
              isLight ? 'text-[#C65D19]' : 'text-[#E87524]'
            }`}
          >
            {serifAccent}
          </span>
        )}
        {accentWord && (
          <span className={isLight ? 'text-[#C65D19]' : 'text-[#E87524]'}>
            {accentWord}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-2.5 text-[15px] sm:text-base leading-relaxed ${
            isLight ? 'text-[#33465D]' : 'text-[#B9C2CE]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
