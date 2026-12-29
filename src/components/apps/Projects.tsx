import React, { useEffect, useMemo, useState } from 'react';
import { portfolioData, Project, ProjectCategory, ProjectStatus } from '../../data/portfolio';
import { ExternalLink, Github, Check } from 'lucide-react';

const FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live Apps' },
  { id: 'fullstack', label: 'Full-Stack & Security' },
  { id: 'systems', label: 'Systems & IoT' },
  { id: 'wip', label: 'Mini Tools / WIP' },
];

const statusClass = (s: ProjectStatus) =>
  s === 'LIVE'
    ? 'bg-accent text-black font-semibold'
    : s === 'PROTOTYPE'
      ? 'border border-white/25 bg-white/10 text-white'
      : 'border border-dashed border-white/25 text-white/70';

/* Informative SVG fallback shown until public/images/projects/<slug>.webp|png exists. */
const Fallback: React.FC<{ slug: string }> = ({ slug }) => {
  const box = 'h-full w-full';
  const label = 'fill-white/55 font-mono text-[6px]';
  switch (slug) {
    case 'seapedia':
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          <rect x="60" y="37" width="40" height="16" rx="3" className="fill-accent" />
          <text x="80" y="47" textAnchor="middle" className="fill-black font-mono text-[7px] font-bold">Seapedia</text>
          {[
            { x: 20, y: 16, t: 'Buyer' },
            { x: 140, y: 16, t: 'Seller' },
            { x: 20, y: 74, t: 'Driver' },
            { x: 140, y: 74, t: 'Admin' },
          ].map((n) => (
            <g key={n.t}>
              <line x1="80" y1="45" x2={n.x} y2={n.y} className="stroke-white/25" strokeDasharray="2 3" />
              <circle cx={n.x} cy={n.y} r="6" className="fill-accent-soft/70" />
              <text x={n.x} y={n.y + 13} textAnchor="middle" className={label}>{n.t}</text>
            </g>
          ))}
        </svg>
      );
    case 'aterkia':
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          <g transform="translate(80,45)">
            <circle r="14" className="fill-none stroke-accent/40" strokeDasharray="2 3" />
            <circle r="26" className="fill-none stroke-white/20" strokeDasharray="2 4" />
            <path d="M0 -12 L11 6 L-11 6 Z" className="fill-none stroke-white/60" />
            <path d="M0 -12 L0 6 M-11 6 L11 6 M0 6 L0 14" className="stroke-white/40" />
            <rect x="-4" y="-16" width="8" height="4" className="fill-accent" />
          </g>
          <text x="12" y="14" className={label}>3D · GLB</text>
          <text x="118" y="80" className={label}>Leaflet</text>
        </svg>
      );
    case 'sebungkus':
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          <rect x="48" y="18" width="64" height="54" rx="4" className="fill-none stroke-white/50" />
          <g className="fill-accent">
            <rect x="56" y="26" width="12" height="12" />
            <rect x="74" y="26" width="6" height="6" />
            <rect x="92" y="26" width="12" height="12" />
            <rect x="56" y="52" width="12" height="12" />
            <rect x="80" y="48" width="8" height="8" />
            <rect x="96" y="56" width="8" height="8" />
            <rect x="74" y="64" width="6" height="6" />
          </g>
          <text x="12" y="45" className={label}>QR</text>
          <text x="114" y="45" className={label}>HMAC</text>
        </svg>
      );
    case 'ngesport':
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          {[24, 58, 92, 126].map((x) => (
            <rect key={x} x={x - 10} y="26" width="20" height="8" rx="2" className="fill-white/25" />
          ))}
          <path d="M24 34 V52 H58 V34 M58 52 V70 H92 V52 M92 52 H126 V34" className="fill-none stroke-accent" />
          <rect x="48" y="66" width="88" height="10" rx="2" className="fill-none stroke-white/25" />
          <text x="52" y="73" className={label}>BRACKET · 57 TESTS</text>
        </svg>
      );
    case 'tasguard':
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          <rect x="16" y="34" width="26" height="32" rx="3" className="fill-none stroke-white/50" />
          <path d="M22 34 Q29 24 36 34" className="fill-none stroke-white/40" />
          <rect x="21" y="42" width="16" height="16" rx="2" className="fill-accent" />
          <rect x="64" y="40" width="34" height="22" rx="2" className="fill-none stroke-white/50" />
          <text x="81" y="54" textAnchor="middle" className={label}>AI</text>
          <rect x="118" y="42" width="18" height="30" rx="3" className="fill-none stroke-white/50" />
          <path d="M44 50 H62 M100 50 H116" className="stroke-accent" strokeDasharray="3 2" />
        </svg>
      );
    case 'amanin':
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          <rect x="36" y="14" width="88" height="62" className="fill-none stroke-white/55" />
          <rect x="44" y="22" width="72" height="7" className="fill-white/25" />
          <rect x="44" y="34" width="34" height="30" className="fill-white/10" />
          {[36, 42, 48, 54, 60].map((y) => (
            <rect key={y} x="84" y={y} width="32" height="1.5" className="fill-white/30" />
          ))}
          <text x="61" y="53" textAnchor="middle" className={label}>NOIR</text>
        </svg>
      );
    case 'fotoin':
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={25 + i * 28}
              y="26"
              width="24"
              height="34"
              rx="2"
              className={i === 2 ? 'fill-accent/70' : 'fill-white/10 stroke-white/35'}
            />
          ))}
          <text x="80" y="76" textAnchor="middle" className={label}>4 SHOT · WEBRTC</text>
        </svg>
      );
    case 'kicaw':
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          {['#demo', '#ibu', '#bidan'].map((t, i) => (
            <g key={t}>
              <rect x={18 + i * 44} y="16" width="38" height="12" rx="2" className={i === 0 ? 'fill-accent' : 'fill-white/10 stroke-white/25'} />
              <text x={37 + i * 44} y="24" textAnchor="middle" className={i === 0 ? 'fill-black font-mono text-[6px] font-bold' : label}>{t}</text>
            </g>
          ))}
          <path d="M18 74 L38 62 L58 66 L78 48 L98 54 L118 40 L142 46" className="fill-none stroke-white/60" />
          <path d="M18 78 H142" className="stroke-white/20" />
        </svg>
      );
    case 'convertly':
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          <rect x="24" y="24" width="42" height="42" rx="3" className="fill-white/10 stroke-white/25" />
          <text x="45" y="48" textAnchor="middle" className={label}>DOCX</text>
          <rect x="94" y="24" width="42" height="42" rx="3" className="fill-accent/25 stroke-accent/60" />
          <text x="115" y="48" textAnchor="middle" className="fill-accent font-mono text-[6px]">PDF</text>
          <path d="M70 40 C80 32, 86 32, 92 40 M92 52 C86 60, 80 60, 70 52" className="fill-none stroke-white/50" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 90" className={box} aria-hidden>
          <rect x="24" y="20" width="112" height="50" rx="3" className="fill-none stroke-white/35" />
          <rect x="24" y="20" width="112" height="12" className="fill-white/10" />
          <rect x="40" y="44" width="80" height="3" className="fill-white/20" />
          <rect x="40" y="52" width="54" height="3" className="fill-white/15" />
        </svg>
      );
  }
};

