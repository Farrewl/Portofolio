import { lazy } from 'react';
import type { AppId } from '../store/osStore';

export interface AppMeta {
  id: AppId;
  title: string;
  size: { w: number; h: number };
  component: React.LazyExoticComponent<React.ComponentType>;
}

export const APPS: Record<AppId, AppMeta> = {
  about: {
    id: 'about',
    title: 'About Me',
    size: { w: 720, h: 480 },
    component: lazy(() => import('../components/apps/About')),
  },
  projects: {
    id: 'projects',
    title: 'Projects',
    size: { w: 760, h: 520 },
    component: lazy(() => import('../components/apps/Projects')),
  },
  cv: {
    id: 'cv',
    title: 'CV',
    size: { w: 800, h: 560 },
    component: lazy(() => import('../components/apps/CV')),
  },
  skills: {
    id: 'skills',
    title: 'Skills',
    size: { w: 680, h: 520 },
    component: lazy(() => import('../components/apps/Skills')),
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    size: { w: 560, h: 580 },
    component: lazy(() => import('../components/apps/Contact')),
  },
  terminal: {
    id: 'terminal',
    title: 'Terminal',
    size: { w: 680, h: 420 },
    component: lazy(() => import('../components/apps/Terminal')),
  },
  settings: {
    id: 'settings',
    title: 'Settings',
    size: { w: 640, h: 560 },
    component: lazy(() => import('../components/apps/Settings')),
  },
  trash: {
    id: 'trash',
    title: 'Trash',
    size: { w: 480, h: 380 },
    component: lazy(() => import('../components/apps/Trash')),
  },
};

export const APP_IDS = Object.keys(APPS) as AppId[];

// Prefetch while the boot screen is shown (React.lazy modules resolve to the
// same module on later lazy render).
export const prefetchApps = () => {
  void import('../components/apps/About');
  void import('../components/apps/Projects');
  void import('../components/apps/CV');
  void import('../components/apps/Skills');
  void import('../components/apps/Contact');
  void import('../components/apps/Terminal');
  void import('../components/apps/Settings');
  void import('../components/apps/Trash');
};
