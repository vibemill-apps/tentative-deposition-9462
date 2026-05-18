export interface SwipeDataPoint {
  week: string;
  remaining: number;
  used: number;
  total: number;
}

export interface MealPlan {
  name: string;
  totalSwipes: number;
  remaining: number;
  weeksLeft: number;
  burnRate: number;
  status: 'on-track' | 'warning' | 'critical';
}

export const swipeHistory: SwipeDataPoint[] = [
  { week: 'Jan 14', remaining: 150, used: 0, total: 150 },
  { week: 'Jan 21', remaining: 140, used: 10, total: 150 },
  { week: 'Jan 28', remaining: 128, used: 12, total: 150 },
  { week: 'Feb 4', remaining: 115, used: 13, total: 150 },
  { week: 'Feb 11', remaining: 100, used: 15, total: 150 },
  { week: 'Feb 18', remaining: 88, used: 12, total: 150 },
  { week: 'Feb 25', remaining: 74, used: 14, total: 150 },
  { week: 'Mar 4', remaining: 58, used: 16, total: 150 },
  { week: 'Mar 11', remaining: 45, used: 13, total: 150 },
  { week: 'Mar 18', remaining: 30, used: 15, total: 150 },
  { week: 'Mar 25', remaining: 18, used: 12, total: 150 },
  { week: 'Apr 1', remaining: 8, used: 10, total: 150 },
];

export const mealPlans: MealPlan[] = [
  { name: 'Standard 150', totalSwipes: 150, remaining: 8, weeksLeft: 4, burnRate: 12.5, status: 'critical' },
  { name: 'Value 100', totalSwipes: 100, remaining: 22 remaining: 0, weeksLeft: 4, burnRate: 0, status: 'critical' },
  { name: 'Flex 200', totalSwipes: 200, remaining: 82, weeksLeft: 4, burnRate: 16.5, status: 'on-track' },
];

export const currentWeek = 'Apr 1';
export const lastUpdated = '2025-04-01T14:30:00Z';
export const dataSource = 'Campus Dining Analytics';
