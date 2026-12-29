import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useMascotStore, Expression } from '../../store/mascotStore';
import { useSettingsStore } from '../../store/settingsStore';
import { speakJoke } from '../../lib/humor';
import { useLiteMode } from '../../lib/useLiteMode';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { MASCOT_SHEET_URL, MASCOT_SHEET_FRAMES, MASCOT_SPRITE_SIZE } from './mascotSprite';

type AnimState =
  | 'idle'
  | 'walk'
  | 'prepare'
  | 'zip'
  | 'drag'
  | 'fall'
  | 'jump'
  | 'sit'
  | 'sleep'
  | 'wave'
  | 'dizzy'
  | 'hidden';

const SHEET_W = MASCOT_SPRITE_SIZE * MASCOT_SHEET_FRAMES;

/* ----------------------------- face overlay ----------------------------- */
const Face: React.FC<{ expr: Expression }> = ({ expr }) => {
  let eyes: React.ReactNode;
  let mouth: React.ReactNode = null;

  const e = (x1: number, x2: number, y = 11, w = 4, h = 5) => (
    <>
      <rect x={x1} y={y} width={w} height={h} fill="#FFFFFF" />
      <rect x={x2} y={y} width={w} height={h} fill="#FFFFFF" />
      <rect x={x1} y={y} width={w} height={1} fill="#A5E8E1" />
      <rect x={x2} y={y} width={w} height={1} fill="#A5E8E1" />
    </>
  );

  switch (expr) {
    case 'happy':
      eyes = (
        <>
          <rect x={10} y={13} width={4} height={1} fill="#FFFFFF" />
          <rect x={18} y={13} width={4} height={1} fill="#FFFFFF" />
          <rect x={10} y={12} width={1} height={1} fill="#FFFFFF" />
          <rect x={13} y={12} width={1} height={1} fill="#FFFFFF" />
          <rect x={18} y={12} width={1} height={1} fill="#FFFFFF" />
          <rect x={21} y={12} width={1} height={1} fill="#FFFFFF" />
        </>
      );
      mouth = <rect x={14} y={16} width={4} height={1} fill="#4EC9C0" />;
      break;
    case 'laugh':
      eyes = (
        <>
          <path d="M10 14 L12 11 L14 14" stroke="#FFFFFF" strokeWidth={1} fill="none" />
          <path d="M18 14 L20 11 L22 14" stroke="#FFFFFF" strokeWidth={1} fill="none" />
        </>
      );
      mouth = (
        <>
          <rect x={13} y={16} width={6} height={2} fill="#4EC9C0" />
          <rect x={14} y={18} width={4} height={1} fill="#FFFFFF" />
        </>
      );
      break;
    case 'wink':
      eyes = (
        <>
          {e(10, 18)}
          <rect x={18} y={13} width={4} height={1} fill="#FFFFFF" />
        </>
      );
      mouth = <rect x={14} y={16} width={4} height={1} fill="#4EC9C0" />;
      break;
    case 'surprised':
      eyes = (
        <>
          <rect x={9} y={10} width={5} height={6} fill="#FFFFFF" />
          <rect x={18} y={10} width={5} height={6} fill="#FFFFFF" />
          <rect x={10} y={12} width={2} height={2} fill="#2E2F31" />
          <rect x={19} y={12} width={2} height={2} fill="#2E2F31" />
        </>
      );
      mouth = <rect x={14} y={16} width={3} height={2} fill="#4EC9C0" />;
      break;
    case 'sad':
      eyes = (
        <>
          {e(10, 18, 12)}
          <rect x={11} y={16} width={1} height={2} fill="#7AA2F7" />
        </>
      );
      mouth = (
        <>
          <rect x={14} y={17} width={4} height={1} fill="#4EC9C0" />
          <rect x={13} y={16} width={1} height={1} fill="#4EC9C0" />
          <rect x={18} y={16} width={1} height={1} fill="#4EC9C0" />
        </>
      );
      break;
    case 'angry':
      eyes = (
        <>
          <rect x={10} y={13} width={4} height={2} fill="#FFFFFF" />
          <rect x={18} y={13} width={4} height={2} fill="#FFFFFF" />
          <rect x={9} y={11} width={5} height={1} fill="#2F8E88" />
          <rect x={18} y={11} width={5} height={1} fill="#2F8E88" />
        </>
      );
      mouth = <rect x={13} y={17} width={6} height={1} fill="#FFFFFF" />;
      break;
    case 'smug':
      eyes = (
        <>
          <rect x={10} y={13} width={4} height={2} fill="#FFFFFF" />
          <rect x={18} y={11} width={4} height={5} fill="#FFFFFF" />
        </>
      );
      mouth = (
        <>
          <rect x={14} y={17} width={4} height={1} fill="#4EC9C0" />
          <rect x={18} y={16} width={1} height={1} fill="#4EC9C0" />
        </>
      );
      break;
    case 'love':
      eyes = (
        <>
          <path d="M12 10 L10 12 L12 15 L14 12 Z" fill="#FF8FA3" />
          <path d="M20 10 L18 12 L20 15 L22 12 Z" fill="#FF8FA3" />
        </>
      );
      mouth = <rect x={14} y={16} width={4} height={1} fill="#4EC9C0" />;
      break;
    case 'thinking':
      eyes = (
        <>
          {e(10, 18)}
          <rect x={11} y={11} width={2} height={3} fill="#2E2F31" />
          <rect x={19} y={11} width={2} height={3} fill="#2E2F31" />
        </>
      );
      mouth = <rect x={15} y={17} width={2} height={1} fill="#4EC9C0" />;
      break;
    case 'sleepy':
      eyes = (
        <>
          <rect x={10} y={13} width={4} height={1} fill="#FFFFFF" />
          <rect x={18} y={13} width={4} height={1} fill="#FFFFFF" />
        </>
      );
      mouth = <rect x={14} y={17} width={3} height={1} fill="#4EC9C0" />;
      break;
    case 'dizzy':
      eyes = (
        <>
          <path d="M10 11 L14 15 M14 11 L10 15" stroke="#FFFFFF" strokeWidth={1} />
          <path d="M18 11 L22 15 M22 11 L18 15" stroke="#FFFFFF" strokeWidth={1} />
        </>
      );
      mouth = <rect x={13} y={17} width={6} height={1} fill="#FFFFFF" />;
      break;
    case 'blush':
      eyes = e(10, 18);
      mouth = <rect x={14} y={16} width={4} height={1} fill="#4EC9C0" />;
      break;
    case 'glitch':
      eyes = (
        <>
          <rect x={10} y={11} width={3} height={5} fill="#7BD88F" />
          <rect x={19} y={11} width={3} height={5} fill="#7BD88F" />
        </>
      );
      mouth = <rect x={12} y={17} width={8} height={1} fill="#7BD88F" />;
      break;
    case 'neutral':
    default:
      eyes = e(10, 18);
      break;
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ imageRendering: 'pixelated' }}
      aria-hidden
    >
      {eyes}
      {mouth}
      {(expr === 'blush' || expr === 'love') && (
        <>
          <rect x={7} y={15} width={2} height={1} fill="#FF8FA3" opacity={0.8} />
          <rect x={23} y={15} width={2} height={1} fill="#FF8FA3" opacity={0.8} />
        </>
      )}
    </svg>
  );
};

