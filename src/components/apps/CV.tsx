import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolio';
import { cvData, CvEntry } from '../../data/cv';
import { speakJoke } from '../../lib/humor';
import { Download, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="mb-1.5 mt-3 text-[11px] font-bold uppercase tracking-wide text-[#1c1c1e]">{children}</h2>
);

const Entry: React.FC<{ entry: CvEntry }> = ({ entry }) => (
  <div className="mb-2 last:mb-0">
    <div className="flex items-baseline justify-between gap-3">
      <span className="font-bold">{entry.org}</span>
      <span className="whitespace-nowrap text-[10px] text-[#44444a]">{entry.date}</span>
    </div>
    {entry.role && <div className="text-[11px] italic text-[#33333a]">{entry.role}</div>}
    <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[11px] leading-[1.45] text-[#2b2b31]">
      {entry.bullets.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
  </div>
);

const CV: React.FC = () => {
  const [zoom, setZoom] = useState(100);

  const handleDownload = () => {
    speakJoke('downloadCv', { force: true });
    window.open(portfolioData.cvPdf, '_blank');
  };

  return (
    <div className="flex h-full flex-col bg-black/30 font-sans text-white">
      <div className="flex items-center justify-between border-b border-white/10 p-2 font-display text-[10px]">
        <div className="flex items-center gap-1">
          <button onClick={() => setZoom((z) => Math.min(150, z + 10))} className="rounded p-1 hover:bg-white/10" title="Zoom In" aria-label="Zoom in">
            <ZoomIn size={14} />
          </button>
          <button onClick={() => setZoom((z) => Math.max(70, z - 10))} className="rounded p-1 hover:bg-white/10" title="Zoom Out" aria-label="Zoom out">
            <ZoomOut size={14} />
          </button>
          <button onClick={() => setZoom(100)} className="rounded p-1 hover:bg-white/10" title="Reset Zoom" aria-label="Reset zoom">
            <RotateCcw size={14} />
          </button>
          <span className="ml-1 text-white/40">{zoom}%</span>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-1 rounded bg-accent px-3 py-1 font-display text-[9px] text-black hover:bg-accent/80"
        >
          <Download size={12} /> SAVE PDF
        </button>
      </div>

      <div className="flex flex-1 justify-start overflow-auto p-4 sm:justify-center">
        <div
          className="h-fit max-w-none rounded bg-white p-8 text-xs text-[#1c1c1e] shadow-2xl"
          style={{ width: Math.round(720 * (zoom / 100)), fontFamily: 'Arial, Helvetica, sans-serif' }}
        >
          <header className="mb-3 text-center">
            <h1 className="text-[17px] font-bold uppercase tracking-[0.02em]">{cvData.name}</h1>
            <p className="mt-0.5 text-[11px] text-[#2b2b31]">{cvData.contact.join(' • ')}</p>
            <p className="text-[11px] text-[#2b2b31]">{cvData.links.join(' • ')}</p>
          </header>

          <SectionTitle>Summary</SectionTitle>
          <p className="text-[11px] leading-[1.45] text-[#2b2b31]">{cvData.summary}</p>

          <SectionTitle>Education</SectionTitle>
          {cvData.education.map((e) => (
            <Entry key={e.org} entry={e} />
          ))}

          <SectionTitle>Work Experience</SectionTitle>
          {cvData.work.map((e) => (
            <Entry key={e.org} entry={e} />
          ))}

          <SectionTitle>Organisational Experience</SectionTitle>
          {cvData.organisation.map((e) => (
            <Entry key={e.org} entry={e} />
          ))}

          <SectionTitle>Awards</SectionTitle>
          <div className="space-y-0.5">
            {cvData.awards.map((a) => (
              <div key={a.title} className="flex items-baseline justify-between gap-3 text-[11px] text-[#2b2b31]">
                <span>{a.title}</span>
                <span className="whitespace-nowrap text-[10px] text-[#44444a]">{a.date}</span>
              </div>
            ))}
          </div>

          <SectionTitle>Webinars Attended</SectionTitle>
          <div className="space-y-0.5">
            {cvData.webinars.map((w) => (
              <div key={w.title} className="flex items-baseline justify-between gap-3 text-[11px] text-[#2b2b31]">
                <span>{w.title}</span>
                <span className="whitespace-nowrap text-[10px] text-[#44444a]">{w.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CV;
