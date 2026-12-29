import React from 'react';
import { useOSStore } from '../../store/osStore';
import { useSettingsStore } from '../../store/settingsStore';
import { APPS } from '../../os/apps';
import { useClock } from '../../lib/useClock';
import { AppIcon } from './PixelIcons';
import { Volume2, VolumeX, Moon, Sun } from 'lucide-react';

const MenuBar = () => {
  const focusedId = useOSStore((s) => s.focusedId);
  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const sound = useSettingsStore((s) => s.sound);
  const setSound = useSettingsStore((s) => s.setSound);
  const time = useClock(1000);

  const title = focusedId ? APPS[focusedId].title : 'Desktop';

  return (
    <div className="menubar-glass fixed left-0 right-0 top-0 z-50 flex h-8 select-none items-center justify-between px-3 font-pixel text-[9px] text-white/90 sm:px-4 sm:text-[10px]">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 rounded px-1 py-1">
          <AppIcon name="logo" size={14} />
          <span className="font-bold">IF.</span>
        </div>
        <span className="text-white/50">{title}</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setSound(!sound)}
          className="text-white/70 transition-colors hover:text-coral"
          title={sound ? 'Mute' : 'Unmute'}
          aria-label={sound ? 'Mute' : 'Unmute'}
        >
          {sound ? <Volume2 size={12} /> : <VolumeX size={12} />}
        </button>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="text-white/70 transition-colors hover:text-coral"
          title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
          aria-label={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
        >
          {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
        </button>
        <div className="flex items-center gap-1 text-white/80">
          <span className="hidden sm:inline">
            {time.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' })}
          </span>
          <span>{time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
        </div>
      </div>
    </div>
  );
};

export default MenuBar;
