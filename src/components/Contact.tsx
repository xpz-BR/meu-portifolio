import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '../config/site';
import { editorialMaskVariants, springTactile, viewportConfig } from '../lib/motion';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.contact.email}`;
    }
  };

  return (
    <section id="contact" className="border-b border-white/10 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          variants={editorialMaskVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="border border-white/10 bg-[#141417] p-8 sm:p-12 lg:p-16"
        >
          <span className="font-mono text-xs tracking-[0.18em] text-[#FF4D2E] uppercase">
            04 / CONTACT
          </span>

          <h2 className="mt-4 max-w-3xl text-4xl leading-[0.98] font-bold tracking-[-0.03em] text-[#EAEAE6] uppercase sm:text-6xl">
            Have something{' '}
            <span className="font-editorial-serif font-normal text-[#FF4D2E] italic">
              worth building?
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#8C8C93] sm:text-lg">
            {siteConfig.contactSection.subtext}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <motion.a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.contact.email)}&su=${encodeURIComponent('Project Inquiry')}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={springTactile}
              className="inline-flex items-center gap-2.5 bg-[#FF4D2E] px-6 py-3.5 font-mono text-xs font-medium tracking-wider text-[#0C0C0E] uppercase transition-colors hover:bg-[#ff664b]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send an email</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-2.5 border border-white/15 bg-[#0C0C0E] px-5 py-3.5 font-mono text-xs tracking-wider text-[#EAEAE6] transition-colors hover:border-white/35"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#FF4D2E]" aria-hidden="true" />
                  <span className="text-[#FF4D2E]">Copied: {siteConfig.contact.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#8C8C93]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={siteConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#8C8C93] uppercase transition-colors hover:text-[#EAEAE6]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#8C8C93] uppercase transition-colors hover:text-[#EAEAE6]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Mail app</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {siteConfig.contact.showLinkedIn && (
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#8C8C93] uppercase transition-colors hover:text-[#EAEAE6]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <span className="font-mono text-xs tracking-wider text-[#8C8C93]">
              {siteConfig.location}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
