import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { PermissionStatus } from '@/src/components/PermissionStatus';
import { theme } from '@/src/constants/theme';

export default function PermissionsScreen() {
  // Mock permission states - will be replaced with real permissions later
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Permissions</Text>
        <Text style={styles.description}>
          The Week needs access to your calendar and health data to create personalized weekly
          summaries. All data is stored locally on your device and never shared.
        </Text>
      </View>

      <View style={styles.permissions}>
        <PermissionStatus label="Calendar" status="granted" />
        <PermissionStatus label="Health" status="granted" />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Permissions can be managed in your device Settings.
        </Text>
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
  header: {
    marginBottom: theme.spacing.lg,
  },
  title: {
    ...theme.typography.title,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    lineHeight: 22,
  },
  permissions: {
    marginBottom: theme.spacing.lg,
  },
  footer: {
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  footerText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});

