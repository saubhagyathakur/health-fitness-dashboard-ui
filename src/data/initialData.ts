import type {
  GoalItem,
  MealEntry,
  NotificationItem,
  PlanItem,
  RecommendationItem,
  WeightPoint,
  WorkoutEntry,
} from '../types/health';

export const INITIAL_PLAN_ITEMS: PlanItem[] = [
  {
    id: 'plan-1',
    title: '30 min HIIT Workout',
    category: 'workout',
    completed: true,
    time: '07:30 AM',
    calories: 320,
  },
  {
    id: 'plan-2',
    title: 'High-Protein Lunch',
    category: 'nutrition',
    completed: false,
    time: '01:00 PM',
    calories: 540,
  },
  {
    id: 'plan-3',
    title: 'Drink 8 Glasses of Water',
    category: 'hydration',
    completed: false,
    time: 'All Day',
  },
  {
    id: 'plan-4',
    title: 'Evening Walk (20 min)',
    category: 'cardio',
    completed: false,
    time: '06:30 PM',
    calories: 110,
  },
];

export const INITIAL_GOALS: GoalItem[] = [
  {
    id: 'goal-1',
    title: 'Lose 5 kg',
    progress: 60,
    currentLabel: '3.0 kg lost',
    targetLabel: '5.0 kg target',
    theme: 'purple',
    icon: 'target',
  },
  {
    id: 'goal-2',
    title: 'Workout 4 days/week',
    progress: 75,
    currentLabel: '3 days done',
    targetLabel: '4 days goal',
    theme: 'blue',
    icon: 'flame',
  },
  {
    id: 'goal-3',
    title: 'Drink more water',
    progress: 88,
    currentLabel: '7 / 8 avg',
    targetLabel: '8 glasses/day',
    theme: 'emerald',
    icon: 'droplet',
  },
];

export const WEIGHT_SERIES: Record<'This Month' | '3 Months' | 'This Year', WeightPoint[]> = {
  'This Month': [
    { label: 'Week 1', weight: 73.4 },
    { label: 'Week 2', weight: 72.9 },
    { label: 'Week 3', weight: 72.6 },
    { label: 'Week 4', weight: 72.4 },
  ],
  '3 Months': [
    { label: 'Oct', weight: 75.2 },
    { label: 'Nov', weight: 74.1 },
    { label: 'Dec W1', weight: 73.4 },
    { label: 'Dec W4', weight: 72.4 },
  ],
  'This Year': [
    { label: 'Q1', weight: 77.0 },
    { label: 'Q2', weight: 75.8 },
    { label: 'Q3', weight: 74.0 },
    { label: 'Q4', weight: 72.4 },
  ],
};

export const RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'rec-1',
    title: 'Home Workouts',
    subtitle: 'Quick and effective routines',
    duration: '20–30 min',
    tag: 'Strength & HIIT',
    artType: 'workouts',
    tips: [
      'Start with a 3-minute dynamic mobility warm-up.',
      'Perform 4 rounds of 40s work / 20s rest bodyweight circuits.',
      'Focus on controlled form for squats, push-ups, and planks.',
    ],
  },
  {
    id: 'rec-2',
    title: 'Healthy Recipes',
    subtitle: 'Simple, nutritious meal ideas',
    duration: '15 min prep',
    tag: 'High Protein',
    artType: 'recipes',
    tips: [
      'Grilled chicken & quinoa power bowl with avocado and greens.',
      'Greek yogurt parfait with mixed berries and chia seeds.',
      'Baked salmon with roasted sweet potato and steamed broccoli.',
    ],
  },
  {
    id: 'rec-3',
    title: 'Better Sleep',
    subtitle: 'Tips for deeper, restful sleep',
    duration: '7–8 hrs goal',
    tag: 'Recovery',
    artType: 'sleep',
    tips: [
      'Keep your bedroom cool (18–20°C) and dim lights 45 min before bed.',
      'Avoid caffeine after 2:00 PM for deeper REM cycles.',
      'Maintain a consistent wake-up time even on weekends.',
    ],
  },
  {
    id: 'rec-4',
    title: 'Stress Relief',
    subtitle: 'Easy meditation and breathing',
    duration: '10 min',
    tag: 'Mindfulness',
    artType: 'stress',
    tips: [
      'Try 4-7-8 box breathing for 5 minutes after work.',
      'Take a screen-free 10-minute outdoor sunlight break.',
      'Do a quick progressive muscle relaxation before sleep.',
    ],
  },
  {
    id: 'rec-5',
    title: 'Get More Active',
    subtitle: 'Build a daily movement habit',
    duration: '8,500+ steps',
    tag: 'Daily Habit',
    artType: 'active',
    tips: [
      'Take a brisk 10-minute walk after lunch to aid digestion.',
      'Use stairs instead of elevators for quick vertical bursts.',
      'Set a gentle 50-minute stretch reminder while at your desk.',
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'You reached 72% of your daily activity goal!',
    time: '12m ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Hydration reminder: 2 more glasses to hit 8/8 today.',
    time: '1h ago',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'New weekly weight milestone: 72.4 kg (-1.8 kg this month).',
    time: 'Yesterday',
    unread: false,
  },
];

export const INITIAL_WORKOUTS: WorkoutEntry[] = [
  {
    id: 'w-1',
    name: '30 min HIIT Workout',
    type: 'HIIT',
    durationMin: 30,
    calories: 320,
    date: 'Today, 07:30 AM',
    intensity: 'High',
  },
  {
    id: 'w-2',
    name: 'Upper Body Strength',
    type: 'Strength',
    durationMin: 45,
    calories: 290,
    date: 'Yesterday',
    intensity: 'Moderate',
  },
  {
    id: 'w-3',
    name: 'Morning Tempo Run',
    type: 'Cardio',
    durationMin: 35,
    calories: 360,
    date: '2 days ago',
    intensity: 'High',
  },
  {
    id: 'w-4',
    name: 'Core & Mobility Flow',
    type: 'Yoga / Mobility',
    durationMin: 25,
    calories: 140,
    date: '3 days ago',
    intensity: 'Low',
  },
];

export const INITIAL_MEALS: MealEntry[] = [
  {
    id: 'm-1',
    name: 'Berry Protein Oatmeal & Chia',
    mealType: 'Breakfast',
    calories: 420,
    protein: 28,
    carbs: 52,
    fats: 11,
    time: '08:15 AM',
  },
  {
    id: 'm-2',
    name: 'Grilled Chicken Quinoa Bowl',
    mealType: 'Lunch',
    calories: 590,
    protein: 46,
    carbs: 48,
    fats: 18,
    time: '01:05 PM',
  },
  {
    id: 'm-3',
    name: 'Greek Yogurt & Almonds',
    mealType: 'Snack',
    calories: 240,
    protein: 18,
    carbs: 14,
    fats: 12,
    time: '04:30 PM',
  },
  {
    id: 'm-4',
    name: 'Herb Salmon & Roasted Veggies',
    mealType: 'Dinner',
    calories: 590,
    protein: 44,
    carbs: 32,
    fats: 26,
    time: '07:45 PM',
  },
];
