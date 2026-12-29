import React, { useMemo } from 'react';
import type { WallpaperId } from '../../store/settingsStore';
import { useLiteMode } from '../../lib/useLiteMode';

// Deterministic pseudo-random (mulberry32) so wallpaper is stable across renders.
const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

interface Palette {
  skyTop: string;
  skyBottom: string;
  star: string;
  moon: string;
  cityFar: string;
  cityNear: string;
  windowLit: string;
  dither: string;
  accent: string;
}

const PALETTES: Record<WallpaperId, Palette> = {
  'city-night': {
    skyTop: '#141A2B',
    skyBottom: '#434E78',
    star: '#F7E396',
    moon: '#F7E396',
    cityFar: '#2B3352',
    cityNear: '#1C2237',
    windowLit: '#E97F4A',
    dither: '#607B8F',
    accent: '#E97F4A',
  },
  sunset: {
    skyTop: '#232A47',
    skyBottom: '#576A8F',
    star: '#FFF8DE',
    moon: '#B7BDF7',
    cityFar: '#2E3757',
    cityNear: '#1E2438',
    windowLit: '#FF7444',
    dither: '#3B4568',
    accent: '#FF7444',
  },
  matrix: {
    skyTop: '#0F1420',
    skyBottom: '#243447',
    star: '#607B8F',
    moon: '#607B8F',
    cityFar: '#1B2739',
    cityNear: '#121A28',
    windowLit: '#B7BDF7',
    dither: '#2B3A4E',
    accent: '#607B8F',
  },
  aurora: {
    skyTop: '#101627',
    skyBottom: '#2B3352',
    star: '#B7BDF7',
    moon: '#B7BDF7',
    cityFar: '#232B47',
    cityNear: '#171D30',
    windowLit: '#B7BDF7',
    dither: '#2F3A5C',
    accent: '#B7BDF7',
  },
};

export const WALLPAPER_PREVIEW: Record<WallpaperId, string> = {
  'city-night': 'linear-gradient(180deg,#141A2B 0%,#434E78 70%,#1C2237 100%)',
  sunset: 'linear-gradient(180deg,#232A47 0%,#576A8F 75%,#1E2438 100%)',
  matrix: 'linear-gradient(180deg,#0F1420 0%,#243447 70%,#121A28 100%)',
  aurora: 'linear-gradient(180deg,#101627 0%,#2B3352 70%,#171D30 100%)',
};

