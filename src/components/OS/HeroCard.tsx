import React from 'react';
import { useLocation } from 'wouter';
import { portfolioData } from '../../data/portfolio';
import { X, ArrowUpRight, FileDown } from 'lucide-react';

const HeroCard: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [, navigate] = useLocation();

  return (
    <section
      className="window-shell pointer-events-auto absolute left-3 right-3 top-14 z-10 p-4 sm:left-28 sm:right-auto sm:top-16 sm:w-[400px] sm:p-5"
      aria-label="Introduction"
    >
      <button
        onClick={onClose}
        className="absolute right-3 top-3 rounded p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
        aria-label="Close intro card"
      >
        <X size={14} />
      </button>

      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Portfolio</div>
      <h1 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">
        {portfolioData.name}
      </h1>
      <p className="mt-1.5 font-display text-[13px] font-medium text-white/80">{portfolioData.headline}</p>
      <p className="mt-3 text-[13px] leading-relaxed text-white/75">
        Informatics student at Universitas Diponegoro focused on software engineering, application security,
        machine learning, and robotics systems. Has shipped multi-role web apps and develops autonomous boat systems
        with the Aterkia ASV research team.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-black transition-opacity hover:opacity-90"
        >
          View Projects <ArrowUpRight size={13} />
        </button>
        <button
          onClick={() => navigate('/about')}
          className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
        >
          About Me
        </button>
        <a
          href={portfolioData.cvPdf}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
        >
          Download CV <FileDown size={13} />
        </a>
      </div>
    </section>
  );
};

export default HeroCard;
