import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { siteConfig } from '../config/site';
import {
  editorialMaskVariants,
  fadeUpVariants,
  springTactile,
  staggerContainerVariants,
} from '../lib/motion';

export function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative border-b border-white/10 pt-28 sm:pt-36"
    >
      <div className="mx-auto max-w-6xl px-6 pb-16 sm:px-8 sm:pb-24">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Top metadata bar */}
          <motion.div
            variants={fadeUpVariants}
            className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 font-mono text-[11px] tracking-[0.16em] text-[#8C8C93] uppercase"
          >
            <span>{siteConfig.role}</span>
            <span className="inline-flex items-center gap-2 text-[#EAEAE6]">
              <span className="h-2 w-2 rounded-full bg-[#FF4D2E]" aria-hidden="true" />
              {siteConfig.availability.status}
            </span>
          </motion.div>

          {/* Monumental typographic poster headline */}
          <div className="overflow-hidden">
            <motion.h1
              variants={editorialMaskVariants}
              className="text-[3.4rem] leading-[0.94] font-extrabold tracking-[-0.04em] text-[#EAEAE6] uppercase sm:text-[5.5rem] lg:text-[7.25rem]"
            >
              <span className="block">{siteConfig.hero.headlineTop}</span>
              <span className="block">{siteConfig.hero.headlineMiddle}</span>
              <span className="font-editorial-serif block font-normal tracking-[-0.02em] text-[#FF4D2E] italic">
                {siteConfig.hero.headlineAccent}
              </span>
            </motion.h1>
          </div>

          {/* Asymmetric bottom split: Copy + CTAs on left, Editorial Photo on right */}
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div variants={fadeUpVariants} className="lg:col-span-6">
              <p className="max-w-lg text-base leading-relaxed text-[#8C8C93] sm:text-lg">
                {siteConfig.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.a
                  href="#contact"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springTactile}
                  className="inline-flex items-center gap-2.5 bg-[#FF4D2E] px-6 py-3.5 font-mono text-xs font-medium tracking-wider text-[#0C0C0E] uppercase transition-colors hover:bg-[#ff664b]"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>

                <motion.a
                  href="#work"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springTactile}
                  className="inline-flex items-center gap-2.5 border border-white/15 bg-[#141417] px-6 py-3.5 font-mono text-xs font-medium tracking-wider text-[#EAEAE6] uppercase transition-colors hover:border-white/35"
                >
                  <span>Selected work</span>
                  <ArrowDownRight className="h-4 w-4 text-[#FF4D2E]" aria-hidden="true" />
                </motion.a>
              </div>

              <div className="mt-8 flex items-center gap-2 font-mono text-xs tracking-wider text-[#8C8C93]">
                <MapPin className="h-3.5 w-3.5 text-[#FF4D2E]" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </div>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="lg:col-span-6">
              <figure className="relative overflow-hidden border border-white/10 bg-[#141417]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <motion.img
                    src="/images/hero-industrial.jpg"
                    alt="Minimalist dark anodized hardware geometry representing XPZ software craftsmanship"
                    style={{ y: imageY, scale: imageScale }}
                    className="h-full w-full object-cover will-change-transform"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-white/10 bg-[#0C0C0E]/90 px-4 py-2.5 font-mono text-[10px] tracking-[0.16em] text-[#8C8C93] uppercase">
                  <span>XPZ.01 // ENGINEERING &amp; SYSTEMS</span>
                  <span className="text-[#FF4D2E]">BRAZIL — WORLDWIDE</span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Kinetic Marquee Band */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-white/10 bg-[#141417] py-3.5"
      >
        <div className="animate-marquee font-mono text-xs tracking-[0.22em] text-[#8C8C93] uppercase">
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex shrink-0 items-center">
              {siteConfig.hero.marqueeItems.map((item) => (
                <span key={`${loopIdx}-${item}`} className="flex items-center">
                  <span className="px-6 text-[#EAEAE6]">{item}</span>
                  <span className="text-[#FF4D2E]">//</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
