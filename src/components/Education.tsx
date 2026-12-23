import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="relative py-12 sm:py-14 lg:py-[68px] bg-[#0B1F3A] border-t border-[#263B52]/70"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Academic Foundation"
          title="EDUCATION &"
          serifAccent="Credentials"
          subtitle="A steady progression from foundational sciences and computer science engineering to postgraduate specialization in Artificial Intelligence & Machine Learning."
        />

        <div className="relative">
          {/* Timeline Rail */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-7 top-4 bottom-4 w-[1.5px] bg-gradient-to-b from-[#E87524] via-[#D8C3A5]/40 to-[#263B52]"
          />

          <div className="space-y-4">
            {EDUCATION.map((edu, idx) => (
              <motion.article
                key={edu.degree}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative sm:pl-16"
              >
                {/* Marker */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:flex absolute left-[15px] top-6 w-6 h-6 rounded-full items-center justify-center ${
                    edu.featured
                      ? 'bg-[#E87524] border-2 border-[#E9DDCB] shadow-[0_0_0_6px_rgba(232,117,36,0.2)]'
                      : 'bg-[#071426] border-2 border-[#E87524]/80'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      edu.featured ? 'bg-[#071426]' : 'bg-[#D8C3A5]'
                    }`}
                  />
                </div>

                {/* Card */}
                <div
                  className={`relative rounded-2xl p-4 sm:p-[22px] transition-all duration-300 ${
                    edu.featured
                      ? 'bg-[#071426] border border-[#D8C3A5]/55 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]'
                      : 'bg-[#071426]/75 border border-[#263B52] hover:border-[#E87524]/50'
                  }`}
                >
                  {edu.featured && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute left-0 top-6 bottom-6 w-[3px] rounded-r bg-[#E87524]"
                    />
                  )}

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          edu.featured
                            ? 'bg-[#E87524] text-[#F8F5EF]'
                            : 'bg-[#0B1F3A] border border-[#D8C3A5]/30 text-[#D8C3A5]'
                        }`}
                      >
                        <GraduationCap className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          {edu.status && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#E87524]/18 border border-[#E87524]/45 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#E87524]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#E87524]" aria-hidden="true" />
                              {edu.status}
                            </span>
                          )}
                          {edu.score && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#D8C3A5]/14 border border-[#D8C3A5]/35 font-mono text-[11px] font-medium text-[#E9DDCB]">
                              <Award className="w-3 h-3 text-[#E87524]" aria-hidden="true" />
                              {edu.score}
                            </span>
                          )}
                        </div>

                        <h3
                          className={`font-display font-bold text-[#E9DDCB] ${
                            edu.featured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                          }`}
                        >
                          {edu.degree}
                        </h3>
                        <p className="font-serif italic text-base text-[#D8C3A5] mt-0.5">
                          {edu.field}
                        </p>
                        <p className="text-sm text-[#F8F5EF]/90 mt-1.5 font-medium">
                          {edu.institution}
                        </p>
                        {edu.location && (
                          <p className="inline-flex items-center gap-1.5 text-xs text-[#B9C2CE] mt-1">
                            <MapPin className="w-3.5 h-3.5 text-[#E87524]/80" aria-hidden="true" />
                            <span>{edu.location}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-lg bg-[#0B1F3A] border border-[#263B52] font-mono text-xs text-[#E9DDCB] shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-[#E87524]" aria-hidden="true" />
                      <span>{edu.duration}</span>
                    </div>
                  </div>

                  <p className="mt-3 sm:pl-[60px] text-sm text-[#B9C2CE] leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
