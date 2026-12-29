import React from 'react';
import { m } from 'framer-motion';
import Wallpaper from './Wallpaper';
import { useSettingsStore } from '../../store/settingsStore';
import { useClock } from '../../lib/useClock';

const LoginScreen: React.FC<{ setEntered: (v: boolean) => void }> = ({ setEntered }) => {
  const wallpaper = useSettingsStore((s) => s.wallpaper);
  const time = useClock(1000);

  const formatTime = (d: Date) =>
    d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false });

  const formatDate = (d: Date) =>
    d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative flex h-full w-full flex-col items-center justify-center bg-black"
    >
      <Wallpaper id={wallpaper} />
      <div className="absolute inset-0 bg-[#000]/50" />

      <div className="relative z-10 flex flex-col items-center text-[#f5f5f7]">
        <div className="mb-2 text-7xl font-bold tracking-tighter sm:text-8xl">{formatTime(time)}</div>
        <div className="mb-14 font-pixel text-sm uppercase tracking-[0.2em] opacity-70 sm:mb-16 sm:text-lg">
          {formatDate(time)}
        </div>

        <button
          onClick={() => setEntered(true)}
          className="group flex flex-col items-center"
          aria-label="Masuk ke portofolio"
        >
          <span className="mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-[#fff]/20 bg-coral/15 transition-colors group-hover:border-coral">
            <svg viewBox="0 0 16 16" className="h-full w-full" style={{ imageRendering: 'pixelated' }} aria-hidden>
              <rect x="4" y="4" width="8" height="8" fill="#FD796C" />
              <rect x="6" y="6" width="1" height="1" fill="#2E2F31" />
              <rect x="9" y="6" width="1" height="1" fill="#2E2F31" />
              <rect x="6" y="9" width="4" height="1" fill="#2E2F31" />
            </svg>
          </span>
          <span className="font-pixel text-sm tracking-wide">Ibnu Farrel</span>
          <span className="mt-6 rounded-full border border-[#fff]/20 bg-[#fff]/10 px-6 py-2 font-pixel text-[10px] transition-colors group-hover:border-coral/60 group-hover:bg-coral/30">
            KLIK UNTUK MASUK
          </span>
        </button>
      </div>

      <div className="absolute bottom-4 font-pixel text-[10px] text-[#f5f5f7] opacity-40">
        PORTFOLIO OS v1.0
      </div>
    </m.div>
  );
};

export default LoginScreen;
