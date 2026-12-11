import React, { useState } from 'react';
import {
  Apple,
  Check,
  Clock,
  Dumbbell,
  Flame,
  Plus,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { GoalItem, MealEntry, NavSection, PlanItem, WorkoutEntry } from '../types/health';
import { ProgressChartCard } from './ProgressChartCard';

interface SecondaryViewsProps {
  section: Exclude<NavSection, 'dashboard'>;
  workouts: WorkoutEntry[];
  meals: MealEntry[];
  goals: GoalItem[];
  planItems: PlanItem[];
  currentWeight: number;
  onTogglePlan: (id: string) => void;
  onOpenLogModal: () => void;
  onUpdateWeight: (w: number) => void;
}

export const SecondaryViews: React.FC<SecondaryViewsProps> = ({
  section,
  workouts,
  meals,
  goals,
  planItems,
  currentWeight,
  onTogglePlan,
  onOpenLogModal,
  onUpdateWeight,
}) => {
  const [unitMetric, setUnitMetric] = useState<'kg' | 'lbs'>('kg');
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [weightInput, setWeightInput] = useState(currentWeight.toFixed(1));

  if (section === 'workouts') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Workouts</h2>
            <p className="text-sm text-slate-500">Your recent training sessions and calories burned</p>
          </div>
          <button
            type="button"
            onClick={onOpenLogModal}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-violet-500/25 hover:brightness-105"
          >
            <Plus className="h-4 w-4" />
            Log Workout
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {workouts.map((w) => (
            <div key={w.id} className="soft-card flex items-center justify-between rounded-2xl p-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{w.name}</h4>
                  <p className="text-xs text-slate-500">
                    {w.type} · {w.date}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-extrabold text-slate-900">{w.calories} kcal</p>
                <p className="text-xs font-semibold text-violet-600">{w.durationMin} min</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'nutrition') {
    const totalCals = meals.reduce((acc, m) => acc + m.calories, 0);
    const totalProtein = meals.reduce((acc, m) => acc + m.protein, 0);
    const totalCarbs = meals.reduce((acc, m) => acc + m.carbs, 0);
    const totalFats = meals.reduce((acc, m) => acc + m.fats, 0);

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Nutrition</h2>
            <p className="text-sm text-slate-500">Daily calorie intake and macronutrient balance</p>
          </div>
          <button
            type="button"
            onClick={onOpenLogModal}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-rose-400/25 hover:brightness-105"
          >
            <Plus className="h-4 w-4" />
            Log Meal
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="soft-card rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-500">Total Calories</p>
            <p className="mt-1 text-xl font-extrabold text-slate-900">{totalCals} kcal</p>
          </div>
          <div className="soft-card rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-500">Protein</p>
            <p className="mt-1 text-xl font-extrabold text-violet-700">{totalProtein}g</p>
          </div>
          <div className="soft-card rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-500">Carbs</p>
            <p className="mt-1 text-xl font-extrabold text-amber-600">{totalCarbs}g</p>
          </div>
          <div className="soft-card rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-500">Healthy Fats</p>
            <p className="mt-1 text-xl font-extrabold text-emerald-600">{totalFats}g</p>
          </div>
        </div>

        <div className="space-y-3">
          {meals.map((m) => (
            <div key={m.id} className="soft-card flex items-center justify-between rounded-2xl p-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                  <Apple className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{m.name}</h4>
                  <p className="text-xs text-slate-500">
                    {m.mealType} · {m.time}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-extrabold text-slate-900">{m.calories} kcal</p>
                <p className="text-[11px] text-slate-500">
                  P {m.protein}g · C {m.carbs}g · F {m.fats}g
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'progress') {
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Progress</h2>
          <p className="text-sm text-slate-500">Track weight trends and update your latest check-in</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ProgressChartCard currentWeight={currentWeight} />
          </div>
          <div className="soft-card rounded-[24px] p-5">
            <h3 className="text-base font-bold text-slate-900">Update Weight</h3>
            <p className="mt-1 text-xs text-slate-500">
              Current recorded weight: <span className="font-bold text-violet-700">{currentWeight.toFixed(1)} kg</span>
            </p>
            <div className="mt-4 flex gap-2">
              <input
                type="number"
                step="0.1"
                min="35"
                max="200"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 outline-none focus:border-violet-400"
              />
              <button
                type="button"
                onClick={() => {
                  const parsed = parseFloat(weightInput);
                  if (!Number.isNaN(parsed) && parsed >= 35 && parsed <= 200) {
                    onUpdateWeight(parsed);
                  }
                }}
                className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'goals') {
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Your Goals</h2>
          <p className="text-sm text-slate-500">Stay consistent with your weekly and monthly targets</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {goals.map((g) => (
            <div key={g.id} className="soft-card rounded-[24px] p-5">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <Target className="h-5 w-5" />
                </span>
                <span className="text-sm font-extrabold text-violet-700">{g.progress}%</span>
              </div>
              <h4 className="mt-3 text-base font-bold text-slate-900">{g.title}</h4>
              <p className="mt-1 text-xs text-slate-500">
                {g.currentLabel} · {g.targetLabel}
              </p>
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
                  style={{ width: `${g.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'plans') {
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Today&apos;s Plan</h2>
          <p className="text-sm text-slate-500">Check off your scheduled workouts, meals, and habits</p>
        </div>
        <div className="soft-card divide-y divide-slate-100 rounded-[24px] p-2">
          {planItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onTogglePlan(item.id)}
              className="flex w-full items-center justify-between rounded-2xl p-3.5 text-left transition-colors hover:bg-violet-50/50"
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
                    item.completed
                      ? 'border-violet-600 bg-violet-600 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {item.completed && <Check className="h-3.5 w-3.5" />}
                </span>
                <div>
                  <p
                    className={`text-sm font-bold ${
                      item.completed ? 'text-slate-400 line-through' : 'text-slate-800'
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="h-3 w-3" />
                    {item.time}
                  </p>
                </div>
              </div>
              {item.calories && (
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
                  {item.calories} kcal
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'insights') {
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Smart Insights</h2>
          <p className="text-sm text-slate-500">Personalized patterns from your recent activity</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="soft-card rounded-[24px] p-5">
            <div className="flex items-center gap-2.5 text-violet-600">
              <TrendingUp className="h-5 w-5" />
              <h4 className="font-bold text-slate-900">Consistency Streak</h4>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your active minutes increased by <span className="font-bold text-emerald-600">+28%</span> this week. Morning workouts between 7:00–8:30 AM have your highest completion rate (92%).
            </p>
          </div>
          <div className="soft-card rounded-[24px] p-5">
            <div className="flex items-center gap-2.5 text-amber-500">
              <Flame className="h-5 w-5" />
              <h4 className="font-bold text-slate-900">Recovery & Hydration</h4>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Drinking 8 glasses of water on HIIT days correlates with a 15% faster recovery score and steadier evening energy.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Settings</h2>
        <p className="text-sm text-slate-500">Customize units, reminders, and dashboard preferences</p>
      </div>
      <div className="soft-card space-y-4 rounded-[24px] p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-slate-900">Measurement Units</p>
            <p className="text-xs text-slate-500">Choose how weight and distance are displayed</p>
          </div>
          <div className="flex rounded-full bg-violet-50 p-1">
            {(['kg', 'lbs'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnitMetric(u)}
                className={`rounded-full px-4 py-1 text-xs font-bold uppercase ${
                  unitMetric === u ? 'bg-violet-600 text-white' : 'text-slate-600'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-violet-600" />
            <div>
              <p className="font-bold text-slate-900">Daily Hydration & Activity Nudges</p>
              <p className="text-xs text-slate-500">Gentle reminders when you are close to a goal</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRemindersEnabled((v) => !v)}
            className={`h-6 w-11 rounded-full p-0.5 transition-colors ${
              remindersEnabled ? 'bg-violet-600' : 'bg-slate-300'
            }`}
            aria-label="Toggle reminders"
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                remindersEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
