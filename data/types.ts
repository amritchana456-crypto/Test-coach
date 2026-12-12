export type UserRole = "client" | "trainer";
export type WeightUnit = "kg" | "lbs";
export type GoalType = "muscle" | "fat_loss" | "recomp";
export type DietType = "non_veg" | "veg" | "eggetarian" | "vegan";

export interface CoachProfile {
  id: string;
  name: string;
  roleTitle: string;
  location: string;
  timezone: string;
  avatarUrl: string;
  mobileCoverUrl: string;
  desktopHeroUrl: string;
  activeClientsCount: number;
  quietHours: {
    start: string;
    end: string;
    notice: string;
  };
}

export interface ClientSummary {
  id: string;
  name: string;
  city: string;
  country: string;
  timezone: string;
  phone: string;
  goal: GoalType;
  diet: DietType;
  planName: string;
  currentWeightKg: number;
  weightDeltaKg: number;
  streakDays: number;
  checkInDueInDays: number;
  missedWorkouts: number;
  unreadMessages: number;
  avatarInitials: string;
}

export interface WeightPoint {
  dateLabel: string;
  weightKg: number;
  targetKg: number;
}

export interface WorkoutSetItem {
  id: string;
  setNumber: number;
  targetReps: string;
  weightKg: number;
  completed: boolean;
}

export interface MealSwapOption {
  id: string;
  name: string;
  grams: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  calories: number;
}

export interface ClientDashboardData {
  coach: CoachProfile;
  client: ClientSummary;
  todayWorkoutName: string;
  todayWorkoutMinutes: number;
  todayExerciseName: string;
  todaySets: WorkoutSetItem[];
  weightHistory: WeightPoint[];
  nextMealTitle: string;
  nextMealTime: string;
  nextMealOptions: MealSwapOption[];
}

export interface CoachingRepository {
  getClientDashboard(clientId?: string): Promise<ClientDashboardData>;
  getCoachProfile(): Promise<CoachProfile>;
  getClients(): Promise<ClientSummary[]>;
}
