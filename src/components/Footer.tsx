import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../config/site';

export function Footer() {
  return (
    <footer className="bg-[#0C0C0E] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs tracking-wider text-[#8C8C93] uppercase">
          <span className="text-[#EAEAE6]">{siteConfig.companyName}</span>
          <span aria-hidden="true">/</span>
          <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#8C8C93] uppercase transition-colors hover:text-[#FF4D2E]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
