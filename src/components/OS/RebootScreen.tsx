import React, { useEffect, useState } from 'react';

const RebootScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [phase, setPhase] = useState<'off' | 'on'>('off');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('on'), 750);
    const t2 = setTimeout(onDone, 1700);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('keydown', onKey);
    };
  }, [onDone]);

  return (
    <div className="crt-lines relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050506] p-4">
      <div
        key={phase}
        className={`${phase === 'off' ? 'crt-off' : 'crt-on'} flex w-full max-w-md flex-col items-center gap-3 border-y border-accent/20 py-6`}
      >
        <span className="font-display text-sm tracking-wide text-accent">
          {phase === 'off' ? 'shutting down.' : 'back on.'}
        </span>
        <span className="h-[2px] w-40 bg-accent/70" aria-hidden />
      </div>
    </div>
  );
};

export default RebootScreen;
