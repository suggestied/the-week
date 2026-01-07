import { StatusBar } from 'expo-status-bar';
import { Platform, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Container } from '@/components/ui/container';
import { Stack as UIStack } from '@/components/ui/stack';
import { Row } from '@/components/ui/row';
import { Text } from '@/components/ui/text';
import { Divider } from '@/components/ui/divider';
import { useThemeColor } from '@/components/Themed';

export default function ModalScreen() {
  const accent = useThemeColor({}, 'accent');
  const success = useThemeColor({}, 'success');
  const deltaDown = useThemeColor({}, 'deltaDown');
  const warning = useThemeColor({}, 'warning');
  const muted = useThemeColor({}, 'muted');
  const mutedForeground = useThemeColor({}, 'mutedForeground');

  return (
    <>
      <Stack.Screen
        options={{
          title: 'About Data Sources',
          presentation: 'modal',
        }}
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }}>
        <Container>
          <UIStack gap={24}>
            <UIStack gap={8}>
              <Row gap={8} align="center">
                <FontAwesome name="info-circle" size={24} color={accent} />
                <Text variant="h1">Data Sources</Text>
              </Row>
              <Text variant="muted">
                All data is processed locally on your device. Nothing is stored or sent to any servers.
              </Text>
            </UIStack>

            <UIStack gap={20}>
              <UIStack gap={8}>
                <Row gap={8} align="center">
                  <FontAwesome name="briefcase" size={20} color={accent} />
                  <Text variant="h2">Scheduled Time</Text>
                </Row>
                <Text variant="body" style={{ paddingLeft: 28 }}>
                  Comes from your device's calendar. Includes meetings, appointments, and other scheduled events.
                </Text>
              </UIStack>

              <UIStack gap={8}>
                <Row gap={8} align="center">
                  <FontAwesome name="bed" size={20} color={success} />
                  <Text variant="h2">Sleep</Text>
                </Row>
                <Text variant="body" style={{ paddingLeft: 28 }}>
                  Sleep duration and quality data from Apple Health, Google Fit, or other health tracking apps connected to your device.
                </Text>
              </UIStack>

              <UIStack gap={8}>
                <Row gap={8} align="center">
                  <FontAwesome name="heart" size={20} color={deltaDown} />
                  <Text variant="h2">Movement & Steps</Text>
                </Row>
                <Text variant="body" style={{ paddingLeft: 28 }}>
                  Step count and active minutes from your fitness tracker or health app (Apple Health, Google Fit, Fitbit, etc.).
                </Text>
              </UIStack>

              <UIStack gap={8}>
                <Row gap={8} align="center">
                  <FontAwesome name="mobile-phone" size={20} color={warning} />
                  <Text variant="h2">Screen Time</Text>
                </Row>
                <Text variant="body" style={{ paddingLeft: 28 }}>
                  Device usage time from your phone's built-in screen time tracking (iOS Screen Time, Android Digital Wellbeing).
                </Text>
              </UIStack>

              <UIStack gap={8}>
                <Row gap={8} align="center">
                  <FontAwesome name="car" size={20} color={muted} />
                  <Text variant="h2">Commute / Travel Time</Text>
                </Row>
                <Text variant="body" style={{ paddingLeft: 28 }}>
                  Travel time is calculated from location data or activity tracking apps that detect movement patterns (like walking, cycling, or driving to work). This data comes from location services or fitness apps that track your daily commute routes.
                </Text>
              </UIStack>
            </UIStack>

            <UIStack gap={8} style={{ marginTop: 8 }}>
              <Divider />
              <UIStack gap={8} style={{ paddingTop: 16 }}>
                <Row gap={8} align="center">
                  <FontAwesome name="lock" size={20} color={accent} />
                  <Text variant="h2">Privacy & Storage</Text>
                </Row>
                <Text variant="body" style={{ paddingLeft: 28 }}>
                  This app is fully offline. All data processing happens on your device, and nothing is ever stored permanently or transmitted over the internet. Your data stays with you.
                </Text>
              </UIStack>
            </UIStack>
          </UIStack>
        </Container>
      </ScrollView>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </>
  );
}
