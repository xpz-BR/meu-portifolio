import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { useScrolled } from '../hooks/useScrolled';
import { EASE_EDITORIAL, springTactile } from '../lib/motion';

export function Navigation() {
  const scrolled = useScrolled(24);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#FF4D2E] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-[#0C0C0E]"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-white/10 bg-[#0C0C0E]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* Scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[#FF4D2E]"
          style={{ scaleX }}
        />

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
          <a
            href="#home"
            className="flex items-baseline gap-2 font-mono text-sm font-medium tracking-[0.2em] text-[#EAEAE6] transition-colors hover:text-[#FF4D2E]"
          >
            <span>{siteConfig.brand}</span>
            <span className="text-[10px] tracking-[0.14em] text-[#8C8C93]">COMPANY</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {siteConfig.navigation.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className="relative px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] text-[#8C8C93] uppercase transition-colors hover:text-[#EAEAE6]"
              >
                {hoveredHref === item.href && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={springTactile}
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-0.5 h-[2px] bg-[#FF4D2E]"
                  />
                )}
                <span className="mr-1.5 text-[10px] text-[#FF4D2E]/80">0{idx + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 border border-white/15 bg-[#141417] px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#EAEAE6] uppercase transition-colors hover:border-[#FF4D2E] hover:text-[#FF4D2E] sm:inline-flex"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center border border-white/12 bg-[#141417] text-[#EAEAE6] transition-colors hover:border-[#FF4D2E] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              className="border-t border-white/10 bg-[#0C0C0E]/98 px-6 py-6 backdrop-blur-md md:hidden"
            >
              <ul className="flex flex-col gap-4">
                {siteConfig.navigation.map((item, idx) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={handleLinkClick}
                      className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-sm tracking-wider text-[#EAEAE6] uppercase transition-colors hover:text-[#FF4D2E]"
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-[#FF4D2E]">0{idx + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
