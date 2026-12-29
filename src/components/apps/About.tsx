import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolio';

const TABS = [
  { id: 'bio', label: '[ BIO ]' },
  { id: 'facts', label: '[ FUN FACTS ]' },
  { id: 'stats', label: '[ STATS ]' },
] as const;

const About: React.FC = () => {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('bio');

  return (
    <div className="flex h-full flex-col font-sans text-white/90 sm:flex-row">
      <nav
        className="flex gap-1 border-b border-white/10 bg-black/15 p-2 font-mono text-[11px] sm:w-44 sm:flex-col sm:border-b-0 sm:border-r"
        aria-label="Tab About Me"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className={`rounded px-3 py-2 text-left transition-colors ${
              tab === t.id ? 'bg-accent font-bold text-black' : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
        {tab === 'bio' && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="relative shrink-0">
                <div className="relative h-20 w-20 overflow-hidden rounded-md border-2 border-accent/70 bg-black/20">
                  <img
                    src="/assets/profile.jpg"
                    alt={portfolioData.name}
                    className="h-full w-full object-cover"
                    style={{ filter: 'contrast(1.06) saturate(0.95)' }}
                  />
                  <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15" aria-hidden />
                </div>
                <span className="absolute -left-1 -top-1 h-2 w-2 bg-accent" aria-hidden />
                <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-accent" aria-hidden />
              </div>
              <div className="min-w-0">
                <h2 className="font-mono text-base font-bold leading-tight tracking-tight text-white">
                  {portfolioData.name}
                </h2>
                <p className="mt-1 font-mono text-[11px] font-medium leading-snug text-white">{portfolioData.role.id}</p>
              </div>
            </div>

            <div className="space-y-3 font-sans text-[13px] leading-relaxed text-white/90">
              <p dangerouslySetInnerHTML={{ __html: portfolioData.bio.id1 }} />
              <p dangerouslySetInnerHTML={{ __html: portfolioData.bio.id2 }} />
            </div>

            <div className="border-t border-white/10 pt-3">
              <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-accent">
                Interests
              </div>
              <div className="flex flex-wrap gap-1.5">
                {portfolioData.skills.interest.map((i, idx) => (
                  <span
                    key={idx}
                    className="rounded border border-white/25 bg-white/10 px-2 py-1 font-mono text-[10px] font-medium text-white"
                  >
                    {i.id}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'facts' && (
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wide text-accent">
              Notes &amp; Fun Facts
            </h3>
            <ul className="space-y-2">
              {portfolioData.funFacts.map((fact, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded border border-white/10 bg-white/5 p-3 text-[13px] leading-relaxed text-white/90"
                >
                  <span className="font-mono text-[11px] font-bold text-accent">#{String(i + 1).padStart(2, '0')}</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === 'stats' && (
          <div className="grid grid-cols-2 gap-3">
            {portfolioData.stats.map((st, i) => (
              <div key={i} className="rounded border border-white/10 bg-white/5 p-3">
                <div className="font-mono text-2xl font-bold text-white">{st.value}</div>
                <div className="font-mono text-[11px] font-semibold text-white">{st.label.id}</div>
                <div className="font-mono text-[10px] text-white/70">{st.sub.id}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default About;