/* ------------------------------- bubble -------------------------------- */
const Bubble: React.FC<{ text: string; flip: 'left' | 'right' | 'center' }> = ({ text, flip }) => {
  const [typed, setTyped] = useState('');
  useEffect(() => {
    setTyped('');
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(t);
    }, 28);
    return () => clearInterval(t);
  }, [text]);

  const side =
    flip === 'left'
      ? 'right-0 translate-x-0'
      : flip === 'right'
        ? 'left-0 translate-x-0'
        : 'left-1/2 -translate-x-1/2';

  const done = typed.length >= text.length;

  return (
    <div
      className={`absolute bottom-full mb-3 max-w-[min(240px,70vw)] px-3 py-2 text-[10px] leading-snug font-display text-[#f5f5f7] ${side}`}
      style={{
        background: 'rgba(20,19,23,0.92)',
        border: '2px solid #4EC9C0',
        borderRadius: 6,
        boxShadow: '3px 3px 0 rgba(30,31,33,0.8)',
        backdropFilter: 'blur(8px)',
        pointerEvents: 'none',
      }}
      role="status"
      aria-live="polite"
    >
      {typed}
      {!done && <span className="ml-0.5 inline-block h-2.5 w-1.5 translate-y-0.5 bg-[#f5f5f7]/70 align-middle" aria-hidden />}
      <div
        className="absolute top-full h-2 w-2 rotate-45"
        style={{
          background: '#4EC9C0',
          left: flip === 'left' ? 'auto' : '24px',
          right: flip === 'left' ? '24px' : 'auto',
          marginTop: -5,
        }}
      />
    </div>
  );
};

