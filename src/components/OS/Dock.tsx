import React, { useRef, useCallback } from 'react';
import { useLocation } from 'wouter';
import { useOSStore, AppId } from '../../store/osStore';
import { useMediaQuery } from '../../lib/useMediaQuery';
import {
  type LucideIcon,
  UserRound,
  FolderGit2,
  FileText,
  ChartColumn,
  Mail,
  Terminal as TerminalIcon,
  Settings as SettingsIcon,
  Trash2,
} from 'lucide-react';

const DOCK_APPS: { id: AppId; icon: LucideIcon; label: string }[] = [
  { id: 'about', icon: UserRound, label: 'About' },
  { id: 'projects', icon: FolderGit2, label: 'Projects' },
  { id: 'cv', icon: FileText, label: 'CV' },
  { id: 'skills', icon: ChartColumn, label: 'Skills' },
  { id: 'contact', icon: Mail, label: 'Contact' },
  { id: 'terminal', icon: TerminalIcon, label: 'Terminal' },
  { id: 'settings', icon: SettingsIcon, label: 'Settings' },
  { id: 'trash', icon: Trash2, label: 'Trash' },
];

const Dock = () => {
  const [, navigate] = useLocation();
  const iconRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const windows = useOSStore((s) => s.windows);
  const focusedId = useOSStore((s) => s.focusedId);
  const minimizeApp = useOSStore((s) => s.minimizeApp);
  const isMobile = useMediaQuery('(max-width: 640px)');
  const tile = isMobile ? 30 : 38;
  const glyph = isMobile ? 14 : 17;

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const icons = iconRefs.current.filter(Boolean) as HTMLButtonElement[];
    icons.forEach((icon) => {
      const rect = icon.getBoundingClientRect();
      const dist = Math.abs(e.clientX - (rect.left + rect.width / 2));
      const maxDist = 110;
      const scale = dist < maxDist ? 1 + (1 - dist / maxDist) * 0.2 : 1;
      const translateY = dist < maxDist ? -(dist / maxDist) * 7 : 0;
      icon.style.transform = `translateY(${translateY}px) scale(${scale})`;
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    iconRefs.current.forEach((icon) => {
      if (icon) icon.style.transform = 'translateY(0) scale(1)';
    });
  }, []);

  const handleClick = (id: AppId) => {
    if (focusedId === id && windows[id] && !windows[id].minimized) {
      minimizeApp(id);
      navigate('/');
    } else {
      navigate(`/${id}`);
    }
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pb-2"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="dock-glass flex max-w-[calc(100vw-1rem)] items-start gap-1 rounded-2xl px-2 py-2 sm:gap-1.5 sm:px-3"
        role="toolbar"
        aria-label="Application dock"
      >
        {DOCK_APPS.map((app, i) => {
          const win = windows[app.id];
          const Icon = app.icon;
          const active = focusedId === app.id && !!win && !win.minimized;
          return (
            <div key={app.id} className="flex w-auto flex-col items-center">
              <button
                ref={(el) => {
                  iconRefs.current[i] = el;
                }}
                onClick={() => handleClick(app.id)}
                aria-label={app.label}
                title={app.label}
                className={`relative flex items-center justify-center rounded-xl transition-[background-color,color] duration-200 ${
                  active ? 'bg-accent text-black' : 'bg-white/10 text-white/80 hover:bg-white/15 hover:text-white'
                }`}
                style={{ width: tile, height: tile }}
              >
                <Icon size={glyph} strokeWidth={1.75} />
                {win && (
                  <span
                    className={`absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${
                      active ? 'bg-accent' : 'bg-white/45'
                    }`}
                  />
                )}
              </button>
              <span
                className={`mt-1.5 w-full max-w-[46px] truncate text-center font-mono text-[9px] leading-tight ${
                  active ? 'text-accent' : 'text-white/70'
                } ${isMobile ? 'max-w-[40px] text-[8px]' : ''}`}
              >
                {app.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dock;
