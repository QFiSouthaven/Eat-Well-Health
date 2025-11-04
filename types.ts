export interface Nutrition {
  calories: number;
  carbs: number;
  protein: number;
  fiber: number;
  sugar: number;
  glycemic_load: number;
}

export interface Recipe {
  recipe_id: string;
  name: string;
  meal_type: string;
  prep_time: string;
  ingredients: string[];
  instructions: string[];
  gi_rating: string;
  hernia_safe: boolean;
  trigger_ingredients: string[];
  nutrition: Nutrition;
  eating_tips: string;
  tags: string[];
}

export interface Meal {
    name: string;
    time: string;
}

export interface MealPlan {
    breakfast: Meal;
    morning_snack: Meal;
    lunch: Meal;
    afternoon_snack: Meal;
    dinner: Meal;
    evening_snack?: Meal;
}

export interface SymptomLog {
    heartburn: boolean;
    reflux: boolean;
    bloating: boolean;
    fatigue: boolean;
}

export interface DailyLog {
    id: string; // ISO date string YYYY-MM-DD
    meals: { time: string; content: string }[];
    bloodGlucose?: number;
    symptoms: SymptomLog;
    energyLevel: number; // 1-10
    mood: number; // 1-10
    sleepQuality: 'poor' | 'fair' | 'good' | 'excellent';
    notes?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
  grounding?: { uri: string; title: string }[];
}