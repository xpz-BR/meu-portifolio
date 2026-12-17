import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Minus, Plus } from 'lucide-react';
import { projects, type ProjectStatus } from '../config/projects';
import { EASE_EDITORIAL, editorialMaskVariants, viewportConfig } from '../lib/motion';
import { ProjectVisual } from './ProjectVisual';

function StatusBadge({ status }: { status: ProjectStatus }) {
  const isCompleted = status === 'Personal Project';

  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase ${
        isCompleted
          ? 'border-[#FF4D2E]/50 bg-[#FF4D2E]/10 text-[#FF4D2E]'
          : 'border-dashed border-white/20 bg-[#1D1D22] text-[#8C8C93]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          isCompleted ? 'bg-[#FF4D2E]' : 'bg-[#8C8C93]'
        }`}
      />
      {status}
    </span>
  );
}

export function Projects() {
  const [expandedId, setExpandedId] = useState<string>(projects[0].id);

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="work" className="border-b border-white/10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          variants={editorialMaskVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.18em] text-[#FF4D2E] uppercase">
              01 / SELECTED WORK
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#EAEAE6] uppercase sm:text-5xl">
              Index of Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8C8C93]">
            Interactive index of software builds and active concepts. Select any entry to
            inspect its architecture and stack.
          </p>
        </motion.div>

        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;

            return (
              <article key={project.id} className="bg-[#0C0C0E]">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleProject(project.id)}
                  className="group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:bg-[#141417]/60 sm:px-4 sm:py-8"
                >
                  <div className="flex flex-wrap items-baseline gap-4 sm:gap-8">
                    <span
                      className={`font-mono text-xs tracking-widest transition-colors ${
                        isExpanded ? 'text-[#FF4D2E]' : 'text-[#8C8C93] group-hover:text-[#EAEAE6]'
                      }`}
                    >
                      /{project.number}
                    </span>
                    <h3
                      className={`text-2xl font-bold tracking-[-0.03em] uppercase transition-colors sm:text-4xl ${
                        isExpanded ? 'text-[#EAEAE6]' : 'text-[#8C8C93] group-hover:text-[#EAEAE6]'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <span className="hidden font-mono text-xs tracking-wider text-[#8C8C93] md:inline">
                      — {project.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="hidden sm:block">
                      <StatusBadge status={project.status} />
                    </div>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 items-center justify-center border transition-colors ${
                        isExpanded
                          ? 'border-[#FF4D2E] bg-[#FF4D2E] text-[#0C0C0E]'
                          : 'border-white/15 bg-[#141417] text-[#EAEAE6] group-hover:border-white/35'
                      }`}
                    >
                      {isExpanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 border-t border-white/10 bg-[#141417] p-6 sm:p-8 lg:grid-cols-12">
                        <div className="flex flex-col justify-between lg:col-span-7">
                          <div>
                            <div className="mb-4 flex flex-wrap items-center gap-3 sm:hidden">
                              <StatusBadge status={project.status} />
                              <span className="font-mono text-xs text-[#8C8C93]">
                                {project.category}
                              </span>
                            </div>

                            <p className="max-w-xl text-base leading-relaxed text-[#EAEAE6] sm:text-lg">
                              {project.description}
                            </p>

                            <ul className="mt-6 flex flex-wrap gap-2">
                              {project.technologies.map((tech) => (
                                <li
                                  key={tech}
                                  className="border border-white/12 bg-[#1D1D22] px-3 py-1 font-mono text-xs text-[#EAEAE6]"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="inline-flex items-center gap-2 border border-white/15 bg-[#0C0C0E] px-4 py-2.5 font-mono text-xs tracking-wider text-[#EAEAE6] uppercase transition-colors hover:border-[#FF4D2E] hover:text-[#FF4D2E]"
                            >
                              <Github className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>GitHub</span>
                            </a>

                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} ${project.status === 'Personal Project' ? 'live demo' : 'concept preview'}`}
                              className="inline-flex items-center gap-2 border border-white/15 bg-transparent px-4 py-2.5 font-mono text-xs tracking-wider text-[#8C8C93] uppercase transition-colors hover:border-white/35 hover:text-[#EAEAE6]"
                            >
                              <span>
                                {project.status === 'Personal Project'
                                  ? 'Live Demo'
                                  : 'Concept Preview'}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>

                        <div className="lg:col-span-5">
                          <ProjectVisual type={project.visualType} label={project.visualLabel} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