const Thumb: React.FC<{ p: Project }> = ({ p }) => {
  const [stage, setStage] = useState(0); // 0: .webp, 1: .png, 2: SVG fallback
  const host = (p.liveUrl || p.repoUrl).replace(/^https?:\/\//, '').replace(/\/$/, '');
  return (
    <div className="overflow-hidden rounded-md border border-white/15 bg-black/10">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/10 px-2 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="ml-1.5 flex-1 truncate font-mono text-[9px] text-white/50">{host}</span>
      </div>
      <div className="relative aspect-video w-full overflow-hidden bg-black/10">
        {stage < 2 ? (
          <img
            src={`/images/projects/${p.id}.${stage === 0 ? 'webp' : 'png'}`}
            alt={`Screenshot of ${p.title}`}
            loading="lazy"
            className="h-full w-full object-cover"
            onError={() => setStage((s) => s + 1)}
          />
        ) : (
          <Fallback slug={p.id} />
        )}
      </div>
    </div>
  );
};

const Media: React.FC<{ url?: string; slot?: boolean }> = ({ url, slot }) => {
  if (!url) {
    if (!slot) return null;
    return (
      <div
        className="flex h-32 items-center justify-center rounded border border-dashed border-white/20 text-center font-mono text-[10px] text-white/45"
        aria-label="Demo / media slot"
      >
        DEMO VIDEO / 3D — NOT ADDED YET
      </div>
    );
  }
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) {
    return <video src={url} className="h-40 w-full rounded border border-white/15 object-cover" autoPlay muted loop playsInline />;
  }
  if (/\.(png|jpe?g|webp|gif|avif)(\?|$)/i.test(url)) {
    return <img src={url} alt="Demo" className="h-40 w-full rounded border border-white/15 object-cover" />;
  }
  return <iframe src={url} title="Demo" className="h-56 w-full rounded border border-white/15" allowFullScreen />;
};

