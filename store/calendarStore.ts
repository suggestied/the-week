import { create } from 'zustand';
import { scheduledBlockSchema, type ScheduledBlock } from './schemas/calendar';

interface CalendarStoreState {
  scheduledBlocks: ScheduledBlock[];
}

interface CalendarStoreActions {
  addScheduledBlock: (block: ScheduledBlock) => void;
  getScheduledHoursByDate: (date: string) => number;
  getScheduledHoursByWeek: (startDate: string) => number;
  initializeMockData: () => void;
  clearAllData: () => void;
}

type CalendarStore = CalendarStoreState & CalendarStoreActions;

// Helper to calculate hours between two times
const calculateHours = (startTime: string, endTime: string): number => {
  const [startHour, startMin] = startTime.split(':').map(Number);
  const [endHour, endMin] = endTime.split(':').map(Number);
  const startMinutes = startHour * 60 + startMin;
  const endMinutes = endHour * 60 + endMin;
  return (endMinutes - startMinutes) / 60;
};

// Mock data generator - generates 3-6 scheduled blocks per day
const generateMockData = (): ScheduledBlock[] => {
  const blocks: ScheduledBlock[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const timeSlots = [
    { start: '09:00', end: '10:30' },
    { start: '11:00', end: '12:00' },
    { start: '13:00', end: '14:30' },
    { start: '15:00', end: '16:00' },
    { start: '17:00', end: '18:30' },
    { start: '19:00', end: '20:00' },
  ];

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    // Generate 3-6 blocks per day (random selection)
    const numBlocks = Math.floor(Math.random() * 4) + 3;
    const selectedSlots = timeSlots
      .sort(() => Math.random() - 0.5)
      .slice(0, numBlocks)
      .sort((a, b) => a.start.localeCompare(b.start));

    selectedSlots.forEach((slot, index) => {
      const block: ScheduledBlock = {
        id: `block-${dateStr}-${index}`,
        date: dateStr,
        startTime: slot.start,
        endTime: slot.end,
        title: `Meeting ${index + 1}`,
      };

      const validated = scheduledBlockSchema.parse(block);
      blocks.push(validated);
    });
  }

  return blocks;
};

export const useCalendarStore = create<CalendarStore>((set, get) => ({
  scheduledBlocks: [],

  addScheduledBlock: (block) => {
    const validated = scheduledBlockSchema.parse(block);
    set((state) => ({
      scheduledBlocks: [...state.scheduledBlocks, validated],
    }));
  },

  getScheduledHoursByDate: (date) => {
    const state = get();
    const dayBlocks = state.scheduledBlocks.filter((block) => block.date === date);
    return dayBlocks.reduce((total, block) => {
      return total + calculateHours(block.startTime, block.endTime);
    }, 0);
  },

  getScheduledHoursByWeek: (startDate) => {
    const state = get();
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    const weekBlocks = state.scheduledBlocks.filter((block) => {
      const blockDate = new Date(block.date);
      return blockDate >= start && blockDate < end;
    });

    return weekBlocks.reduce((total, block) => {
      return total + calculateHours(block.startTime, block.endTime);
    }, 0);
  },

  initializeMockData: () => {
    const mockData = generateMockData();
    set({ scheduledBlocks: mockData });
  },

  clearAllData: () => {
    set({ scheduledBlocks: [] });
  },
}));

// Selector hooks
export const useScheduledHoursByDate = (date: string) => {
  return useCalendarStore((state) => {
    const dayBlocks = state.scheduledBlocks.filter((block) => block.date === date);
    return dayBlocks.reduce((total, block) => {
      const [startHour, startMin] = block.startTime.split(':').map(Number);
      const [endHour, endMin] = block.endTime.split(':').map(Number);
      const startMinutes = startHour * 60 + startMin;
      const endMinutes = endHour * 60 + endMin;
      return total + (endMinutes - startMinutes) / 60;
    }, 0);
  });
};

export const useScheduledBlocksByWeek = (startDate: string) => {
  return useCalendarStore((state) => {
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    return state.scheduledBlocks.filter((block) => {
      const blockDate = new Date(block.date);
      return blockDate >= start && blockDate < end;
    });
  });
};

