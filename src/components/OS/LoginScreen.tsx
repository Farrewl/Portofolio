import React from 'react';
import { m } from 'framer-motion';
import Wallpaper from './Wallpaper';
import { useSettingsStore } from '../../store/settingsStore';
import { useClock } from '../../lib/useClock';

const LoginScreen: React.FC<{ setEntered: (v: boolean) => void }> = ({ setEntered }) => {
  const wallpaper = useSettingsStore((s) => s.wallpaper);
  const time = useClock(1000);

  const formatTime = (d: Date) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

  const formatDate = (d: Date) =>
    d.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });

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
        <div className="mb-14 font-display text-sm uppercase tracking-[0.2em] opacity-70 sm:mb-16 sm:text-lg">
          {formatDate(time)}
        </div>

        <button
          onClick={() => setEntered(true)}
          className="group flex flex-col items-center"
          aria-label="Enter portfolio"
        >
          <span className="mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-[#fff]/20 bg-accent/15 transition-colors group-hover:border-accent">
            <span className="font-display text-2xl font-semibold tracking-tight text-accent">IF</span>
          </span>
          <span className="font-display text-sm tracking-wide">Ibnu Farrel</span>
          <span className="mt-6 rounded-full border border-[#fff]/20 bg-[#fff]/10 px-6 py-2 font-display text-[10px] transition-colors group-hover:border-accent/60 group-hover:bg-accent/30">
            CLICK TO ENTER
          </span>
        </button>
      </div>

    </m.div>
  );
};

export default LoginScreen;