const Wallpaper: React.FC<{ id: WallpaperId }> = ({ id }) => {
  const p = PALETTES[id];
  const lite = useLiteMode();

  const stars = useMemo(() => {
    const rand = mulberry32(id.length * 7919 + 17);
    const arr: { x: number; y: number; s: number; o: number }[] = [];
    const n = lite ? 24 : id === 'city-night' ? 90 : id === 'aurora' ? 110 : 60;
    for (let i = 0; i < n; i++) {
      const r = rand();
      arr.push({
        x: Math.floor(rand() * 320),
        y: Math.floor(rand() * 110),
        s: r > 0.93 ? 3 : r > 0.72 ? 2 : 1,
        o: 0.25 + rand() * 0.7,
      });
    }
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, lite]);

  // Thin pixel cloud bands.
  const clouds = useMemo(
    () => [
      { x: 24, y: 50, w: 74 },
      { x: 44, y: 54, w: 46 },
      { x: 186, y: 92, w: 92 },
      { x: 212, y: 96, w: 58 },
      { x: 96, y: 118, w: 64 },
    ],
    [],
  );

  const buildings = useMemo(() => {
    const rand = mulberry32(id.length * 1009 + 5);
    const far: { x: number; w: number; h: number }[] = [];
    const near: { x: number; w: number; h: number }[] = [];
    let x = 0;
    while (x < 320) {
      const w = 12 + Math.floor(rand() * 22);
      const h = 30 + Math.floor(rand() * 45);
      far.push({ x, w, h });
      x += w + 2;
    }
    x = 0;
    while (x < 320) {
      const w = 18 + Math.floor(rand() * 26);
      const h = 20 + Math.floor(rand() * 30);
      near.push({ x, w, h });
      x += w + 3;
    }
    return { far, near };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const windows = useMemo(() => {
    const rand = mulberry32(id.length * 313 + 91);
    const arr: { x: number; y: number }[] = [];
    for (const b of buildings.near) {
      const cols = Math.floor(b.w / 5);
      const rows = Math.floor(b.h / 6);
      for (let c = 1; c < cols; c++) {
        for (let r = 1; r < rows; r++) {
          if (rand() > 0.72) arr.push({ x: b.x + c * 5, y: 180 - b.h + r * 6 + 1 });
        }
      }
    }
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, buildings]);

  const dithers = useMemo(() => {
    const arr: { x: number; y: number }[] = [];
    for (let y = 0; y < 18; y++) {
      for (let x = 0; x < 320; x += 4) {
        if ((x + y) % 8 < 4) arr.push({ x: x + ((x + y) % 4), y: 162 + y });
      }
    }
    return arr;
  }, []);

  const defs = (
    <defs>
      <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={p.skyTop} />
        <stop offset="100%" stopColor={p.skyBottom} />
      </linearGradient>
    </defs>
  );

  const core = (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      shapeRendering="crispEdges"
      aria-hidden
    >
      {defs}
      <rect width="320" height="180" fill={`url(#sky-${id})`} />

      {/* stars */}
      {stars.map((st, i) => (
        <rect key={i} x={st.x} y={st.y} width={st.s} height={st.s} fill={p.star} opacity={st.o} />
      ))}

      {/* thin pixel clouds */}
      {clouds.map((c, i) => (
        <g key={`c${i}`}>
          <rect x={c.x} y={c.y} width={c.w} height={2} fill={p.star} opacity={0.07} />
          <rect x={c.x + 8} y={c.y + 2} width={c.w - 20} height={2} fill={p.star} opacity={0.05} />
        </g>
      ))}

      {/* pixel moon with soft glow and subtle craters */}
      <g>
        <circle cx={262} cy={38} r={26} fill={p.moon} opacity={0.05} />
        <circle cx={262} cy={38} r={19} fill={p.moon} opacity={0.07} />
        <rect x={258} y={26} width={8} height={2} fill={p.moon} />
        <rect x={256} y={28} width={12} height={2} fill={p.moon} />
        <rect x={254} y={30} width={16} height={16} fill={p.moon} />
        <rect x={256} y={46} width={12} height={2} fill={p.moon} />
        <rect x={258} y={48} width={8} height={2} fill={p.moon} />
        <rect x={258} y={31} width={3} height={3} fill="#000" opacity={0.12} />
        <rect x={265} y={36} width={4} height={3} fill="#000" opacity={0.12} />
        <rect x={260} y={42} width={2} height={2} fill="#000" opacity={0.1} />
      </g>

      {/* aurora bands */}
      {id === 'aurora' && (
        <>
          <rect x={0} y={40} width={320} height={3} fill={p.accent} opacity={0.25} />
          <rect x={40} y={34} width={200} height={2} fill={p.accent} opacity={0.35} />
          <rect x={120} y={28} width={160} height={2} fill={p.accent} opacity={0.3} />
        </>
      )}

      {/* matrix rain */}
      {id === 'matrix' &&
        Array.from({ length: 26 }).map((_, i) => (
          <rect
            key={i}
            x={i * 12 + 3}
            y={((i * 37) % 90) + 6}
            width={2}
            height={10 + (i % 5) * 8}
            fill={p.accent}
            opacity={0.35}
          />
        ))}

      {/* far city */}
      {buildings.far.map((b, i) => (
        <rect key={`f${i}`} x={b.x} y={180 - b.h - 30} width={b.w} height={b.h + 30} fill={p.cityFar} />
      ))}

      {/* near city */}
      {buildings.near.map((b, i) => (
        <g key={`n${i}`}>
          <rect x={b.x} y={180 - b.h} width={b.w} height={b.h} fill={p.cityNear} />
          <rect x={b.x + 1} y={180 - b.h - 2} width={b.w - 2} height={2} fill={p.cityNear} />
        </g>
      ))}

      {/* lit windows */}
      {windows.map((w, i) => (
        <rect key={`w${i}`} x={w.x} y={w.y} width={2} height={2} fill={p.windowLit} opacity={0.85} />
      ))}

      {/* dither transition */}
      {!lite &&
        dithers.map((d, i) => (
          <rect key={`d${i}`} x={d.x} y={d.y} width={1} height={1} fill={p.dither} opacity={0.28} />
        ))}

      {/* ground */}
      <rect y={170} width={320} height={10} fill={p.cityNear} />
    </svg>
  );

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(180deg, ${p.skyTop} 0%, ${p.skyBottom} 100%)` }}
      />
      <div className="absolute inset-0" style={{ isolation: 'isolate' }}>
        {core}
      </div>
      {/* vignette keeps foreground text legible over busy pixel art */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.35) 100%)',
        }}
      />
    </div>
  );
};

export default Wallpaper;
