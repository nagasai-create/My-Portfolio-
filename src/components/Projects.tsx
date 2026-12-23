import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, BarChart3, CheckCircle2, ExternalLink, Info, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORIES = ['All', 'Data Analytics', 'AI / Deep Learning', 'Full Stack'] as const;

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative py-12 sm:py-14 lg:py-[68px] bg-[#0B1F3A] border-t border-[#263B52]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Portfolio"
          title="SELECTED"
          serifAccent="Work"
          subtitle="Turning ideas and data into practical solutions across analytics dashboards, full-stack web apps, and deep learning research."
        />

        {/* Editorial Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-7"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`relative px-4 py-2 rounded-lg text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#F8F5EF]'
                    : 'text-[#D8C3A5] hover:text-[#F8F5EF] bg-[#071426]/80 border border-[#263B52] hover:border-[#D8C3A5]/45'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg btn-orange"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-5 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group bg-[#071426] border border-[#263B52] hover:border-[#E87524]/60 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.75)]"
              >
                {/* Project Media */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative block w-full aspect-[16/10] overflow-hidden bg-[#071426] text-left cursor-pointer border-b border-[#263B52]"
                  aria-label={`Open details for ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/15 to-transparent opacity-80"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-md bg-[#071426]/88 backdrop-blur-md border border-[#D8C3A5]/40 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#E9DDCB]">
                      {project.category}
                    </span>

                    {project.badgeLogo && (
                      <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#D8C3A5]/45 shadow-lg bg-white shrink-0">
                        <img
                          src={project.badgeLogo}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  {/* Quick Hover Cue */}
                  <div className="absolute bottom-4 right-4 w-9 h-9 rounded-lg bg-[#071426]/88 backdrop-blur-md border border-[#D8C3A5]/35 flex items-center justify-center text-[#E9DDCB] transition-all duration-300 group-hover:bg-[#E87524] group-hover:text-[#F8F5EF] group-hover:border-[#E87524]">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </button>

                {/* Project Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg sm:text-[1.25rem] font-bold text-[#E9DDCB] leading-snug group-hover:text-[#F8F5EF] transition-colors">
                        {project.title}
                      </h3>
                      <p className="font-serif italic text-sm text-[#D8C3A5]/85 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm text-[#B9C2CE] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-3.5 mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md font-mono text-[10.5px] bg-[#0B1F3A] text-[#D8C3A5] border border-[#263B52]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Footer */}
                  <div className="mt-auto pt-4 flex flex-wrap items-center gap-2.5 border-t border-[#263B52]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide btn-orange hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.links[0] && (
                      <a
                        href={project.links[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-medium text-[#E9DDCB] bg-[#0B1F3A] border border-[#D8C3A5]/30 hover:border-[#E87524] hover:text-[#F8F5EF] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#E87524]" />
                        <span>Live Showcase</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-[#040B15]/88 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B1F3A] border border-[#D8C3A5]/35 shadow-2xl"
            >
              {/* Modal Close */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="sticky top-4 float-right mr-4 z-20 w-10 h-10 rounded-lg bg-[#071426]/90 backdrop-blur-md border border-[#D8C3A5]/35 flex items-center justify-center text-[#E9DDCB] hover:border-[#E87524] hover:text-[#E87524] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-[#071426] -mt-10 border-b border-[#263B52]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/25 to-transparent"
                />
                <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-md bg-[#071426]/90 border border-[#E87524]/45 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E87524]">
                    {selectedProject.category}
                  </span>
                  <span className="px-3 py-1 rounded-md bg-[#071426]/85 border border-[#D8C3A5]/30 font-mono text-[10px] text-[#E9DDCB]">
                    {selectedProject.date}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-[#E9DDCB]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="font-serif italic text-base text-[#D8C3A5] mt-1">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <p className="text-[15px] text-[#F8F5EF]/88 leading-[1.78]">
                  {selectedProject.longDescription}
                </p>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D8C3A5] mb-3.5 flex items-center gap-2">
                    <span className="w-5 h-[1px] bg-[#E87524]" aria-hidden="true" />
                    Key Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-[#E9DDCB]/90 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#E87524] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedProject.researchNote && (
                  <div className="rounded-xl p-4 bg-[#071426] border-l-4 border-[#E87524] flex items-start gap-3">
                    <Info className="w-4 h-4 text-[#E87524] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs sm:text-[13px] text-[#D8C3A5] leading-relaxed">
                      {selectedProject.researchNote}
                    </p>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B9C2CE] mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-md font-mono text-xs bg-[#071426] text-[#E9DDCB] border border-[#263B52]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="pt-5 border-t border-[#263B52] flex flex-wrap items-center gap-3">
                  {selectedProject.links.length > 0 ? (
                    selectedProject.links.map((link) => (
                      <div key={link.url} className="flex flex-col gap-1">
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                            link.type === 'web'
                              ? 'btn-orange'
                              : 'text-[#E9DDCB] bg-[#071426] border border-[#D8C3A5]/35 hover:border-[#E87524]'
                          }`}
                        >
                          {link.type === 'powerbi' ? (
                            <BarChart3 className="w-3.5 h-3.5 text-[#E87524]" />
                          ) : (
                            <ExternalLink className="w-3.5 h-3.5" />
                          )}
                          <span>{link.label}</span>
                        </a>
                        {link.note && (
                          <span className="text-[10px] text-[#B9C2CE] pl-1">{link.note}</span>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-[#B9C2CE]">
                      Public repository/live deployment URL is not currently published for this project.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
