import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Droplets,
  Dumbbell,
  Flame,
  Footprints,
  HeartPulse,
  Plus,
  Scale,
  Target,
  Utensils,
  X,
} from 'lucide-react';
import { ActivityRingCard } from './components/ActivityRingCard';
import { HeroIllustration, RecommendationArt } from './components/Illustrations';
import { LogActivityModal } from './components/LogActivityModal';
import { ProgressChartCard } from './components/ProgressChartCard';
import { SecondaryViews } from './components/SecondaryViews';
import { Sidebar } from './components/Sidebar';
import { SparklineCard } from './components/SparklineCard';
import { TopBar } from './components/TopBar';
import {
  INITIAL_GOALS,
  INITIAL_MEALS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PLAN_ITEMS,
  INITIAL_WORKOUTS,
  RECOMMENDATIONS,
} from './data/initialData';
import type {
  MealEntry,
  NavSection,
  NotificationItem,
  PlanItem,
  RecommendationItem,
  WorkoutEntry,
} from './types/health';

const GOAL_BAR_THEMES = {
  purple: {
    iconBg: 'bg-rose-50 text-rose-500',
    bar: 'from-violet-600 to-purple-400',
  },
  blue: {
    iconBg: 'bg-amber-50 text-amber-500',
    bar: 'from-sky-500 to-blue-400',
  },
  emerald: {
    iconBg: 'bg-sky-50 text-sky-500',
    bar: 'from-emerald-500 to-green-400',
  },
};

function getPlanIcon(category: PlanItem['category']) {
  switch (category) {
    case 'workout':
      return { icon: <Dumbbell className="h-4 w-4 text-violet-600" />, bg: 'bg-violet-100/80' };
    case 'nutrition':
      return { icon: <Utensils className="h-4 w-4 text-amber-600" />, bg: 'bg-amber-100/80' };
    case 'hydration':
      return { icon: <Droplets className="h-4 w-4 text-sky-500" />, bg: 'bg-sky-100/80' };
    case 'cardio':
      return { icon: <Footprints className="h-4 w-4 text-purple-600" />, bg: 'bg-purple-100/80' };
  }
}

