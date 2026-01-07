import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { WeekOverview } from '@/components/ui/organisms/week-overview';

export default function WeekModalScreen() {
  const { weekStart } = useLocalSearchParams<{ weekStart: string | string[] }>();
  
  // Handle case where weekStart might be an array (expo-router quirk) or undefined
  const weekStartValue = Array.isArray(weekStart) ? weekStart[0] : weekStart;

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Week Details',
          presentation: 'modal',
        }}
      />
      <WeekOverview weekStart={weekStartValue} />
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </>
  );
}

