import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section id="experience" className="relative py-12 sm:py-14 lg:py-[68px] bg-[#071426]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Career"
          title="PROFESSIONAL"
          serifAccent="Experience"
          subtitle="Two years of hands-on experience supporting structured datasets, data annotation, quality review, and GIS-related operational workflows."
        />

        <div className="relative">
          {/* Burnt Orange Timeline Rail */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-7 top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#E87524] via-[#D8C3A5]/45 to-transparent"
          />

          <div className="space-y-5">
            {EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative sm:pl-16"
              >
                {/* Orange Timeline Marker */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-[15px] top-6 w-6 h-6 rounded-full bg-[#071426] border-2 border-[#E87524] items-center justify-center shadow-[0_0_0_5px_rgba(232,117,36,0.14)]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#E87524]" />
                </div>

                {/* Experience Card */}
                <div className="navy-card navy-card-hover rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 pb-4 border-b border-[#263B52]">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#071426] border border-[#D8C3A5]/35 flex items-center justify-center shrink-0">
                        <Briefcase className="w-5 h-5 text-[#E87524]" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded font-mono text-[10px] uppercase tracking-[0.18em] bg-[#E87524]/15 text-[#E87524] border border-[#E87524]/35 mb-2">
                          {item.type}
                        </span>
                        <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#E9DDCB]">
                          {item.role}
                        </h3>
                        <p className="font-serif italic text-lg text-[#D8C3A5] mt-0.5">
                          {item.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col items-start md:items-end gap-2 shrink-0">
                      <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#071426] border border-[#263B52] text-xs font-mono text-[#E9DDCB]">
                        <Calendar className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />
                        <span>{item.duration}</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#D8C3A5]/12 border border-[#D8C3A5]/30 text-xs font-medium text-[#E9DDCB]">
                        <Clock className="w-3 h-3 text-[#E87524]" aria-hidden="true" />
                        <span>{item.tenure}</span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[15px] text-[#B9C2CE] leading-[1.72]">
                    {item.summary}
                  </p>

                  <div className="mt-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D8C3A5] mb-3 flex items-center gap-2">
                      <span className="w-5 h-[1px] bg-[#E87524]" aria-hidden="true" />
                      Key Responsibilities
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      {item.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-start gap-2.5 text-sm text-[#E9DDCB]/90 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#E87524] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#263B52] flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#071426] text-[#D8C3A5] border border-[#263B52]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-5 sm:pl-16 text-xs text-[#B9C2CE] text-center sm:text-left"
          >
            Prior verified training internships (Data Science at SkillDzire &amp; APSCHE; Python Full Stack at Codegnan IT Solutions) are featured in{' '}
            <a
              href="#certifications"
              className="text-[#E87524] hover:text-[#E9DDCB] underline underline-offset-4 transition-colors"
            >
              Certifications &amp; Achievements
            </a>
            .
          </motion.p>
        </div>
      </div>
    </section>
  );
}
