import React, { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { useOSStore, AppId } from '../../store/osStore';
import { useSettingsStore } from '../../store/settingsStore';
import { APP_IDS } from '../../os/apps';
import { speakGreeting, speakJoke, speakOpen } from '../../lib/humor';
import MenuBar from './MenuBar';
import Dock from './Dock';
import WindowFrame from './WindowFrame';
import Wallpaper from './Wallpaper';
import HeroCard from './HeroCard';
import DesktopShortcuts from './DesktopShortcuts';
import Mascot from '../mascot/Mascot';

const Desktop: React.FC<{ location: string }> = ({ location }) => {
  const [, navigate] = useLocation();
  const focusedId = useOSStore((s) => s.focusedId);
  const windows = useOSStore((s) => s.windows);
  const settings = useSettingsStore();
  const [heroDismissed, setHeroDismissed] = useState(false);

  const path = location.replace(/^\/|\/$/g, '');
  const activeApp = APP_IDS.find((id) => id === path) ?? null;

  // Greeting + return-tab joke
  useEffect(() => {
    speakGreeting();
    const onVis = () => {
      if (!document.hidden) speakJoke('returnTab', { cooldown: 20000 });
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Route → open app exclusively (previous window auto-minimizes to the dock).
  useEffect(() => {
    const next = location.replace(/^\/|\/$/g, '');
    const app = APP_IDS.find((id) => id === next);
    if (!app) return;
    const existed = !!useOSStore.getState().windows[app];
    useOSStore.getState().openSolo(app);
    if (!existed) speakOpen(app);
  }, [location]);

  // Route points at a closed window → back to desktop root.
  useEffect(() => {
    if (!path) return;
    if (!useOSStore.getState().windows[path]) navigate('/');
  }, [focusedId, location, windows, navigate, path]);

  // Global Esc closes the focused window (outside inputs).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const el = document.activeElement;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || (el as HTMLElement).isContentEditable)) return;
      // Let in-app modals handle Esc first.
      if (document.querySelector('[data-modal]')) return;
      const id = useOSStore.getState().focusedId;
      if (!id) return;
      useOSStore.getState().closeApp(id);
      navigate('/');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  // Idle joke loop (frequency setting)
  useEffect(() => {
    if (settings.jokeFrequency === 'off') return;
    const base = settings.jokeFrequency === 'rare' ? 60000 : settings.jokeFrequency === 'often' ? 14000 : 30000;
    let timer: ReturnType<typeof setTimeout>;
    const loop = () => {
      const wait = base + Math.random() * base * 0.7;
      timer = setTimeout(() => {
        speakJoke('idle', { cooldown: 0 });
        loop();
      }, wait);
    };
    loop();
    return () => clearTimeout(timer);
  }, [settings.jokeFrequency]);

  // Konami code easter egg
  useEffect(() => {
    const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === seq[idx]) {
        idx++;
        if (idx === seq.length) {
          speakJoke('konami', { force: true });
          idx = 0;
        }
      } else {
        idx = k === seq[0] ? 1 : 0;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden">
      <Wallpaper id={settings.wallpaper} />
      <MenuBar />
      <DesktopShortcuts onOpen={(id) => navigate(`/${id}`)} activeId={focusedId} />
      {!path && !heroDismissed && <HeroCard onClose={() => setHeroDismissed(true)} />}
      <WindowManager />
      <Dock />
      {settings.showMascot && <Mascot />}
    </div>
  );
};

const WindowManager: React.FC = () => {
  const windows = useOSStore((s) => s.windows);
  return (
    <div className="pointer-events-none fixed inset-0" style={{ zIndex: 20 }}>
      {Object.values(windows)
        .filter((w) => !w.minimized)
        .sort((a, b) => a.z - b.z)
        .map((w) => (
          <WindowFrame key={w.id} id={w.id as AppId} />
        ))}
    </div>
  );
};

export default Desktop;