export function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [workoutCount, setWorkoutCount] = useState(12);
  const [caloriesBurned, setCaloriesBurned] = useState(1840);
  const [activeMinutes, setActiveMinutes] = useState(320);
  const [currentWeight, setCurrentWeight] = useState(72.4);
  const [steps] = useState(8420);
  const [waterGlasses, setWaterGlasses] = useState(6);
  const waterTarget = 8;

  const [planItems, setPlanItems] = useState<PlanItem[]>(INITIAL_PLAN_ITEMS);
  const [goals] = useState(INITIAL_GOALS);
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>(INITIAL_WORKOUTS);
  const [meals, setMeals] = useState<MealEntry[]>(INITIAL_MEALS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [logModalOpen, setLogModalOpen] = useState(false);
  const [selectedRec, setSelectedRec] = useState<RecommendationItem | null>(null);

  const dailyGoalPercent = useMemo(() => {
    const base = 72;
    const completedBonus = Math.max(0, planItems.filter((p) => p.completed).length - 1) * 6;
    const waterBonus = Math.max(0, waterGlasses - 6) * 2;
    return Math.min(100, base + completedBonus + waterBonus);
  }, [planItems, waterGlasses]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { label: string; category: string; section: NavSection }[] = [];

    workouts.forEach((w) => {
      if (w.name.toLowerCase().includes(q) || w.type.toLowerCase().includes(q)) {
        results.push({ label: w.name, category: 'Workout', section: 'workouts' });
      }
    });
    meals.forEach((m) => {
      if (m.name.toLowerCase().includes(q) || m.mealType.toLowerCase().includes(q)) {
        results.push({ label: m.name, category: 'Meal', section: 'nutrition' });
      }
    });
    RECOMMENDATIONS.forEach((r) => {
      if (r.title.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q)) {
        results.push({ label: r.title, category: 'Tip', section: 'dashboard' });
      }
    });

    return results.slice(0, 6);
  }, [searchQuery, workouts, meals]);

  const handleTogglePlan = (id: string) => {
    setPlanItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleAddWater = () => {
    setWaterGlasses((prev) => {
      const next = Math.min(waterTarget, prev + 1);
      if (next === waterTarget) {
        setPlanItems((items) =>
          items.map((p) => (p.category === 'hydration' ? { ...p, completed: true } : p))
        );
      }
      return next;
    });
  };

  const handleLogWorkout = (payload: {
    name: string;
    type: string;
    durationMin: number;
    calories: number;
  }) => {
    const newEntry: WorkoutEntry = {
      id: `w-${Date.now()}`,
      name: payload.name,
      type: payload.type,
      durationMin: payload.durationMin,
      calories: payload.calories,
      date: 'Just now',
      intensity: payload.calories > 250 ? 'High' : 'Moderate',
    };
    setWorkouts((prev) => [newEntry, ...prev]);
    setWorkoutCount((c) => c + 1);
    setActiveMinutes((m) => m + payload.durationMin);
    setCaloriesBurned((c) => c + payload.calories);
  };

  const handleLogMeal = (payload: {
    name: string;
    mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    calories: number;
  }) => {
    const newMeal: MealEntry = {
      id: `m-${Date.now()}`,
      name: payload.name,
      mealType: payload.mealType,
      calories: payload.calories,
      protein: Math.round((payload.calories * 0.25) / 4),
      carbs: Math.round((payload.calories * 0.45) / 4),
      fats: Math.round((payload.calories * 0.3) / 9),
      time: 'Just now',
    };
    setMeals((prev) => [newMeal, ...prev]);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="min-h-screen px-3 py-4 sm:px-5 lg:px-7 lg:py-6">
      <div className="mx-auto flex max-w-[1380px] gap-5">
        {/* Left Navigation Sidebar */}
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          onGetStarted={() => setLogModalOpen(true)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        {/* Main Workspace Container */}
        <div className="glass-panel flex-1 rounded-[32px] p-4 sm:p-6 lg:p-7">
          <TopBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onNavigate={setActiveSection}
            searchResults={searchResults}
          />

          <main className="mt-5">
            {activeSection !== 'dashboard' ? (
              <SecondaryViews
                section={activeSection}
                workouts={workouts}
                meals={meals}
                goals={goals}
                planItems={planItems}
                currentWeight={currentWeight}
                onTogglePlan={handleTogglePlan}
                onOpenLogModal={() => setLogModalOpen(true)}
                onUpdateWeight={setCurrentWeight}
              />
            ) : (
              <div className="space-y-5">
                {/* Hero Banner */}
                <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#efeaff] via-[#f7effe] to-[#fdeef6] p-6 sm:p-7 border border-white shadow-[0_10px_30px_-14px_rgba(109,40,217,0.18)]">
                  <div className="relative z-10 max-w-[300px] lg:max-w-md">
                    <h1 className="text-[28px] font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-[34px]">
                      Your Health &amp;
                      <br />
                      Fitness Hub
                    </h1>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600 sm:text-[14px]">
                      Track your workouts, meals, habits and progress — all in one place.
                    </p>
                    <button
                      type="button"
                      onClick={() => setLogModalOpen(true)}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-500 px-5 py-2.5 text-[13.5px] font-bold text-white shadow-lg shadow-violet-500/30 transition-all hover:brightness-105 active:scale-[0.98]"
                    >
                      <span>Log Activity</span>
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Decorative 3D-style Hero Illustration */}
                  <div className="pointer-events-none mt-4 h-40 w-full sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 sm:top-0 sm:h-full sm:w-[48%] lg:w-[54%]">
                    <HeroIllustration className="h-full w-full object-contain object-right" />
                  </div>
                </section>

                {/* 4 KPI Summary Cards */}
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <SparklineCard
                    title="Workouts"
                    value={String(workoutCount)}
                    trendText="+50% this month"
                    theme="purple"
                    icon={<Dumbbell className="h-4 w-4" />}
                    points={[4, 6, 5, 8, 7, 10, workoutCount]}
                  />
                  <SparklineCard
                    title="Calories"
                    value={caloriesBurned.toLocaleString()}
                    unit="kcal"
                    trendText="92% of goal"
                    theme="rose"
                    icon={<Utensils className="h-4 w-4" />}
                    points={[1250, 1480, 1390, 1620, 1550, 1740, caloriesBurned]}
                  />
                  <SparklineCard
                    title="Active Minutes"
                    value={String(activeMinutes)}
                    trendText="+28% this week"
                    theme="amber"
                    icon={<HeartPulse className="h-4 w-4" />}
                    points={[180, 210, 200, 250, 275, 290, activeMinutes]}
                  />
                  <SparklineCard
                    title="Weight"
                    value={currentWeight.toFixed(1)}
                    unit="kg"
                    trendText="-1.8 kg this month"
                    trendDirection="down"
                    theme="emerald"
                    icon={<Scale className="h-4 w-4" />}
                    points={[74.2, 73.9, 73.5, 73.1, 72.8, 72.6, currentWeight]}
                  />
                </section>

                {/* Middle Grid: Today's Plan + Activity Ring */}
                <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  {/* Today's Plan */}
                  <div className="soft-card rounded-[24px] p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[16px] font-bold text-slate-900">Today&apos;s Plan</h3>
                      <button
                        type="button"
                        onClick={() => setActiveSection('plans')}
                        className="inline-flex items-center gap-1 rounded-full border border-violet-100 bg-violet-50/60 px-3 py-1 text-[11.5px] font-semibold text-slate-700 transition-colors hover:bg-violet-100"
                      >
                        <span>View All</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="mt-4 divide-y divide-slate-100">
                      {planItems.map((item) => {
                        const badge = getPlanIcon(item.category);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleTogglePlan(item.id)}
                            className="flex w-full items-center gap-3.5 py-2.5 text-left transition-colors hover:bg-violet-50/40 rounded-xl px-1.5"
                          >
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                                item.completed
                                  ? 'border-violet-600 bg-violet-600 text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {item.completed && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>

                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${badge.bg}`}
                            >
                              {badge.icon}
                            </span>

                            <span
                              className={`flex-1 text-[13.5px] font-semibold ${
                                item.completed ? 'text-slate-500 line-through' : 'text-slate-800'
                              }`}
                            >
                              {item.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Activity Ring */}
                  <ActivityRingCard
                    dailyGoalPercent={dailyGoalPercent}
                    moveMinutes={activeMinutes}
                    calories={caloriesBurned}
                    steps={steps}
                    waterGlasses={waterGlasses}
                    waterTarget={waterTarget}
                    onAddWater={handleAddWater}
                  />
                </section>

                {/* Lower Grid: Progress + Your Goals */}
                <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <ProgressChartCard currentWeight={currentWeight} />

                  {/* Your Goals */}
                  <div className="soft-card rounded-[24px] p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[16px] font-bold text-slate-900">Your Goals</h3>
                      <button
                        type="button"
                        onClick={() => setActiveSection('goals')}
                        className="inline-flex items-center gap-1 rounded-full border border-violet-100 bg-violet-50/60 px-3 py-1 text-[11.5px] font-semibold text-slate-700 transition-colors hover:bg-violet-100"
                      >
                        <span>See All</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="mt-4 space-y-4">
                      {goals.map((goal) => {
                        const style = GOAL_BAR_THEMES[goal.theme];
                        return (
                          <div key={goal.id} className="flex items-center gap-3.5">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${style.iconBg}`}
                            >
                              {goal.icon === 'target' && <Target className="h-4 w-4" />}
                              {goal.icon === 'flame' && <Flame className="h-4 w-4" />}
                              {goal.icon === 'droplet' && <Droplets className="h-4 w-4" />}
                            </span>

                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <span className="text-[13.5px] font-bold text-slate-800">
                                  {goal.title}
                                </span>
                                <span className="text-[13px] font-bold text-slate-700">
                                  {goal.progress}%
                                </span>
                              </div>
                              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                                <div
                                  className={`h-full rounded-full bg-gradient-to-r ${style.bar} transition-all duration-500`}
                                  style={{ width: `${goal.progress}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* Recommended for You */}
                <section className="soft-card rounded-[24px] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[16px] font-bold text-slate-900">Recommended for You</h3>
                    <button
                      type="button"
                      onClick={() => setActiveSection('insights')}
                      className="inline-flex items-center gap-1 rounded-full border border-violet-100 bg-violet-50/60 px-3 py-1 text-[11.5px] font-semibold text-slate-700 transition-colors hover:bg-violet-100"
                    >
                      <span>See All</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
                    {RECOMMENDATIONS.map((rec) => (
                      <button
                        key={rec.id}
                        type="button"
                        onClick={() => setSelectedRec(rec)}
                        className="group flex flex-col justify-between rounded-2xl border border-violet-100/70 bg-white p-3 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md"
                      >
                        <div>
                          <div className="h-24 w-full overflow-hidden rounded-xl">
                            <RecommendationArt type={rec.artType} />
                          </div>
                          <h4 className="mt-2.5 text-[13.5px] font-bold text-slate-900">
                            {rec.title}
                          </h4>
                          <p className="mt-0.5 text-[11.5px] leading-snug text-slate-500">
                            {rec.subtitle}
                          </p>
                        </div>
                        <div className="mt-2.5 flex justify-end">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition-colors group-hover:bg-violet-50 group-hover:text-violet-600">
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Log Activity Modal */}
      <LogActivityModal
        open={logModalOpen}
        onClose={() => setLogModalOpen(false)}
        onLogWorkout={handleLogWorkout}
        onLogMeal={handleLogMeal}
      />

      {/* Recommendation Detail Modal */}
      {selectedRec && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl border border-violet-100">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-block rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-bold text-violet-700">
                  {selectedRec.tag} · {selectedRec.duration}
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                  {selectedRec.title}
                </h3>
                <p className="text-xs text-slate-500">{selectedRec.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRec(null)}
                className="rounded-full p-2 text-slate-400 hover:bg-violet-50 hover:text-slate-700"
                aria-label="Close recommendation"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 h-36 w-full overflow-hidden rounded-2xl">
              <RecommendationArt type={selectedRec.artType} />
            </div>

            <ul className="mt-4 space-y-2.5">
              {selectedRec.tips.map((tip, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl bg-violet-50/60 p-3 text-xs leading-relaxed text-slate-700"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet-600 text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setSelectedRec(null)}
              className="mt-5 w-full rounded-full bg-gradient-to-r from-violet-600 to-purple-500 py-2.5 text-xs font-bold text-white shadow-md shadow-violet-500/25 hover:brightness-105"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
