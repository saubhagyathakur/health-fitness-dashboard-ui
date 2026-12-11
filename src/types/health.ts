export type NavSection =
  | 'dashboard'
  | 'workouts'
  | 'nutrition'
  | 'progress'
  | 'goals'
  | 'plans'
  | 'insights'
  | 'settings';

export interface PlanItem {
  id: string;
  title: string;
  category: 'workout' | 'nutrition' | 'hydration' | 'cardio';
  completed: boolean;
  time: string;
  calories?: number;
}

export interface GoalItem {
  id: string;
  title: string;
  progress: number; // 0 - 100
  currentLabel: string;
  targetLabel: string;
  theme: 'purple' | 'blue' | 'emerald';
  icon: 'target' | 'flame' | 'droplet';
}

export interface WeightPoint {
  label: string;
  weight: number;
}

export interface RecommendationItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  tag: string;
  artType: 'workouts' | 'recipes' | 'sleep' | 'stress' | 'active';
  tips: string[];
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  unread: boolean;
}

export interface WorkoutEntry {
  id: string;
  name: string;
  type: string;
  durationMin: number;
  calories: number;
  date: string;
  intensity: 'Low' | 'Moderate' | 'High';
}

export interface MealEntry {
  id: string;
  name: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  time: string;
}
