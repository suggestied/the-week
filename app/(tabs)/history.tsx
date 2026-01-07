import React, { useEffect } from 'react';
import { FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useCalendarStore } from '@/store/calendarStore';
import { useHealthStore } from '@/store/healthStore';
import { getAllAvailableWeekStarts } from '@/lib/utils/week';
import { Container } from '@/components/ui/container';
import { WeekHistoryCard } from '@/components/ui/molecules/week-history-card';
import { Stack } from '@/components/ui/stack';

export default function HistoryScreen() {
  const router = useRouter();
  const initializeCalendar = useCalendarStore((state) => state.initializeMockData);
  const initializeHealth = useHealthStore((state) => state.initializeMockData);

  // Get all data from stores
  const allScheduledBlocks = useCalendarStore((state) => state.scheduledBlocks);
  const allHealthData = useHealthStore((state) => state.healthData);

  // Initialize data once
  useEffect(() => {
    initializeCalendar();
    initializeHealth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Get all available week starts
  const weekStarts = getAllAvailableWeekStarts(allScheduledBlocks, allHealthData);

  const handleWeekPress = (weekStart: string) => {
    router.push(`/week-modal?weekStart=${weekStart}`);
  };

  return (
    <Container>
      <Stack gap={16} style={{ flex: 1 }}>
        <FlatList
          data={weekStarts}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <WeekHistoryCard
              weekStart={item}
              onPress={() => handleWeekPress(item)}
            />
          )}
          contentContainerStyle={{ gap: 12, paddingBottom: 16 }}
          showsVerticalScrollIndicator={false}
        />
      </Stack>
    </Container>
  );
}

