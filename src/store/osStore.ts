import { create } from 'zustand';

export type AppId =
  | 'about'
  | 'projects'
  | 'cv'
  | 'skills'
  | 'contact'
  | 'terminal'
  | 'settings'
  | 'trash';

export interface WindowState {
  id: AppId;
  z: number;
  minimized: boolean;
  maximized: boolean;
  openedAt: number;
  cascade: number;
}

interface OSState {
  windows: Record<string, WindowState>;
  focusedId: AppId | null;
  cascade: number;
  openApp: (id: AppId) => void;
  openSolo: (id: AppId) => void;
  closeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  toggleMaximize: (id: AppId) => void;
}

export const useOSStore = create<OSState>((set, get) => ({
  windows: {},
  focusedId: null,
  cascade: 0,
  openApp: (id) => {
    const state = get();
    const existing = state.windows[id];
    const topZ = Math.max(0, ...Object.values(state.windows).map((w) => w.z));
    if (existing) {
      set({
        windows: {
          ...state.windows,
          [id]: { ...existing, minimized: false, z: topZ + 1 },
        },
        focusedId: id,
      });
      return;
    }
    set({
      windows: {
        ...state.windows,
        [id]: {
          id,
          z: topZ + 1,
          minimized: false,
          maximized: false,
          openedAt: Date.now(),
          cascade: state.cascade,
        },
      },
      focusedId: id,
      cascade: (state.cascade + 1) % 6,
    });
  },
  openSolo: (id) => {
    const state = get();
    const topZ = Math.max(0, ...Object.values(state.windows).map((w) => w.z));
    const next: Record<string, WindowState> = {};
    for (const [k, w] of Object.entries(state.windows)) {
      next[k] = k === id ? { ...w, minimized: false, z: topZ + 1 } : w.minimized ? w : { ...w, minimized: true };
    }
    if (!next[id]) {
      next[id] = { id, z: topZ + 1, minimized: false, maximized: false, openedAt: Date.now(), cascade: state.cascade };
      set({ windows: next, focusedId: id, cascade: (state.cascade + 1) % 6 });
      return;
    }
    set({ windows: next, focusedId: id });
  },
  closeApp: (id) => {
    const state = get();
    const next = { ...state.windows };
    delete next[id];
    const ordered = Object.values(next).sort((a, b) => b.z - a.z);
    set({ windows: next, focusedId: ordered[0]?.id ?? null });
  },
  focusApp: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win) return;
    const topZ = Math.max(0, ...Object.values(state.windows).map((w) => w.z));
    if (state.focusedId === id && !win.minimized) return;
    set({
      windows: {
        ...state.windows,
        [id]: { ...win, minimized: false, z: topZ + 1 },
      },
      focusedId: id,
    });
  },
  minimizeApp: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win) return;
    const next = {
      ...state.windows,
      [id]: { ...win, minimized: true },
    };
    const ordered = Object.values(next)
      .filter((w) => !w.minimized)
      .sort((a, b) => b.z - a.z);
    set({ windows: next, focusedId: ordered[0]?.id ?? null });
  },
  toggleMaximize: (id) => {
    const state = get();
    const win = state.windows[id];
    if (!win) return;
    set({
      windows: {
        ...state.windows,
        [id]: { ...win, maximized: !win.maximized },
      },
      focusedId: id,
    });
  },
}));