const ActiveBadge: React.FC<{ p: Project }> = ({ p }) => (
  <div className="flex shrink-0 items-center gap-1">
    <span className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wide ${statusClass(p.status)}`}>
      {p.status}
    </span>
    <span className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[9px] text-white/65">{p.kind}</span>
  </div>
);

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [active, setActive] = useState<Project | null>(null);

  const projects = useMemo(
    () => (filter === 'all' ? portfolioData.projects : portfolioData.projects.filter((p) => p.cats.includes(filter))),
    [filter],
  );

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopImmediatePropagation();
      setActive(null);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [active]);

  return (
    <div className="relative flex h-full flex-col font-sans text-white/90">
      <div className="border-b border-white/10 bg-black/15 px-3 pt-3">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="font-semibold uppercase tracking-wide text-accent">
            Projects ({projects.length}/{portfolioData.projects.length})
          </span>
          <span className="hidden text-white/55 sm:inline">Click a card for details</span>
        </div>
        <div className="mt-2 flex gap-1 overflow-x-auto pb-2" role="tablist" aria-label="Filter projects by category">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`whitespace-nowrap rounded-md px-2.5 py-1.5 font-mono text-[10px] transition-colors ${
                filter === f.id ? 'bg-accent font-semibold text-black' : 'bg-white/5 text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 content-start gap-3 overflow-y-auto p-3 sm:grid-cols-2 sm:p-4">
        {projects.map((p) => (
          <div
            key={p.id}
            role="button"
            tabIndex={0}
            onClick={() => setActive(p)}
            onClickCapture={(e) => {
              if ((e.target as HTMLElement).closest('a')) e.stopPropagation();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(p);
              }
            }}
            className="group flex cursor-pointer flex-col rounded-lg border border-white/10 bg-white/5 p-3 text-left transition-colors hover:border-accent/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="mb-2 flex items-start justify-between gap-2">
              <h3 className="font-display text-[13px] font-semibold leading-snug text-white">{p.title}</h3>
              <ActiveBadge p={p} />
            </div>

            <Thumb p={p} />

            <p className="mb-2.5 mt-2.5 line-clamp-2 text-[12px] leading-snug text-white/80">{p.desc}</p>

            <div className="mb-2.5 flex flex-wrap gap-1">
              {p.tech.map((t) => (
                <span key={t} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/80">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-2 font-mono text-[10px]">
              {p.liveUrl ? (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-accent hover:underline"
                >
                  <ExternalLink size={11} /> Live
                </a>
              ) : (
                <span className="text-white/40">Not live yet</span>
              )}
              <a
                href={p.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-white/70 hover:text-white"
              >
                <Github size={11} /> Repo
              </a>
            </div>
          </div>
        ))}
      </div>

      {active && (
        <div
          className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          data-modal
          role="dialog"
          aria-label={`${active.title} detail`}
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-full w-full max-w-lg space-y-3 overflow-y-auto rounded-xl border border-accent/40 bg-black p-4 font-sans text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActive(null)}
              className="absolute right-3 top-2 font-mono text-sm text-accent hover:text-white"
              aria-label="Close details"
            >
              [X]
            </button>

            <div className="pr-6">
              <h3 className="font-display text-base font-bold text-white">{active.title}</h3>
              <div className="mt-1.5 flex items-center gap-1.5">
                <ActiveBadge p={active} />
              </div>
            </div>

            <Thumb p={active} />
            {(active.mediaUrl || active.mediaSlot) && <Media url={active.mediaUrl} slot={active.mediaSlot} />}

            <p className="text-[13px] leading-relaxed text-white/85">{active.desc}</p>

            {active.features.length > 0 && (
              <ul className="space-y-1.5">
                {active.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-[12px] leading-snug text-white/85">
                    <Check size={12} className="mt-0.5 shrink-0 text-accent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            )}

            {active.note && (
              <p className="rounded border border-white/15 bg-white/5 p-2 text-[11px] leading-snug text-white/75">
                {active.note}
              </p>
            )}

            <div className="flex flex-wrap gap-1">
              {active.tech.map((t) => (
                <span key={t} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/85">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
              {!active.mediaSlot &&
                (active.liveUrl ? (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 rounded bg-accent px-3 py-1.5 font-mono text-[10px] font-semibold text-black hover:opacity-90"
                  >
                    <ExternalLink size={12} /> LIVE DEMO
                  </a>
                ) : (
                  <span
                    className="flex cursor-not-allowed items-center gap-1.5 rounded border border-dashed border-white/20 px-3 py-1.5 font-mono text-[10px] text-white/40"
                    title="Add liveUrl in src/data/portfolio.ts"
                  >
                    <ExternalLink size={12} /> WEBSITE
                  </span>
                ))}
              <a
                href={active.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 font-mono text-[10px] text-white hover:bg-white/20"
              >
                <Github size={12} /> GITHUB
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
