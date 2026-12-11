import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WEIGHT_SERIES } from '../data/initialData';

interface ProgressChartCardProps {
  currentWeight: number;
}

type RangeKey = keyof typeof WEIGHT_SERIES;

export const ProgressChartCard: React.FC<ProgressChartCardProps> = ({ currentWeight }) => {
  const [range, setRange] = useState<RangeKey>('This Month');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const rawPoints = WEIGHT_SERIES[range];
  const points = rawPoints.map((pt, idx) =>
    idx === rawPoints.length - 1 ? { ...pt, weight: currentWeight } : pt
  );

  const weights = points.map((p) => p.weight);
  const minW = Math.floor(Math.min(...weights) - 1);
  const maxW = Math.ceil(Math.max(...weights) + 0.8);
  const span = maxW - minW || 1;

  const svgW = 360;
  const svgH = 150;
  const padL = 36;
  const padR = 24;
  const padT = 26;
  const padB = 28;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const coords = points.map((p, i) => ({
    ...p,
    x: padL + (i / Math.max(points.length - 1, 1)) * plotW,
    y: padT + ((maxW - p.weight) / span) * plotH,
  }));

  let linePath = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const midX = (p0.x + p1.x) / 2;
    linePath += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${padT + plotH} L ${coords[0].x} ${padT + plotH} Z`;

  const yTicks = [maxW, maxW - span * 0.33, maxW - span * 0.66, minW];
  const activeIdx = hoveredIdx !== null ? hoveredIdx : coords.length - 1;
  const activePoint = coords[activeIdx];

  return (
    <div className="soft-card rounded-[24px] p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-[16px] font-bold text-slate-900">Progress</h3>

        <div className="relative">
          <select
            value={range}
            onChange={(e) => {
              setRange(e.target.value as RangeKey);
              setHoveredIdx(null);
            }}
            aria-label="Select progress timeframe"
            className="appearance-none rounded-full border border-violet-100 bg-violet-50/60 py-1.5 pl-3.5 pr-8 text-[12px] font-semibold text-slate-700 outline-none transition-colors hover:bg-violet-100/70 focus:ring-2 focus:ring-violet-300"
          >
            <option value="This Month">This Month</option>
            <option value="3 Months">3 Months</option>
            <option value="This Year">This Year</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
        </div>
      </div>

      <div className="mt-3">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-44 w-full overflow-visible">
          <defs>
            <linearGradient id="weightAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines & Y-Axis Labels */}
          {yTicks.map((tick, idx) => {
            const y = padT + ((maxW - tick) / span) * plotH;
            return (
              <g key={idx}>
                <line
                  x1={padL}
                  y1={y}
                  x2={svgW - padR}
                  y2={y}
                  stroke="#EDE9FE"
                  strokeWidth="1"
                />
                <text
                  x={padL - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-slate-400 text-[10px] font-medium"
                >
                  {tick.toFixed(0)} kg
                </text>
              </g>
            );
          })}

          {/* Area & Line */}
          <path d={areaPath} fill="url(#weightAreaGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="#7C3AED"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Data Points & X-Axis Labels */}
          {coords.map((pt, idx) => {
            const isActive = idx === activeIdx;
            return (
              <g
                key={pt.label}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 5.5 : 4}
                  fill="#FFFFFF"
                  stroke="#7C3AED"
                  strokeWidth={isActive ? 3 : 2.5}
                />
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                <text
                  x={pt.x}
                  y={svgH - 6}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10.5px] font-medium"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}

          {/* Active Tooltip Pill */}
          {activePoint && (
            <g transform={`translate(${Math.min(Math.max(activePoint.x - 28, padL), svgW - 68)}, ${activePoint.y - 30})`}>
              <rect width="58" height="22" rx="8" fill="#7C3AED" />
              <text
                x="29"
                y="14.5"
                textAnchor="middle"
                className="fill-white text-[10.5px] font-bold"
              >
                {activePoint.weight.toFixed(1)} kg
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
