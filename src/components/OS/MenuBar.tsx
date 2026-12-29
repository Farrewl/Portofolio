import React from 'react';
import { useOSStore } from '../../store/osStore';
import { useSettingsStore } from '../../store/settingsStore';
import { APPS } from '../../os/apps';
import { useClock } from '../../lib/useClock';
import { Volume2, VolumeX, Moon, Sun } from 'lucide-react';

const MenuBar = () => {
  const focusedId = useOSStore((s) => s.focusedId);
  const windows = useOSStore((s) => s.windows);
  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const sound = useSettingsStore((s) => s.sound);
  const setSound = useSettingsStore((s) => s.setSound);
  const time = useClock(1000);

  // Only show the title of a window that is actually open and focused.
  const focusedWin = focusedId ? windows[focusedId] : undefined;
  const title = focusedWin && !focusedWin.minimized ? APPS[focusedId!].title : 'Desktop';

  return (
    <div className="menubar-glass fixed left-0 right-0 top-0 z-50 flex h-8 select-none items-center justify-between px-3 font-display text-[11px] text-white/90 sm:px-4">
      <div className="flex items-center gap-3">
        <span className="px-1 py-1 text-[11px] font-bold tracking-tight text-accent">IF.</span>
        <span className="text-white/50">{title}</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setSound(!sound)}
          className={`transition-colors hover:text-accent ${sound ? 'text-accent' : 'text-white/60'}`}
          title={sound ? 'Sound: on — click to mute' : 'Sound: off — click to turn on'}
          aria-label={sound ? 'Mute sound' : 'Enable sound'}
          aria-pressed={sound}
        >
          {sound ? <Volume2 size={13} /> : <VolumeX size={13} />}
        </button>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="text-white/70 transition-colors hover:text-accent"
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
        </button>
        <div className="flex items-center gap-1 text-white/80">
          <span className="hidden sm:inline">
            {time.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}
          </span>
          <span>{time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
        </div>
      </div>
    </div>
  );
};

export default MenuBar;
