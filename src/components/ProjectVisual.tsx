import { motion } from 'framer-motion';
import type { ProjectVisualType } from '../config/projects';
import { EASE_EDITORIAL, springTactile } from '../lib/motion';

interface ProjectVisualProps {
  type: ProjectVisualType;
  label: string;
}

export function ProjectVisual({ type, label }: ProjectVisualProps) {
  return (
    <div className="relative flex h-60 w-full flex-col justify-between overflow-hidden border border-white/10 bg-[#0C0C0E] p-5 sm:h-68">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#8C8C93] uppercase">
        <span>{label}</span>
        <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#FF4D2E]" />
      </div>

      <div className="my-auto flex items-center justify-center py-3" aria-hidden="true">
        {type === 'block-rush' && <BlockRushComposition />}
        {type === 'nexus' && <NexusComposition />}
        {type === 'flowforge' && <FlowForgeComposition />}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-widest text-[#8C8C93]">
        <span>XPZ.BLUEPRINT</span>
        <span>01:01</span>
      </div>
    </div>
  );
}

function BlockRushComposition() {
  const tiles = [
    { id: 'A1', active: false, accent: false },
    { id: 'A2', active: true, accent: false },
    { id: 'A3', active: false, accent: false },
    { id: 'A4', active: true, accent: true },
    { id: 'B1', active: true, accent: false },
    { id: 'B2', active: false, accent: false },
    { id: 'B3', active: true, accent: false },
    { id: 'B4', active: false, accent: false },
    { id: 'C1', active: false, accent: false },
    { id: 'C2', active: true, accent: false },
    { id: 'C3', active: false, accent: false },
    { id: 'C4', active: true, accent: false },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.025 } },
      }}
      className="grid w-full max-w-[260px] grid-cols-4 gap-1.5"
    >
      {tiles.map((tile) => (
        <motion.div
          key={tile.id}
          variants={{
            hidden: { opacity: 0, scale: 0.9 },
            visible: { opacity: 1, scale: 1, transition: springTactile },
          }}
          className={`flex h-10 items-end justify-between border p-1.5 font-mono text-[9px] ${
            tile.accent
              ? 'border-[#FF4D2E] bg-[#FF4D2E]/20 text-[#FF4D2E]'
              : tile.active
                ? 'border-white/20 bg-[#1D1D22] text-[#EAEAE6]'
                : 'border-white/10 bg-[#141417] text-[#8C8C93]/60'
          }`}
        >
          <span>{tile.id}</span>
          {tile.accent && <span className="h-1.5 w-1.5 bg-[#FF4D2E]" />}
        </motion.div>
      ))}
    </motion.div>
  );
}

function NexusComposition() {
  const bars = [
    { label: '01', scale: 0.42, accent: false },
    { label: '02', scale: 0.68, accent: false },
    { label: '03', scale: 0.54, accent: false },
    { label: '04', scale: 0.9, accent: true },
    { label: '05', scale: 0.62, accent: false },
    { label: '06', scale: 0.78, accent: false },
  ];

  return (
    <div className="w-full max-w-[280px] border border-white/10 bg-[#141417] p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[9px] text-[#8C8C93]">
        <span>TELEMETRY // INSIGHTS</span>
        <span className="text-[#FF4D2E]">+24.8%</span>
      </div>
      <div className="flex h-20 items-end gap-2 border-b border-white/10 pb-2">
        {bars.map((bar, idx) => (
          <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: bar.scale }}
              transition={{
                duration: 0.55,
                delay: idx * 0.04,
                ease: EASE_EDITORIAL,
              }}
              className={`h-full w-full origin-bottom border ${
                bar.accent
                  ? 'border-[#FF4D2E] bg-[#FF4D2E]/30'
                  : 'border-white/15 bg-[#1D1D22]'
              }`}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[9px] text-[#8C8C93]/70">
        {bars.map((bar) => (
          <span key={bar.label}>{bar.label}</span>
        ))}
      </div>
    </div>
  );
}

function FlowForgeComposition() {
  const nodes = [
    { code: '01', label: 'TRIGGER', highlight: false },
    { code: '02', label: 'EXECUTE', highlight: true },
    { code: '03', label: 'OUTPUT', highlight: false },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      className="flex w-full max-w-[290px] flex-col items-center gap-3"
    >
      <div className="flex w-full items-center justify-between gap-2">
        {nodes.map((node, index) => (
          <motion.div
            key={node.code}
            variants={{
              hidden: { opacity: 0, x: -8 },
              visible: { opacity: 1, x: 0, transition: springTactile },
            }}
            className="flex flex-1 items-center gap-2"
          >
            <div
              className={`flex w-full flex-col border p-2.5 ${
                node.highlight
                  ? 'border-[#FF4D2E] bg-[#FF4D2E]/15'
                  : 'border-white/15 bg-[#141417]'
              }`}
            >
              <span
                className={`font-mono text-[9px] ${
                  node.highlight ? 'text-[#FF4D2E]' : 'text-[#8C8C93]'
                }`}
              >
                {node.code}
              </span>
              <span className="mt-1 font-mono text-[10px] font-medium text-[#EAEAE6]">
                {node.label}
              </span>
            </div>
            {index < nodes.length - 1 && (
              <div className="h-px w-3 shrink-0 bg-white/25" />
            )}
          </motion.div>
        ))}
      </div>
      <div className="flex w-full items-center justify-between border border-dashed border-white/15 px-3 py-1.5 font-mono text-[9px] text-[#8C8C93]">
        <span>WORKFLOW.STATE</span>
        <span className="text-[#FF4D2E]">ACTIVE</span>
      </div>
    </motion.div>
  );
}
