import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from './theme';
import { platformShadow } from './platformShadow';

/** The card component: same markup everywhere, platform shadow from `platformShadow()`. */
export function PlatformCard() {
  return (
    <View style={[styles.card, platformShadow()]}>
      <View style={styles.icon}>
        <MaterialCommunityIcons name="layers" size={theme.size.iconMd} color={theme.colors.primary} />
      </View>

      <View style={styles.copy}>
        <Text style={styles.title}>Platform card</Text>
        <Text style={styles.subtitle}>One component, one shadow branch per platform.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space.xl,
    padding: theme.space['3xl'],
    borderRadius: theme.radius.xl,
    // An opaque background is required for Android elevation to cast a shadow at all.
    backgroundColor: theme.colors.surfaceAlt,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  icon: {
    width: theme.size.control,
    height: theme.size.control,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primarySurface,
  },
  copy: {
    flex: 1,
    gap: theme.space.xs,
  },
  title: {
    ...theme.type.heading,
    color: theme.colors.text,
  },
  subtitle: {
    ...theme.type.caption,
    color: theme.colors.textMuted,
  },
});
