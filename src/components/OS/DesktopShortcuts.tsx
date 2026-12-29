import React from 'react';
import { AppId } from '../../store/osStore';
import { FolderGit2, UserRound, Terminal, FileText, type LucideIcon } from 'lucide-react';

const SHORTCUTS: { id: AppId; icon: LucideIcon; label: string }[] = [
  { id: 'projects', icon: FolderGit2, label: 'Projects' },
  { id: 'about', icon: UserRound, label: 'About Me' },
  { id: 'terminal', icon: Terminal, label: 'Terminal' },
  { id: 'cv', icon: FileText, label: 'CV' },
];

const DesktopShortcuts: React.FC<{ onOpen: (id: AppId) => void; activeId?: AppId | null }> = ({
  onOpen,
  activeId,
}) => {
  return (
    <nav
      className="absolute left-3 top-14 z-10 hidden flex-col gap-2 sm:flex"
      aria-label="Desktop shortcuts"
    >
      {SHORTCUTS.map((s) => {
        const Icon = s.icon;
        return (
          <button
            key={s.id}
            onClick={() => onOpen(s.id)}
            onDoubleClick={() => onOpen(s.id)}
            className={`group flex w-16 flex-col items-center gap-1 rounded-lg p-1.5 transition-colors ${
              activeId === s.id ? 'bg-accent/20' : 'hover:bg-white/10'
            }`}
            aria-label={`Open ${s.label}`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/30 text-white/85 transition-colors group-hover:border-accent/60 group-hover:text-accent">
              <Icon size={17} strokeWidth={1.75} />
            </span>
            <span className="w-full truncate text-center font-mono text-[9px] leading-tight text-white/80">
              {s.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default DesktopShortcuts;
