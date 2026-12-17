import { motion } from 'framer-motion';
import { siteConfig } from '../config/site';
import {
  editorialMaskVariants,
  fadeUpVariants,
  staggerContainerVariants,
  viewportConfig,
} from '../lib/motion';

export function Skills() {
  return (
    <section id="skills" className="border-b border-white/10 py-24 sm:py-32">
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
              02 / TECHNICAL STACK
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#EAEAE6] uppercase sm:text-5xl">
              Specifications
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8C8C93]">
            Core languages, frameworks, databases, and tools used across XPZ engineering work.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="divide-y divide-white/10 border-t border-b border-white/10"
        >
          {siteConfig.skills.map((group) => (
            <motion.div
              key={group.category}
              variants={fadeUpVariants}
              className="group grid grid-cols-1 items-start gap-6 border-l-2 border-transparent py-7 transition-colors hover:border-[#FF4D2E] hover:bg-[#141417]/70 sm:px-6 lg:grid-cols-12 lg:items-center"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono text-xs text-[#FF4D2E]">{group.index}</span>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#EAEAE6] uppercase sm:text-2xl">
                  {group.category}
                </h3>
              </div>

              <p className="text-sm text-[#8C8C93] lg:col-span-4">{group.summary}</p>

              <ul className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-white/12 bg-[#141417] px-3 py-1.5 font-mono text-xs text-[#EAEAE6] transition-colors group-hover:border-white/25"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
