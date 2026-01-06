import { create } from 'zustand';
import {
  weekSummarySchema,
  weekTitleSchema,
  type WeekSummary,
  type WeekTitle,
  type WeekHighlight,
} from './schemas/week';

interface WeekStoreState {
  currentWeekStart: string;
  weekSummary: WeekSummary | null;
  weekTitle: WeekTitle | null;
  weekHighlight: WeekHighlight | null;
}

interface WeekStoreActions {
  setWeek: (weekStart: string) => void;
  calculateWeekSummary: () => void;
  generateWeekTitle: () => void;
  selectWeekHighlight: () => void;
  initializeCurrentWeek: () => void;
}

type WeekStore = WeekStoreState & WeekStoreActions;

// Helper to get Monday of the week for a given date
const getMonday = (date: Date): Date => {
  const d = new Date(date); // Create a copy to avoid mutation
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

// Helper to format date as YYYY-MM-DD
const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const useWeekStore = create<WeekStore>((set, get) => ({
  currentWeekStart: '',
  weekSummary: null,
  weekTitle: null,
  weekHighlight: null,

  setWeek: (weekStart) => {
    const current = get().currentWeekStart;
    // Only update if different to prevent unnecessary re-renders
    if (current !== weekStart) {
      set({ currentWeekStart: weekStart });
    }
  },

  calculateWeekSummary: () => {
    const state = get();
    if (!state.currentWeekStart) return;

    // This will be called from components that have access to other stores
    // For now, we'll compute it when needed via selectors
    set({ weekSummary: null });
  },

  generateWeekTitle: () => {
    set({ weekTitle: null });
  },

  selectWeekHighlight: () => {
    set({ weekHighlight: null });
  },

  initializeCurrentWeek: () => {
    const today = new Date();
    const monday = getMonday(new Date(today));
    const weekStart = formatDate(monday);
    get().setWeek(weekStart);
  },
}));


export const useCurrentWeekStart = () => {
  return useWeekStore((state) => state.currentWeekStart);
};

