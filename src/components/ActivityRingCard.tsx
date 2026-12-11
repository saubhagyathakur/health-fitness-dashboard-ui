import React from 'react';
import { Droplets, Flame, Footprints, Plus, Activity } from 'lucide-react';

interface ActivityRingCardProps {
  dailyGoalPercent: number;
  moveMinutes: number;
  calories: number;
  steps: number;
  waterGlasses: number;
  waterTarget: number;
  onAddWater: () => void;
}

export const ActivityRingCard: React.FC<ActivityRingCardProps> = ({
  dailyGoalPercent,
  moveMinutes,
  calories,
  steps,
  waterGlasses,
  waterTarget,
  onAddWater,
}) => {
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, dailyGoalPercent));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="soft-card rounded-[24px] p-5">
      <h3 className="text-[16px] font-bold text-slate-900">Activity Ring</h3>

      <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
        {/* Ring Graphic */}
        <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
            <defs>
              <linearGradient id="ringMultiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="35%" stopColor="#EC4899" />
                <stop offset="70%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22C55E" />
              </linearGradient>
            </defs>
            {/* Track */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="#F3F0FF"
              strokeWidth="18"
            />
            {/* Progress Arc */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="url(#ringMultiGrad)"
              strokeWidth="18"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-700 ease-out"
            />
          </svg>

          {/* Inner Center Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="mb-1 flex h-7 w-7 items-center justify-center rounded-full bg-rose-50 text-rose-500">
              <Flame className="h-4 w-4 fill-rose-500/20" />
            </div>
            <span className="text-[24px] font-extrabold leading-none text-slate-900">
              {clamped}%
            </span>
            <span className="mt-1 text-[11px] font-semibold text-slate-500">Daily Goal</span>
          </div>
        </div>

        {/* Side Metrics */}
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-2.5">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50/70 px-3 py-2 sm:bg-transparent sm:p-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
              <Activity className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11.5px] font-medium text-slate-500">Move</p>
              <p className="text-[13.5px] font-bold text-slate-900">{moveMinutes} min</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-slate-50/70 px-3 py-2 sm:bg-transparent sm:p-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
              <Flame className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11.5px] font-medium text-slate-500">Calories</p>
              <p className="text-[13.5px] font-bold text-slate-900">
                {calories.toLocaleString()} kcal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-slate-50/70 px-3 py-2 sm:bg-transparent sm:p-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
              <Footprints className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11.5px] font-medium text-slate-500">Steps</p>
              <p className="text-[13.5px] font-bold text-slate-900">
                {steps.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-2xl bg-slate-50/70 px-3 py-2 sm:bg-transparent sm:p-0">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
                <Droplets className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11.5px] font-medium text-slate-500">Water</p>
                <p className="text-[13.5px] font-bold text-slate-900">
                  {waterGlasses} / {waterTarget} glasses
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onAddWater}
              title="Add 1 glass of water"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-100 text-sky-600 transition-colors hover:bg-sky-200 active:scale-95"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
