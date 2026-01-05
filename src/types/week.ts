/**
 * Local date string in YYYY-MM-DD format (not ISO 8601 timestamp)
 * Represents a date in the device's local timezone
 */
export type ISODate = string;

/**
 * Comparison delta type for stat cards
 */
export type DeltaType = 'increase' | 'decrease' | 'neutral';

/**
 * Stat card data for WeekSummary
 */
export interface StatCard {
  label: string;
  value: number;
  unit: string;
  delta?: number;
  deltaType?: DeltaType;
}

/**
 * Comparison baseline from last 4 weeks average
 */
export interface ComparisonBaseline {
  scheduledHours: number;
  freeHours: number;
  meetingsCount: number;
  stepsCount: number;
}

/**
 * Week summary with title, vibe, stats, and comparison data
 */
export interface WeekSummary {
  weekStart: ISODate;
  title: string;
  vibe: string;
  stats: StatCard[];
  comparisonBaseline: ComparisonBaseline;
}

/**
 * Replay event metadata
 */
export interface ReplayEvent {
  type: 'calendar' | 'health';
  title: string;
  time: string; // Time string like "14:30"
  metadata?: Record<string, unknown>;
}

/**
 * Day replay with events
 */
export interface DayReplay {
  date: ISODate;
  events: ReplayEvent[];
}

/**
 * Week replay with timeline data per day
 */
export interface WeekReplay {
  weekStart: ISODate;
  days: DayReplay[];
}

/**
 * Data source interface for week data
 */
export interface WeekDataSource {
  getWeekSummary(weekStart: ISODate): Promise<WeekSummary>;
  getWeekReplay(weekStart: ISODate): Promise<WeekReplay>;
  getHistory(): Promise<WeekSummary[]>;
}

