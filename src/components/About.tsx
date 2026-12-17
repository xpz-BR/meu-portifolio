import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { siteConfig } from '../config/site';
import {
  editorialMaskVariants,
  fadeUpVariants,
  staggerContainerVariants,
  viewportConfig,
} from '../lib/motion';

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={sectionRef} id="about" className="border-b border-white/10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left editorial B&W architectural photography */}
          <motion.div variants={fadeUpVariants} className="lg:col-span-5">
            <figure className="overflow-hidden border border-white/10 bg-[#141417]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <motion.img
                  src="/images/about-architecture.jpg"
                  alt="High-contrast black and white architectural concrete and glass geometry"
                  loading="lazy"
                  style={{ y: photoY }}
                  className="h-[112%] w-full object-cover will-change-transform"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-white/10 bg-[#0C0C0E] px-4 py-2.5 font-mono text-[10px] tracking-[0.16em] text-[#8C8C93] uppercase">
                <span>ARCHIVE // 02</span>
                <span className="text-[#FF4D2E]">XPZ COMPANY</span>
              </figcaption>
            </figure>
          </motion.div>

          {/* Right magazine copy + structured facts */}
          <div className="lg:col-span-7">
            <motion.div variants={editorialMaskVariants}>
              <span className="font-mono text-xs tracking-[0.18em] text-[#FF4D2E] uppercase">
                03 / ABOUT
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#EAEAE6] uppercase sm:text-5xl">
                Built from{' '}
                <span className="font-editorial-serif font-normal text-[#FF4D2E] italic">
                  first principles.
                </span>
              </h2>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="mt-8 space-y-6">
              {siteConfig.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-editorial-serif text-2xl leading-snug text-[#EAEAE6] sm:text-3xl'
                      : 'text-base leading-relaxed text-[#8C8C93] sm:text-lg'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <motion.dl
              variants={fadeUpVariants}
              className="mt-10 divide-y divide-white/10 border-t border-b border-white/10"
            >
              {siteConfig.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <dt className="font-mono text-[11px] tracking-[0.16em] text-[#8C8C93]">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#EAEAE6]">{fact.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
