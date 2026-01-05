import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { theme } from '@/src/constants/theme';
import Constants from 'expo-constants';

export default function AboutScreen() {
  const appVersion = Constants.expoConfig?.version || '1.0.0';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.title}>About The Week</Text>
        <Text style={styles.body}>
          The Week is a personal weekly recap that helps you understand your time and activities.
          Get insights into how you spend your days, all in a beautiful, minimal interface.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy First</Text>
        <Text style={styles.body}>
          All your data stays on your device. We don't collect, store, or share any personal
          information. Your calendar and health data are processed locally and never leave your
          phone.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Storage</Text>
        <Text style={styles.body}>
          The Week stores all data locally on your device. No accounts required, no cloud sync,
          no external servers. Your privacy is our priority.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Permissions</Text>
        <Text style={styles.body}>
          To create your weekly summaries, The Week needs access to your Calendar and Health data.
          You can manage these permissions at any time in your device Settings.
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Version {appVersion}</Text>
        <Text style={styles.footerText}>© 2024 The Week</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    ...theme.typography.title,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    lineHeight: 22,
  },
  footer: {
    marginTop: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    alignItems: 'center',
  },
  footerText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
});

