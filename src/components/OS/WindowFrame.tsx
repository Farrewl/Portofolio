import React, { useRef, Suspense } from 'react';
import { APPS } from '../../os/apps';
import { AppId, useOSStore } from '../../store/osStore';
import { useMediaQuery } from '../../lib/useMediaQuery';

const WindowFrame = ({ id }: { id: AppId }) => {
  const meta = APPS[id];
  const win = useOSStore((s) => s.windows[id]);
  const focused = useOSStore((s) => s.focusedId === id);
  const focusApp = useOSStore((s) => s.focusApp);
  const minimizeApp = useOSStore((s) => s.minimizeApp);
  const closeApp = useOSStore((s) => s.closeApp);
  const toggleMaximize = useOSStore((s) => s.toggleMaximize);
  const isMobile = useMediaQuery('(max-width: 767px)');

  const outerRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const size = useRef({ ...meta.size });
  const savedRect = useRef<{ x: number; y: number; w: number; h: number } | null>(null);
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);
  const inited = useRef(false);

  if (!win) return null;

  // Cascade new windows so they don't stack on top of each other.
  if (!inited.current) {
    inited.current = true;
    const step = win.cascade ?? 0;
    const w = Math.min(meta.size.w, Math.max(320, window.innerWidth - 140));
    const h = Math.min(meta.size.h, Math.max(280, window.innerHeight - 190));
    pos.current = {
      x: Math.min(64 + step * 28, Math.max(12, window.innerWidth - w - 12)),
      y: Math.min(60 + step * 24, Math.max(40, window.innerHeight - h - 112)),
    };
    size.current = { w, h };
  }

  const handleClose = () => closeApp(id);
  const handleMinimize = () => minimizeApp(id);

  const handleToggleMaximize = () => {
    if (!win.maximized) {
      savedRect.current = { ...pos.current, ...size.current };
    } else if (savedRect.current) {
      pos.current = { x: savedRect.current.x, y: savedRect.current.y };
      size.current = { w: savedRect.current.w, h: savedRect.current.h };
    }
    toggleMaximize(id);
  };

  const onTitlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    if (win.maximized || isMobile) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    e.preventDefault();
    focusApp(id);
    const el = outerRef.current;
    if (!el) return;
    dragRef.current = { sx: e.clientX, sy: e.clientY, ox: pos.current.x, oy: pos.current.y };
    const move = (ev: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const nx = Math.min(Math.max(0, ev.clientX - d.sx + d.ox), window.innerWidth - 120);
      const ny = Math.min(Math.max(0, ev.clientY - d.sy + d.oy), window.innerHeight - 120);
      pos.current = { x: nx, y: ny };
      el.style.left = `${nx}px`;
      el.style.top = `${ny}px`;
    };
    const up = () => {
      dragRef.current = null;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const startResize = (edges: 'e' | 's' | 'se') => (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    if (win.maximized || isMobile) return;
    e.preventDefault();
    e.stopPropagation();
    focusApp(id);
    const el = outerRef.current;
    if (!el) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = size.current.w;
    const startH = size.current.h;
    const move = (ev: PointerEvent) => {
      let w = startW;
      let h = startH;
      if (edges.includes('e')) w = Math.max(360, startW + ev.clientX - startX);
      if (edges.includes('s')) h = Math.max(260, startH + ev.clientY - startY);
      size.current = { w, h };
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const style: React.CSSProperties =
    win.maximized || isMobile
      ? {
          position: 'fixed',
          top: isMobile ? 36 : 40,
          left: isMobile ? 4 : 8,
          right: isMobile ? 4 : 8,
          bottom: isMobile ? 96 : 104,
          width: 'auto',
          height: 'auto',
          zIndex: win.z,
        }
      : {
          position: 'fixed',
          left: pos.current.x,
          top: pos.current.y,
          width: size.current.w,
          height: size.current.h,
          zIndex: win.z,
        };

  const AppComponent = meta.component;

  return (
    <div
      ref={outerRef}
      className={`window-shell pointer-events-auto ${focused ? 'is-focused' : ''}`}
      style={style}
      role="dialog"
      aria-label={meta.title}
      data-window-id={id}
      data-focused={focused}
      onPointerDown={() => focusApp(id)}
    >
      <div
        onPointerDown={onTitlePointerDown}
        onDoubleClick={() => !isMobile && handleToggleMaximize()}
        className="flex h-9 select-none items-center gap-2 px-3 touch-none"
        style={{
          background: focused ? 'rgba(78,201,192,0.1)' : 'transparent',
          borderBottom: '1px solid var(--glass-border)',
        }}
      >
        <div className="flex items-center gap-1.5" onPointerDown={(e) => e.stopPropagation()}>
          <button
            onClick={handleClose}
            className="h-2.5 w-2.5 rounded-full bg-[#c05c5c] hover:brightness-125"
            aria-label={`Close ${meta.title}`}
            title="Close"
          />
          <button
            onClick={handleMinimize}
            className="h-2.5 w-2.5 rounded-full bg-white/25 hover:bg-white/45"
            aria-label={`Minimize ${meta.title}`}
            title="Minimize"
          />
          <button
            onClick={handleToggleMaximize}
            className="h-2.5 w-2.5 rounded-full bg-accent/80 hover:bg-accent"
            aria-label={`Maximize ${meta.title}`}
            title="Maximize"
          />
        </div>
        <div className="flex-1 truncate text-center font-display text-[11px] font-medium tracking-wide text-white/75">
          {meta.title}
        </div>
        <div className="w-10" aria-hidden />
      </div>

      <div className="relative flex-1 overflow-hidden" style={{ height: 'calc(100% - 36px)' }}>
        <div className="absolute inset-0 overflow-y-auto">
          <Suspense fallback={<div className="p-4 font-display text-xs text-white/40">LOADING...</div>}>
            <AppComponent />
          </Suspense>
        </div>
      </div>

      {!isMobile && !win.maximized && (
        <>
          <div
            onPointerDown={startResize('e')}
            className="absolute bottom-0 right-0 top-9 w-1.5 cursor-col-resize"
            style={{ zIndex: 30 }}
          />
          <div
            onPointerDown={startResize('s')}
            className="absolute bottom-0 left-0 right-0 h-1.5 cursor-row-resize"
            style={{ zIndex: 30 }}
          />
          <div
            onPointerDown={startResize('se')}
            className="absolute bottom-0 right-0 h-3 w-3 cursor-nwse-resize"
            style={{ zIndex: 31 }}
          />
        </>
      )}
    </div>
  );
};

export default WindowFrame;
