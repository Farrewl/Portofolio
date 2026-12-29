import React from 'react';
import { useSettingsStore, WallpaperId, JokeFrequency } from '../../store/settingsStore';
import { speakJoke } from '../../lib/humor';
import { WALLPAPER_PREVIEW } from '../OS/Wallpaper';
import { RotateCw, ExternalLink } from 'lucide-react';

const WALLPAPERS: { id: WallpaperId; name: string }[] = [
  { id: 'city-night', name: 'Night City' },
  { id: 'sunset', name: 'Dusk' },
  { id: 'matrix', name: 'Matrix' },
  { id: 'aurora', name: 'Aurora' },
];

const FREQ: { id: JokeFrequency; name: string }[] = [
  { id: 'off', name: 'Off' },
  { id: 'rare', name: 'Rare' },
  { id: 'normal', name: 'Normal' },
  { id: 'often', name: 'Often' },
];

const Settings: React.FC = () => {
  const settings = useSettingsStore();

  const changeWallpaper = (w: WallpaperId) => {
    settings.setWallpaper(w);
    speakJoke('wallpaper', { force: true });
  };
  const changeTheme = (t: 'dark' | 'light') => {
    settings.setTheme(t);
    speakJoke('theme', { force: true });
  };

  const handleRestart = () => {
    sessionStorage.setItem('portfolio-reboot', 'true');
    sessionStorage.removeItem('portfolio-booted');
    sessionStorage.removeItem('portfolio-entered');
    window.location.hash = '#/';
    window.location.reload();
  };

  const panel = 'rounded-lg border border-white/10 bg-white/5 p-3';
  const chip = (active: boolean) =>
    `flex-1 rounded py-1.5 font-display text-[10px] transition-colors ${
      active ? 'bg-accent text-white' : 'bg-white/5 text-white/60 hover:bg-white/10'
    }`;

  return (
    <div className="h-full space-y-5 overflow-y-auto p-4 font-sans text-white/90 sm:p-6">
      <section>
        <h3 className="mb-2 font-display text-xs text-accent">WALLPAPER</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {WALLPAPERS.map((w) => (
            <button
              key={w.id}
              onClick={() => changeWallpaper(w.id)}
              className={`relative aspect-video overflow-hidden rounded-lg border-2 transition-colors ${
                settings.wallpaper === w.id ? 'border-accent' : 'border-white/10 hover:border-white/30'
              }`}
              aria-label={`Wallpaper ${w.name}`}
            >
              <span className="absolute inset-0" style={{ background: WALLPAPER_PREVIEW[w.id] }} />
              <span className="absolute inset-x-0 bottom-0 bg-black/60 py-1 text-center font-display text-[9px]">
                {w.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className={panel}>
          <div className="mb-2 font-display text-xs text-accent">THEME</div>
          <div className="flex gap-2">
            {(['dark', 'light'] as const).map((t) => (
              <button key={t} onClick={() => changeTheme(t)} className={chip(settings.theme === t)}>
                {t === 'dark' ? 'DARK' : 'LIGHT'}
              </button>
            ))}
          </div>
        </div>

        <div className={panel}>
          <div className="mb-2 font-display text-xs text-accent">PERFORMANCE</div>
          <div className="flex gap-1">
            {(['auto', 'high', 'lite'] as const).map((p) => (
              <button key={p} onClick={() => settings.setPerformance(p)} className={chip(settings.performance === p)}>
                {p.toUpperCase()}
              </button>
            ))}
          </div>
          <p className="mt-1 text-[10px] text-white/40">Lite: reduces blur & animations.</p>
        </div>
      </section>

      <section className="space-y-2">
        {[
          { key: 'sound' as const, label: 'Sound / SFX', desc: 'Off by default. No autoplay.' },
          { key: 'showMascot' as const, label: 'Show Mascot', desc: 'Little robot above the dock.' },
        ].map((row) => (
          <label
            key={row.key}
            className="flex cursor-pointer items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3"
          >
            <span>
              <span className="block font-display text-xs">{row.label}</span>
              <span className="text-[10px] text-white/40">{row.desc}</span>
            </span>
            <input
              type="checkbox"
              checked={settings[row.key]}
              onChange={(e) => settings[row.key === 'sound' ? 'setSound' : 'setShowMascot'](e.target.checked)}
              className="h-4 w-4 accent-accent"
            />
          </label>
        ))}
      </section>

      <section className={panel}>
        <div className="mb-2 font-display text-xs text-accent">JOKE FREQUENCY</div>
        <div className="flex gap-1">
          {FREQ.map((f) => (
            <button key={f.id} onClick={() => settings.setJokeFrequency(f.id)} className={chip(settings.jokeFrequency === f.id)}>
              {f.name}
            </button>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
        <button
          onClick={handleRestart}
          className="flex items-center gap-1 rounded bg-white/5 px-3 py-2 font-display text-[10px] hover:bg-white/10"
        >
          <RotateCw size={12} /> RESTART
        </button>
        <a
          href="#/simple"
          className="flex items-center gap-1 rounded bg-white/5 px-3 py-2 font-display text-[10px] hover:bg-white/10"
        >
          <ExternalLink size={12} /> SIMPLE VIEW
        </a>
      </section>
    </div>
  );
};

export default Settings;