/* -------------------------------- mascot ------------------------------- */
const Mascot: React.FC = () => {
  const current = useMascotStore((s) => s.current);
  const next = useMascotStore((s) => s.next);
  const expression = useMascotStore((s) => s.expression);
  const setExpression = useMascotStore((s) => s.setExpression);
  const hiddenSetting = useSettingsStore((s) => s.showMascot);
  const setStoreHidden = useMascotStore((s) => s.setHidden);
  const setShowMascot = useSettingsStore((s) => s.setShowMascot);
  const lite = useLiteMode();
  const isMobile = useMediaQuery('(max-width: 640px)');
  const size = isMobile ? 34 : 46;

  const wrapRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const cableSvgRef = useRef<SVGSVGElement>(null);
  const cableRef = useRef<SVGLineElement>(null);
  const cableDotRef = useRef<SVGCircleElement>(null);
  const prepTimer = useRef<number | null>(null);
  const stateRef = useRef<AnimState>('idle');
  const [state, setState] = useState<AnimState>('idle');
  const [facing, setFacing] = useState(1);
  const [bubbleSide, setBubbleSide] = useState<'left' | 'right' | 'center'>('center');
  const posRef = useRef({ x: 0, y: 0, baseY: 0 });
  const rafRef = useRef<number | null>(null);
  const lastInteraction = useRef(Date.now());
  const pointer = useRef<{ id: number; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);
  const clicks = useRef<{ count: number; timer: number | null }>({ count: 0, timer: null });
  const hiddenLocal = useRef(false);
  const [, forceRender] = useState(0);

  const setS = useCallback((s: AnimState) => {
    stateRef.current = s;
    setState(s);
  }, []);

  const applyTransform = useCallback(() => {
    if (wrapRef.current) {
      wrapRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
    }
  }, []);

  const cancelRaf = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (prepTimer.current) {
      clearTimeout(prepTimer.current);
      prepTimer.current = null;
    }
  };

  const clampX = (x: number) => Math.min(Math.max(6, x), window.innerWidth - size - 6);

  const dockRect = useCallback(
    () => (document.querySelector('[role="toolbar"]') as HTMLElement | null)?.getBoundingClientRect() ?? null,
    [],
  );
  const dockBase = useCallback(() => {
    const d = dockRect();
    return d ? d.top - size - 6 : window.innerHeight - size - 10;
  }, [dockRect, size]);
  const groundBase = useCallback(() => window.innerHeight - size - 10, [size]);
  const overDock = useCallback(
    (x: number) => {
      const d = dockRect();
      if (!d) return false;
      const cx = x + size / 2;
      return cx >= d.left && cx <= d.right;
    },
    [dockRect, size],
  );
  // Robot only stands on the dock if it is already up there; walking can't climb it.
  const surfaceAt = useCallback(
    (x: number, curY: number) => (overDock(x) && curY <= dockBase() + 26 ? dockBase() : groundBase()),
    [overDock, dockBase, groundBase],
  );

  const setCable = (on: boolean) => {
    if (cableSvgRef.current) cableSvgRef.current.style.opacity = on ? '1' : '0';
  };

  /* init position */
  useEffect(() => {
    posRef.current.x = window.innerWidth / 2 - size / 2;
    posRef.current.baseY = surfaceAt(posRef.current.x, posRef.current.y);
    posRef.current.y = posRef.current.baseY;
    applyTransform();
    const onResize = () => {
      posRef.current.x = clampX(posRef.current.x);
      const base = surfaceAt(posRef.current.x, posRef.current.y);
      posRef.current.baseY = base;
      if (['idle', 'sit', 'sleep', 'wave'].includes(stateRef.current)) posRef.current.y = base;
      applyTransform();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  /* keep facing transform in sync */
  useEffect(() => {
    applyTransform();
  }, [facing, applyTransform]);

  /* speech ttl */
  useEffect(() => {
    if (!current) return;
    const t = setTimeout(() => next(), current.ttl ?? 4000);
    return () => clearTimeout(t);
  }, [current, next]);

  /* bubble side depends on position */
  useEffect(() => {
    if (!current) return;
    const x = posRef.current.x + size / 2;
    if (x < 150) setBubbleSide('right');
    else if (x > window.innerWidth - 150) setBubbleSide('left');
    else setBubbleSide('center');
  }, [current, size]);

  /* pause CSS animations when tab is hidden */
  const [docHidden, setDocHidden] = useState(false);
  useEffect(() => {
    const onVis = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const walkTo = useCallback(
    (targetX: number, done?: () => void) => {
      if (hiddenLocal.current) return;
      cancelRaf();
      setS('walk');
      const startX = posRef.current.x;
      const dist = targetX - startX;
      if (Math.abs(dist) < 2) {
        setS('idle');
        return;
      }
      setFacing(dist > 0 ? 1 : -1);
      const speed = lite ? 42 : 70; // px per second
      const duration = Math.max(240, (Math.abs(dist) / speed) * 1000);
      const t0 = performance.now();
      let vy = 0;
      let last = t0;
      const step = (now: number) => {
        if (document.hidden) {
          rafRef.current = requestAnimationFrame(step);
          return;
        }
        const t = Math.min(1, (now - t0) / duration);
        const x = startX + dist * t;
        posRef.current.x = x;
        const base = surfaceAt(x, posRef.current.y);
        if (base > posRef.current.y + 1) {
          // stepped off the dock: drop under gravity instead of floating
          const dt = Math.min(32, now - last) / 1000;
          vy += 1700 * dt;
          posRef.current.y = Math.min(base, posRef.current.y + vy * dt);
        } else {
          vy = 0;
          posRef.current.y += (base - posRef.current.y) * 0.25;
        }
        last = now;
        posRef.current.baseY = base;
        if (wrapRef.current) {
          wrapRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
        }
        if (t < 1) rafRef.current = requestAnimationFrame(step);
        else {
          rafRef.current = null;
          setS('idle');
          done?.();
        }
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [lite, setS, surfaceAt],
  );

  /* Attack-on-Titan style cable zip back up onto the dock. */
  const zipToDock = useCallback(
    (targetX: number) => {
      if (hiddenLocal.current) return;
      cancelRaf();
      setFacing(targetX > posRef.current.x ? 1 : -1);
      setS('prepare');
      setExpression('thinking');
      const drawCable = (ax: number, ay: number) => {
        const line = cableRef.current;
        const dot = cableDotRef.current;
        if (!line || !dot) return;
        const dx = ax - posRef.current.x;
        const dy = ay - posRef.current.y;
        line.setAttribute('x1', String(size / 2));
        line.setAttribute('y1', String(size / 2));
        line.setAttribute('x2', String(dx));
        line.setAttribute('y2', String(dy));
        dot.setAttribute('cx', String(dx));
        dot.setAttribute('cy', String(dy));
      };
      prepTimer.current = window.setTimeout(() => {
        prepTimer.current = null;
        if (hiddenLocal.current) return;
        const d = dockRect();
        const anchorY = (d ? d.top : window.innerHeight - 64) - 4;
        const anchorX = targetX + size / 2;
        const startX = posRef.current.x;
        const startY = posRef.current.y;
        const endY = dockBase();
        const duration = lite ? 300 : 440;
        const t0 = performance.now();
        setS('zip');
        setExpression('surprised');
        setCable(true);
        const step = (now: number) => {
          if (document.hidden) {
            rafRef.current = requestAnimationFrame(step);
            return;
          }
          const p = Math.min(1, (now - t0) / duration);
          const ease = p * p * (3 - 2 * p);
          posRef.current.x = startX + (targetX - startX) * ease;
          posRef.current.y = startY + (endY - startY) * ease;
          drawCable(anchorX, anchorY);
          if (wrapRef.current) {
            wrapRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
          }
          if (p < 1) rafRef.current = requestAnimationFrame(step);
          else {
            rafRef.current = null;
            setCable(false);
            posRef.current.baseY = endY;
            setS('dizzy');
            setExpression('dizzy');
            setTimeout(() => {
              if (stateRef.current === 'dizzy') {
                setExpression('neutral');
                setS('idle');
              }
            }, 700);
          }
        };
        rafRef.current = requestAnimationFrame(step);
      }, lite ? 320 : 520);
    },
    [dockBase, dockRect, lite, setExpression, setS, size],
  );

  const jump = useCallback(() => {
    if (hiddenLocal.current) return;
    cancelRaf();
    setS('jump');
    const startY = posRef.current.y;
    const height = lite ? 22 : 34;
    const duration = 620;
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const y = startY - Math.sin(t * Math.PI) * height;
      posRef.current.y = y;
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${posRef.current.x}px, ${y}px, 0)`;
      }
      if (t < 1) rafRef.current = requestAnimationFrame(step);
      else {
        posRef.current.y = startY;
        setS('idle');
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [lite, setS]);

  /* idle scheduler */
  useEffect(() => {
    if (state !== 'idle' || hiddenLocal.current) return;
    const wait = lite ? 9000 : 4500 + Math.random() * 6000;
    const t = setTimeout(() => {
      if (document.hidden || stateRef.current !== 'idle' || hiddenLocal.current) return;
      lastInteraction.current = Date.now();
      const r = Math.random();
      if (r < 0.2) {
        setS('sit');
        setExpression('sleepy');
        setTimeout(() => {
          if (stateRef.current === 'sit') {
            setExpression('neutral');
            setS('idle');
          }
        }, 2600);
      } else if (r < 0.3) {
        setS('wave');
        setExpression('happy');
        speakJoke('idle', { cooldown: 0 });
        setTimeout(() => {
          if (stateRef.current === 'wave') {
            setExpression('neutral');
            setS('idle');
          }
        }, 1800);
      } else if (r < 0.4) {
        jump();
      } else {
        const x = clampX(Math.random() * (window.innerWidth - size));
        const onGround = posRef.current.y > dockBase() + 26;
        if (onGround && overDock(x)) zipToDock(x);
        else walkTo(x);
      }
    }, wait);
    return () => clearTimeout(t);
  }, [state, lite, size, jump, walkTo, zipToDock, dockBase, overDock, setExpression, setS]);

  /* sleep after long idle */
  useEffect(() => {
    const t = setInterval(() => {
      if (document.hidden) return;
      if (stateRef.current === 'idle' && Date.now() - lastInteraction.current > 40000) {
        setS('sleep');
        setExpression('sleepy');
      }
    }, 5000);
    return () => clearInterval(t);
  }, [setExpression, setS]);

  /* release click-burst timer on unmount */
  useEffect(() => () => { if (clicks.current.timer) window.clearTimeout(clicks.current.timer); }, []);

  /* wake on any interaction */
  const wake = () => {
    lastInteraction.current = Date.now();
    if (stateRef.current === 'sleep') {
      setExpression('neutral');
      setS('idle');
    }
  };

  /* pointer drag */
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (hiddenLocal.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointer.current = {
      id: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      ox: posRef.current.x,
      oy: posRef.current.y,
      moved: false,
    };
    cancelRaf();
    setS('drag');
    setExpression('surprised');
    wake();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pointer.current;
    if (!p || p.id !== e.pointerId) return;
    const dx = e.clientX - p.sx;
    const dy = e.clientY - p.sy;
    if (Math.abs(dx) + Math.abs(dy) > 5) p.moved = true;
    posRef.current.x = p.ox + dx;
    posRef.current.y = p.oy + dy;
    if (wrapRef.current) {
      wrapRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pointer.current;
    if (!p || p.id !== e.pointerId) return;
    pointer.current = null;
    if (!p.moved) {
      registerClick();
      setS('idle');
      setExpression('neutral');
      return;
    }
    speakJoke('drag', { cooldown: 0 });
    // fall to the dock (if dropped over it) or to the ground
    cancelRaf();
    setCable(false);
    setS('fall');
    setExpression('surprised');
    const startY = posRef.current.y;
    const x = clampX(posRef.current.x);
    const endY = overDock(x) && startY < dockBase() + 30 ? dockBase() : groundBase();
    const t0 = performance.now();
    const duration = 520;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const ease = t * t; // gravity-ish
      posRef.current.x = posRef.current.x + (x - posRef.current.x) * 0.15;
      posRef.current.y = startY + (endY - startY) * ease;
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
      }
      if (t < 1) rafRef.current = requestAnimationFrame(step);
      else {
        posRef.current.y = endY;
        posRef.current.baseY = endY;
        setS('dizzy');
        setExpression('dizzy');
        setTimeout(() => {
          if (stateRef.current === 'dizzy') {
            setExpression('neutral');
            setS('idle');
          }
        }, 1600);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const registerClick = () => {
    const c = clicks.current;
    if (c.timer) window.clearTimeout(c.timer);
    c.count += 1;
    c.timer = window.setTimeout(() => {
      if (c.count === 1) speakJoke('click.1', { cooldown: 0 });
      else if (c.count >= 3 && c.count < 7) speakJoke('click.3', { cooldown: 0 });
      else if (c.count >= 7) {
        speakJoke('click.7', { force: true });
        hideAngry();
      }
      c.count = 0;
      c.timer = null;
    }, 380);
  };

  const hideAngry = () => {
    hiddenLocal.current = true;
    cancelRaf();
    setS('hidden');
    setExpression('angry');
    setStoreHidden(true);
    setTimeout(() => {
      hiddenLocal.current = false;
      setStoreHidden(false);
      setS('dizzy');
      setExpression('dizzy');
      forceRender((n) => n + 1);
      lastInteraction.current = Date.now();
      setTimeout(() => {
        if (stateRef.current === 'dizzy') {
          setExpression('neutral');
          setS('idle');
        }
      }, 2200);
    }, 3200);
  };

  /* bubble should not be flipped with sprite; sprite transform is separate */

  if (!hiddenSetting || isMobile) return null;

  const flipForBubble = bubbleSide;

  /* frame background-position via state classes:
     idle frames 0-1, walk 2-3, wave 4, dizzy 5 */
  let spriteClass = 'mascot-sprite';
  if (state === 'walk' || state === 'zip') spriteClass += ' anim-walk';
  else if (state === 'idle' || state === 'sleep' || state === 'sit' || state === 'prepare') spriteClass += ' anim-idle';
  else if (state === 'wave') spriteClass += ' frame-wave';
  else if (state === 'dizzy' || state === 'drag') spriteClass += ' frame-dizzy';

  const spriteScale =
    state === 'prepare' ? ' scale(1.12, 0.8)' : state === 'zip' ? ` rotate(${facing * 12}deg)` : '';

  return (
    <div ref={wrapRef} className="pointer-events-none fixed left-0 top-0 z-[15]" style={{ width: 0, height: 0 }}>
      <svg
        ref={cableSvgRef}
        className="pointer-events-none absolute left-0 top-0"
        style={{ width: '100vw', height: '100vh', opacity: 0, overflow: 'visible' }}
        aria-hidden
      >
        <line ref={cableRef} x1="0" y1="0" x2="0" y2="0" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="5 4" />
        <circle ref={cableDotRef} cx="0" cy="0" r="2.5" fill="var(--accent)" />
      </svg>
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="group pointer-events-auto relative cursor-grab select-none active:cursor-grabbing"
        style={{
          width: size,
          height: size,
          pointerEvents: state === 'hidden' ? 'none' : 'auto',
          opacity: state === 'hidden' ? 0 : 1,
          transform: state === 'hidden' ? 'scale(0.4)' : 'scale(1)',
          transition: 'opacity .2s, transform .2s',
          touchAction: 'none',
        }}
      >
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            setShowMascot(false);
          }}
          className="absolute -right-2 -top-2 z-10 hidden h-4 w-4 items-center justify-center rounded-full border border-white/20 bg-black/80 font-mono text-[10px] leading-none text-white/80 hover:text-accent group-hover:flex"
          aria-label="Hide mascot"
          title="Hide mascot (enable again in Settings)"
        >
          ×
        </button>
        {current && <Bubble text={current.text} flip={flipForBubble} />}
        {state === 'prepare' && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[10px] font-medium text-accent">
            ready!
          </div>
        )}
        {state === 'sleep' && (
          <div className="absolute -top-4 right-0 select-none font-display text-[11px] text-accent animate-pulse">
            Z<span className="inline-block translate-x-1 -translate-y-2">z</span>
            <span className="inline-block translate-x-2 -translate-y-4">z</span>
          </div>
        )}

        <div
          ref={spriteRef}
          className={spriteClass}
          style={{
            width: size,
            height: size,
            backgroundImage: `url("${MASCOT_SHEET_URL}")`,
            backgroundSize: `${SHEET_W * (size / MASCOT_SPRITE_SIZE)}px ${size}px`,
            imageRendering: 'pixelated',
            ['--fw' as string]: `${size}px`,
            transform: `scaleX(${facing})${spriteScale}`,
            transformOrigin: state === 'prepare' ? 'bottom center' : 'center',
            animationPlayState: docHidden ? 'paused' : 'running',
          }}
          role="img"
          aria-label={`PIXEL mascot, expression ${expression}`}
        >
          <Face expr={expression} />
        </div>
      </div>
    </div>
  );
};

export default Mascot;
