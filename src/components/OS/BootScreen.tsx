import React, { useState, useEffect, useCallback } from 'react';
import { prefetchApps } from '../../os/apps';

const STEPS = 18;

const BootScreen: React.FC<{ setBooted: (v: boolean) => void }> = ({ setBooted }) => {
  const [progress, setProgress] = useState(0);

  const finish = useCallback(() => {
    sessionStorage.setItem('portfolio-booted', 'true');
    setBooted(true);
  }, [setBooted]);

  useEffect(() => {
    prefetchApps();
    let step = 0;
    const t = setInterval(() => {
      step += 1;
      setProgress(Math.min(STEPS, step));
      if (step >= STEPS) {
        clearInterval(t);
        setTimeout(finish, 420);
      }
    }, 110);
    return () => clearInterval(t);
  }, [finish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finish]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-black p-4 text-white">
      <div className="boot-grid pointer-events-none absolute inset-0 opacity-20" aria-hidden />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded border-2 border-accent/70 bg-accent/10 font-display text-lg text-accent">
          IF
        </div>
        <h1 className="font-display text-center text-lg font-semibold tracking-[0.18em] sm:text-xl">
          IBNU FARREL
        </h1>
        <p className="mt-2 font-display text-[10px] uppercase tracking-[0.25em] text-white/45">
          Informatics · Diponegoro University
        </p>

        <div className="mt-8 flex gap-1" aria-hidden>
          {Array.from({ length: STEPS }).map((_, i) => (
            <span
              key={i}
              className={`h-3 w-2 rounded-sm transition-colors duration-150 ${
                i < progress ? 'bg-accent' : 'bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={finish}
        className="absolute bottom-6 right-5 font-display text-[10px] text-white/35 transition-colors hover:text-accent"
      >
        ESC
      </button>
    </div>
  );
};

export default BootScreen;
