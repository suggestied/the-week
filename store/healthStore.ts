import { create } from 'zustand';
import { healthDataSchema, type HealthData } from './schemas/health';

interface HealthStoreState {
  healthData: HealthData[];
}

interface HealthStoreActions {
  addHealthData: (data: HealthData) => void;
  updateHealthData: (id: string, data: Partial<HealthData>) => void;
  deleteHealthData: (id: string) => void;
  initializeMockData: () => void;
  clearAllData: () => void;
}

type HealthStore = HealthStoreState & HealthStoreActions;

// Mock data generator - separated from store logic
// Enhanced with more realistic patterns
const generateMockData = (): HealthData[] => {
  const data: HealthData[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Base sleep pattern (varies but realistic)
  const baseSleep = 7.0;
  const sleepVariation = 1.5;

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    // More realistic sleep: 6-8.5 hours, with some variation
    const sleepDuration = Number(
      (baseSleep + (Math.random() - 0.5) * sleepVariation * 2).toFixed(1)
    );

    // Steps: some days more active (weekend effect)
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const baseSteps = isWeekend ? 8000 : 6000;
    const steps = Math.floor(Math.random() * 4000) + baseSteps;

    // Active minutes: realistic 30-90 minutes per day
    // This gives ~3.5-10.5 hours per week (much more realistic)
    const baseActiveMinutes = isWeekend ? 60 : 45; // More active on weekends
    const activeMinutes = Math.floor(Math.random() * 30) + baseActiveMinutes; // 45-90 on weekdays, 60-90 on weekends

    // Screen time: realistic 6-9 hours per day (360-540 minutes) for Gen Z
    // Slightly less on weekends
    const baseScreenTime = isWeekend ? 420 : 480; // 7-9 hours weekdays, 6-8 hours weekends
    const screenTimeMinutes = Math.floor(Math.random() * 120) + baseScreenTime; // 480-600 min (8-10h) weekdays, 420-540 min (7-9h) weekends

    // Commute time: realistic 30-60 minutes on weekdays, less on weekends
    const commuteMinutes = isWeekend 
      ? Math.floor(Math.random() * 20) + 10 // 10-30 min on weekends (occasional trips)
      : Math.floor(Math.random() * 30) + 30; // 30-60 min on weekdays (to/from work)

    const mockItem: HealthData = {
      id: `mock-${dateStr}`,
      date: dateStr,
      steps,
      activeMinutes,
      screenTimeMinutes,
      commuteMinutes,
      caloriesBurned: Math.floor(Math.random() * 500) + 1500,
      heartRate: {
        resting: Math.floor(Math.random() * 10) + 60,
        average: Math.floor(Math.random() * 30) + 70,
      },
      sleep: {
        duration: sleepDuration,
        quality: (['poor', 'fair', 'good', 'excellent'] as const)[
          Math.floor(Math.random() * 4)
        ],
      },
    };

    // Validate mock data with Zod
    const validated = healthDataSchema.parse(mockItem);
    data.push(validated);
  }

  return data;
};

export const useHealthStore = create<HealthStore>((set) => ({
  healthData: [],

  addHealthData: (data) => {
    const validated = healthDataSchema.parse(data);
    set((state) => ({
      healthData: [...state.healthData, validated],
    }));
  },

  updateHealthData: (id, updates) => {
    set((state) => {
      const existing = state.healthData.find((item) => item.id === id);
      if (!existing) {
        console.warn(`HealthData with id ${id} not found`);
        return state;
      }

      const updated = { ...existing, ...updates };
      const validated = healthDataSchema.parse(updated);

      return {
        healthData: state.healthData.map((item) =>
          item.id === id ? validated : item
        ),
      };
    });
  },

  deleteHealthData: (id) => {
    set((state) => ({
      healthData: state.healthData.filter((item) => item.id !== id),
    }));
  },

  initializeMockData: () => {
    const mockData = generateMockData();
    set({ healthData: mockData });
  },

  clearAllData: () => {
    set({ healthData: [] });
  },
}));

// Selector hooks - proper way to derive data in Zustand
export const useHealthDataByDate = (date: string) => {
  return useHealthStore((state) =>
    state.healthData.find((item) => item.date === date)
  );
};

export const useHealthDataByWeek = (startDate: string) => {
  return useHealthStore((state) => {
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    return state.healthData.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate >= start && itemDate < end;
    });
  });
};

export const useAllHealthData = () => {
  return useHealthStore((state) => state.healthData);
};

// Weekly helper functions
export const useWeeklyAverageSleep = (startDate: string) => {
  return useHealthStore((state) => {
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    const weekData = state.healthData.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate >= start && itemDate < end;
    });

    const sleepData = weekData
      .map((d) => d.sleep?.duration)
      .filter((d): d is number => d !== undefined);

    if (sleepData.length === 0) return undefined;
    return sleepData.reduce((sum, d) => sum + d, 0) / sleepData.length;
  });
};

export const useTotalStepsByWeek = (startDate: string) => {
  return useHealthStore((state) => {
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    const weekData = state.healthData.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate >= start && itemDate < end;
    });

    const steps = weekData
      .map((d) => d.steps)
      .filter((s): s is number => s !== undefined);

    return steps.reduce((sum, s) => sum + s, 0);
  });
};
