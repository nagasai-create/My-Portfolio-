import { motion } from 'framer-motion';
import { BarChart3, Brain, Code2, Database, Sparkles, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const ICON_MAP: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  chart: BarChart3,
  database: Database,
  brain: Brain,
  wrench: Wrench,
  sparkles: Sparkles,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative py-12 sm:py-14 lg:py-[68px] bg-[#071426] border-t border-[#263B52]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Capabilities"
          title="TECHNICAL"
          serifAccent="Expertise"
          subtitle="Core programming languages, analytics tools, databases, machine learning technologies, and professional strengths applied across real projects."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group navy-card navy-card-hover rounded-2xl p-5 flex flex-col relative overflow-hidden"
              >
                {/* Top subtle orange accent line on hover */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#E87524] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                />

                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#071426] border border-[#D8C3A5]/35 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:border-[#E87524] group-hover:bg-[#E87524]/15">
                    <Icon className="w-5 h-5 text-[#E87524]" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] text-[#D8C3A5]/45 group-hover:text-[#E87524] transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#E9DDCB] leading-snug">
                  {category.title}
                </h3>
                <p className="text-xs text-[#B9C2CE] mt-1 leading-relaxed mb-4">
                  {category.description}
                </p>

                <div className="mt-auto pt-3.5 border-t border-[#263B52] flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#071426] text-[#E9DDCB] border border-[#263B52] hover:border-[#E87524]/60 hover:text-[#F8F5EF] transition-colors"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-[#E87524]"
                      />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
