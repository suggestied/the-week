import { WeekDataSource, WeekSummary, WeekReplay, DayReplay, ReplayEvent, ISODate } from '@/src/types/week';
import { computeWeekSummary } from '@/src/lib/compute/computeWeekSummary';
import { addDays } from '@/src/lib/dates';

/**
 * Mock week data source with hardcoded realistic data
 */
export class MockWeekSource implements WeekDataSource {
  private mockReplays: Map<string, WeekReplay> = new Map();
  private summaries: WeekSummary[] = [];

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Generate 4 weeks of mock data
    const today = new Date();
    const currentWeekStart = this.getWeekStart(today);
    
    // Generate data for current week and 3 past weeks
    for (let i = 3; i >= 0; i--) {
      const weekStart = this.subtractWeeks(currentWeekStart, i);
      const replay = this.generateMockReplay(weekStart, i);
      this.mockReplays.set(weekStart, replay);
    }

    // Generate summaries (will be computed)
    this.generateSummaries();
  }

  private getWeekStart(date: Date): ISODate {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    d.setDate(diff);
    d.setHours(0, 0, 0, 0);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const dayStr = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  }

  private subtractWeeks(weekStart: ISODate, weeks: number): ISODate {
    const [year, month, day] = weekStart.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    date.setDate(date.getDate() - weeks * 7);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  private generateMockReplay(weekStart: ISODate, weekIndex: number): WeekReplay {
    const days: DayReplay[] = [];
    
    // Vary data by week index to create interesting patterns
    const baseMeetings = 12 + weekIndex * 2;
    const baseSteps = 35000 + weekIndex * 5000;

    for (let i = 0; i < 7; i++) {
      const date = addDays(weekStart, i);
      const events: ReplayEvent[] = [];

      // Monday-Friday: more activity
      const isWeekday = i < 5;
      
      if (isWeekday) {
        // Morning meetings
        if (Math.random() > 0.3) {
          events.push({
            type: 'calendar',
            title: `Team Standup`,
            time: '09:00',
            metadata: { duration: 0.5 },
          });
        }

        // Mid-day meetings (varies by week)
        if (Math.random() > (0.6 - weekIndex * 0.1)) {
          events.push({
            type: 'calendar',
            title: `Project Review Meeting`,
            time: '14:00',
            metadata: { duration: 1 },
          });
        }

        // Afternoon calls
        if (Math.random() > 0.5) {
          events.push({
            type: 'calendar',
            title: `1:1 Call`,
            time: '16:30',
            metadata: { duration: 0.5 },
          });
        }

        // Health data - steps (more on some days)
        const dailySteps = Math.floor(baseSteps / 7) + Math.floor(Math.random() * 3000);
        events.push({
          type: 'health',
          title: 'Walking',
          time: '12:00',
          metadata: { steps: dailySteps },
        });

        // Exercise on some days
        if (Math.random() > 0.6) {
          events.push({
            type: 'health',
            title: 'Workout',
            time: '07:00',
            metadata: { duration: 45, type: 'strength' },
          });
        }
      } else {
        // Weekend: lighter activity
        if (Math.random() > 0.7) {
          events.push({
            type: 'calendar',
            title: `Weekend Activity`,
            time: '10:00',
            metadata: { duration: 2 },
          });
        }

        // Weekend steps
        const dailySteps = Math.floor(baseSteps / 7 * 0.7) + Math.floor(Math.random() * 2000);
        events.push({
          type: 'health',
          title: 'Walking',
          time: '14:00',
          metadata: { steps: dailySteps },
        });
      }

      // Sort events by time
      events.sort((a, b) => a.time.localeCompare(b.time));

      days.push({ date, events });
    }

    return { weekStart, days };
  }

  private generateSummaries() {
    const weekStarts = Array.from(this.mockReplays.keys()).sort();
    const summaries: WeekSummary[] = [];

    for (const weekStart of weekStarts) {
      const replay = this.mockReplays.get(weekStart);
      if (!replay) continue;

      // Get all previous weeks for baseline calculation
      const previousWeeks = summaries.filter(s => s.weekStart < weekStart);
      const summary = computeWeekSummary(replay, previousWeeks);
      summaries.push(summary);
    }

    this.summaries = summaries;
  }

  async getWeekSummary(weekStart: ISODate): Promise<WeekSummary> {
    const summary = this.summaries.find(s => s.weekStart === weekStart);
    if (summary) {
      return summary;
    }

    // If not found, compute it
    const replay = await this.getWeekReplay(weekStart);
    const previousWeeks = this.summaries.filter(s => s.weekStart < weekStart);
    return computeWeekSummary(replay, previousWeeks);
  }

  async getWeekReplay(weekStart: ISODate): Promise<WeekReplay> {
    const replay = this.mockReplays.get(weekStart);
    if (replay) {
      return replay;
    }

    // Generate on the fly if not found
    const newReplay = this.generateMockReplay(weekStart, 0);
    this.mockReplays.set(weekStart, newReplay);
    return newReplay;
  }

  async getHistory(): Promise<WeekSummary[]> {
    return [...this.summaries].sort((a, b) => b.weekStart.localeCompare(a.weekStart));
  }
}

// Singleton instance
export const mockWeekSource = new MockWeekSource();

