import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolio';
import { speakJoke } from '../../lib/humor';
import { Download, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

const CV: React.FC = () => {
  const [zoom, setZoom] = useState(100);

  const handleDownload = () => {
    speakJoke('downloadCv', { force: true });
    window.open(portfolioData.cvPdf, '_blank');
  };

  return (
    <div className="flex h-full flex-col bg-black/30 font-sans text-white">
      <div className="flex items-center justify-between border-b border-white/10 p-2 font-pixel text-[10px]">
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
          className="flex items-center gap-1 rounded bg-coral px-3 py-1 font-pixel text-[9px] text-white hover:bg-coral/80"
        >
          <Download size={12} /> SIMPAN PDF
        </button>
      </div>

      <div className="flex flex-1 justify-center overflow-auto p-4">
        <div
          className="h-fit max-w-none rounded bg-[#faf9f7] p-6 font-mono text-xs text-[#1c1c1e] shadow-2xl"
          style={{ width: Math.round(640 * (zoom / 100)) }}
        >
          <div className="mb-4 border-b-2 border-[#1c1c1e] pb-3">
            <h1 className="text-xl font-bold uppercase tracking-tight">{portfolioData.name}</h1>
            <p className="mt-1 text-[11px] text-[#55555c]">{portfolioData.role.id}</p>
            <p className="mt-1 text-[10px] text-[#6b6b73]">
              {portfolioData.contact.email} · {portfolioData.contact.whatsapp} · South Tangerang, ID
            </p>
          </div>

          <div className="space-y-4">
            <section>
              <h2 className="mb-2 border-b border-[#d9d9de] pb-1 text-[11px] font-bold uppercase tracking-wider text-[#c05348]">
                PENDIDIKAN & PENGALAMAN
              </h2>
              <div className="space-y-3">
                {portfolioData.timeline.map((item, i) => (
                  <div key={i} className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-bold">{item.title.id}</div>
                      <div className="text-[11px] text-[#55555c]">{item.org.id}</div>
                      {item.desc && <div className="mt-0.5 text-[10px] text-[#6b6b73]">{item.desc.id}</div>}
                    </div>
                    <span className="whitespace-nowrap text-[10px] font-bold text-[#8a8a92]">{item.date.id}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-2 border-b border-[#d9d9de] pb-1 text-[11px] font-bold uppercase tracking-wider text-[#c05348]">
                KETERAMPILAN & TEKNOLOGI
              </h2>
              <div className="flex flex-wrap gap-1 text-[10px]">
                {portfolioData.skills.tech.map((s) => (
                  <span key={s} className="rounded bg-[#ececef] px-2 py-0.5 font-semibold">
                    {s}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CV;
