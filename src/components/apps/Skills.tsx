import React from 'react';
import { portfolioData } from '../../data/portfolio';

const FIELD_LABEL: Record<string, string> = {
  web: 'Web',
  ml: 'ML',
  embedded: 'Embedded',
  sec: 'Security',
};

const Skills: React.FC = () => {
  const levels = portfolioData.skillLevels;
  const avg = levels.length ? Math.round(levels.reduce((a, b) => a + b.level, 0) / levels.length) : 0;

  return (
    <div className="flex h-full flex-col space-y-4 overflow-y-auto p-4 font-sans text-white/90">
      <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
        <span className="font-display text-xs text-accent">TECHNICAL SKILLS</span>
        <span className="font-display text-[10px] text-white/40">AVERAGE {avg}%</span>
      </div>

      <div className="space-y-3">
        {levels.map((sk) => (
          <div key={sk.name} className="space-y-1.5">
            <div className="flex justify-between font-display text-[10px]">
              <span>
                {sk.name}
                <span className="ml-2 text-white/30">{FIELD_LABEL[sk.field]}</span>
              </span>
              <span className="text-accent">{sk.level}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded bg-white/10">
              <div className="h-full rounded bg-accent" style={{ width: `${sk.level}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 pt-4">
        <div className="mb-2 font-display text-[10px] text-accent">TECHNOLOGIES</div>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {portfolioData.skills.tech.map((t) => (
            <span key={t} className="rounded border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/70">
              {t}
            </span>
          ))}
        </div>
        <div className="mb-2 font-display text-[10px] text-accent">INTERESTS</div>
        <div className="flex flex-wrap gap-2">
          {portfolioData.skills.interest.map((item) => (
            <span
              key={item.id}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-display text-[10px] text-white/70"
            >
              {item.id}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
