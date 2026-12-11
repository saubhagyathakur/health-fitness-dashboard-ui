import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export interface SparklineCardProps {
  title: string;
  value: string;
  unit?: string;
  trendText: string;
  trendDirection?: 'up' | 'down';
  theme: 'purple' | 'rose' | 'amber' | 'emerald';
  icon: React.ReactNode;
  points: number[];
}

const THEME_MAP = {
  purple: {
    cardBg: 'bg-gradient-to-b from-[#f6f3ff] via-[#faf8ff] to-white border-violet-100/80',
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-violet-400/35',
    stroke: '#8B5CF6',
    fillStart: '#A78BFA',
    trendColor: 'text-emerald-600',
  },
  rose: {
    cardBg: 'bg-gradient-to-b from-[#fff2f6] via-[#fff8fa] to-white border-rose-100/80',
    iconBg: 'bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-rose-400/35',
    stroke: '#F43F5E',
    fillStart: '#FB7185',
    trendColor: 'text-emerald-600',
  },
  amber: {
    cardBg: 'bg-gradient-to-b from-[#fff8ec] via-[#fffcf5] to-white border-amber-100/80',
    iconBg: 'bg-gradient-to-br from-amber-400 to-orange-400 text-white shadow-amber-400/35',
    stroke: '#F59E0B',
    fillStart: '#FBBF24',
    trendColor: 'text-emerald-600',
  },
  emerald: {
    cardBg: 'bg-gradient-to-b from-[#effcf5] via-[#f7fef9] to-white border-emerald-100/80',
    iconBg: 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-emerald-400/35',
    stroke: '#10B981',
    fillStart: '#34D399',
    trendColor: 'text-emerald-600',
  },
};

function buildSmoothPath(values: number[], width: number, height: number): { line: string; area: string } {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const padY = 6;
  const usableH = height - padY * 2;
  const stepX = width / Math.max(values.length - 1, 1);

  const coords = values.map((v, i) => ({
    x: i * stepX,
    y: height - padY - ((v - min) / range) * usableH,
  }));

  if (coords.length === 0) return { line: '', area: '' };

  let line = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const midX = (p0.x + p1.x) / 2;
    line += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }

  const area = `${line} L ${width} ${height} L 0 ${height} Z`;
  return { line, area };
}

export const SparklineCard: React.FC<SparklineCardProps> = ({
  title,
  value,
  unit,
  trendText,
  trendDirection = 'up',
  theme,
  icon,
  points,
}) => {
  const style = THEME_MAP[theme];
  const gradId = `spark-${theme}-${title.replace(/\s+/g, '')}`;
  const { line, area } = buildSmoothPath(points, 160, 44);

  return (
    <div
      className={`group relative overflow-hidden rounded-[22px] border p-4 shadow-[0_8px_24px_-12px_rgba(79,64,150,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(79,64,150,0.2)] ${style.cardBg}`}
    >
      <div className="flex items-start justify-between">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-md ${style.iconBg}`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-3">
        <p className="text-[12.5px] font-semibold text-slate-500">{title}</p>
        <div className="mt-0.5 flex items-baseline gap-1">
          <span className="text-[24px] font-extrabold tracking-tight text-slate-900">{value}</span>
          {unit && <span className="text-[14px] font-bold text-slate-700">{unit}</span>}
        </div>
        <p className={`mt-1 flex items-center gap-1 text-[11.5px] font-semibold ${style.trendColor}`}>
          {trendDirection === 'up' ? (
            <ArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" />
          )}
          <span>{trendText}</span>
        </p>
      </div>

      {/* Smooth Area Sparkline */}
      <div className="-mx-4 -mb-4 mt-2">
        <svg viewBox="0 0 160 44" className="h-11 w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={style.fillStart} stopOpacity="0.34" />
              <stop offset="100%" stopColor={style.fillStart} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#${gradId})`} />
          <path
            d={line}
            fill="none"
            stroke={style.stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};
