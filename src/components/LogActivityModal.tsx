import React, { useState } from 'react';
import { Dumbbell, Flame, Plus, Utensils, X } from 'lucide-react';

interface LogActivityModalProps {
  open: boolean;
  onClose: () => void;
  onLogWorkout: (payload: { name: string; type: string; durationMin: number; calories: number }) => void;
  onLogMeal: (payload: { name: string; mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack'; calories: number }) => void;
}

export const LogActivityModal: React.FC<LogActivityModalProps> = ({
  open,
  onClose,
  onLogWorkout,
  onLogMeal,
}) => {
  const [tab, setTab] = useState<'workout' | 'meal'>('workout');
  const [workoutName, setWorkoutName] = useState('Morning Power Walk');
  const [workoutType, setWorkoutType] = useState('Cardio');
  const [durationMin, setDurationMin] = useState('25');
  const [workoutCals, setWorkoutCals] = useState('180');

  const [mealName, setMealName] = useState('Avocado & Egg Toast');
  const [mealType, setMealType] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Snack'>('Snack');
  const [mealCals, setMealCals] = useState('320');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'workout') {
      onLogWorkout({
        name: workoutName.trim() || 'Quick Workout',
        type: workoutType,
        durationMin: Math.max(5, Number(durationMin) || 20),
        calories: Math.max(20, Number(workoutCals) || 150),
      });
    } else {
      onLogMeal({
        name: mealName.trim() || 'Healthy Meal',
        mealType,
        calories: Math.max(50, Number(mealCals) || 300),
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl border border-violet-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">Log Activity</h3>
            <p className="text-xs text-slate-500">Update your daily health & fitness stats</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 hover:bg-violet-50 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Toggle */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-violet-50/70 p-1">
          <button
            type="button"
            onClick={() => setTab('workout')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all ${
              tab === 'workout'
                ? 'bg-white text-violet-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Dumbbell className="h-3.5 w-3.5" />
            Workout
          </button>
          <button
            type="button"
            onClick={() => setTab('meal')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all ${
              tab === 'meal'
                ? 'bg-white text-rose-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Utensils className="h-3.5 w-3.5" />
            Meal / Calories
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          {tab === 'workout' ? (
            <>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Workout Name
                </label>
                <input
                  type="text"
                  value={workoutName}
                  onChange={(e) => setWorkoutName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-200"
                  required
                />
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Type</label>
                  <select
                    value={workoutType}
                    onChange={(e) => setWorkoutType(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-sm text-slate-800 outline-none focus:border-violet-400"
                  >
                    <option value="Cardio">Cardio</option>
                    <option value="HIIT">HIIT</option>
                    <option value="Strength">Strength</option>
                    <option value="Yoga">Yoga</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Minutes</label>
                  <input
                    type="number"
                    min={5}
                    max={240}
                    value={durationMin}
                    onChange={(e) => setDurationMin(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-violet-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Burned</label>
                  <input
                    type="number"
                    min={10}
                    max={2000}
                    value={workoutCals}
                    onChange={(e) => setWorkoutCals(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-violet-400"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Meal Name</label>
                <input
                  type="text"
                  value={mealName}
                  onChange={(e) => setMealName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-200"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Meal Type
                  </label>
                  <select
                    value={mealType}
                    onChange={(e) =>
                      setMealType(e.target.value as 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack')
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-violet-400"
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                    <option value="Snack">Snack</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Calories (kcal)
                  </label>
                  <input
                    type="number"
                    min={20}
                    max={2500}
                    value={mealCals}
                    onChange={(e) => setMealCals(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-violet-400"
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all hover:brightness-105 active:scale-[0.99]"
          >
            {tab === 'workout' ? <Flame className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{tab === 'workout' ? 'Save Workout' : 'Save Meal'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
