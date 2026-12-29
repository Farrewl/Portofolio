import React, { useRef, useCallback } from 'react';
import { useLocation } from 'wouter';
import { useOSStore, AppId } from '../../store/osStore';
import { AppIcon, IconName } from './PixelIcons';
import { useMediaQuery } from '../../lib/useMediaQuery';

const DOCK_APPS: { id: AppId; icon: IconName; label: string }[] = [
  { id: 'about', icon: 'about', label: 'About Me' },
  { id: 'projects', icon: 'projects', label: 'Projects' },
  { id: 'cv', icon: 'cv', label: 'CV' },
  { id: 'skills', icon: 'skills', label: 'Skills' },
  { id: 'contact', icon: 'contact', label: 'Contact' },
  { id: 'terminal', icon: 'terminal', label: 'Terminal' },
  { id: 'settings', icon: 'settings', label: 'Settings' },
  { id: 'trash', icon: 'trash', label: 'Trash' },
];

const Dock = () => {
  const [, navigate] = useLocation();
  const iconRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const windows = useOSStore((s) => s.windows);
  const focusedId = useOSStore((s) => s.focusedId);
  const minimizeApp = useOSStore((s) => s.minimizeApp);
  const isMobile = useMediaQuery('(max-width: 640px)');
  const iconSize = isMobile ? 30 : 40;

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const icons = iconRefs.current.filter(Boolean) as HTMLButtonElement[];
    icons.forEach((icon) => {
      const rect = icon.getBoundingClientRect();
      const dist = Math.abs(e.clientX - (rect.left + rect.width / 2));
      const maxDist = 120;
      const scale = dist < maxDist ? 1 + (1 - dist / maxDist) * 0.35 : 1;
      const translateY = dist < maxDist ? -(dist / maxDist) * 10 : 0;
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
        className="dock-glass flex max-w-full items-end gap-1 overflow-x-auto rounded-2xl px-3 py-2 sm:gap-1.5 sm:px-4"
        role="toolbar"
        aria-label="Application dock"
      >
        {DOCK_APPS.map((app, i) => {
          const win = windows[app.id];
          const isOpen = !!win;
          return (
            <div key={app.id} className="group relative flex flex-col items-center">
              <button
                ref={(el) => {
                  iconRefs.current[i] = el;
                }}
                onClick={() => handleClick(app.id)}
                aria-label={app.label}
                className="relative transition-transform duration-200 ease-out will-change-transform"
                style={{ imageRendering: 'pixelated' }}
              >
                <AppIcon name={app.icon} size={iconSize} className="drop-shadow-lg" />
                {isOpen && (
                  <span
                    className={`absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${
                      focusedId === app.id ? 'bg-coral' : 'bg-white/40'
                    }`}
                  />
                )}
              </button>
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/85 px-2 py-1 font-pixel text-[9px] text-white opacity-0 transition-opacity group-hover:opacity-100">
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
