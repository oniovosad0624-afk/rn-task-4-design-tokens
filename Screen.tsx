import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { InvestHeader } from './InvestHeader';
import { PlatformCard } from './PlatformCard';
import { TaskTabBar } from './TaskTabBar';
import { theme } from './theme';

const COLOR_ENTRIES = Object.entries(theme.colors);
const SPACE_ENTRIES = Object.entries(theme.space);
const RADIUS_ENTRIES = Object.entries(theme.radius);
const TYPE_ENTRIES = Object.entries(theme.type);
const SIZE_ENTRIES = Object.entries(theme.size);

export default function Task4Screen({ onBack }: { onBack: () => void }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top + theme.space.md }]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <MaterialCommunityIcons name="chevron-left" size={theme.size.iconLg} color={theme.colors.text} />
        </Pressable>

        <View style={styles.headerCopy}>
          <Text style={styles.kicker}>Task 4 · Design tokens</Text>
          <Text style={styles.title}>theme.ts</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.lede}>
          One theme object — colours, space, radius, size, type. The three refactored components
          live in this folder beside it, so the refactor stands on its own: not one colour,
          spacing step, radius, size or text style is hardcoded inside them.
        </Text>

        <Text style={styles.sectionTitle}>Colours</Text>
        <View style={styles.swatchGrid}>
          {COLOR_ENTRIES.map(([name, value]) => (
            <View key={name} style={styles.swatchRow}>
              <View style={[styles.swatch, { backgroundColor: value }]} />
              <View style={styles.swatchCopy}>
                <Text style={styles.swatchName}>{name}</Text>
                <Text style={styles.swatchValue}>{value}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Spacing</Text>
        <View style={styles.block}>
          {SPACE_ENTRIES.map(([name, value]) => (
            <View key={name} style={styles.scaleRow}>
              <Text style={styles.scaleName}>{name}</Text>
              <View style={[styles.scaleBar, { width: value * 4 }]} />
              <Text style={styles.scaleValue}>{value}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Radius</Text>
        <View style={styles.radiusRow}>
          {RADIUS_ENTRIES.map(([name, value]) => (
            <View key={name} style={styles.radiusItem}>
              <View style={[styles.radiusBox, { borderRadius: Math.min(value, 20) }]} />
              <Text style={styles.scaleName}>{name}</Text>
              <Text style={styles.scaleValue}>{value}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Type</Text>
        <View style={styles.block}>
          {TYPE_ENTRIES.map(([name, style]) => (
            <View key={name} style={styles.typeRow}>
              <Text style={styles.scaleName}>{name}</Text>
              <Text style={[style, styles.typeSample]} numberOfLines={1}>
                Energy markets
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Sizes</Text>
        <View style={styles.block}>
          {SIZE_ENTRIES.map(([name, value]) => (
            <View key={name} style={styles.scaleRow}>
              <Text style={styles.scaleName}>{name}</Text>
              <Text style={styles.scaleValue}>{value}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Refactored components</Text>
        <Text style={styles.lede}>
          The real components, rendered straight from the theme.ts beside them. InvestHeader and
          PlatformCard also read platformShadow(), which keeps shadow props for iOS and elevation
          for Android.
        </Text>

        <View style={styles.showcaseHead}>
          <Text style={styles.refactorName}>InvestHeader</Text>
          <Text style={styles.scaleValue}>theme · platformShadow</Text>
        </View>
        <InvestHeader />

        <View style={styles.showcaseHead}>
          <Text style={styles.refactorName}>PlatformCard</Text>
          <Text style={styles.scaleValue}>theme · platformShadow</Text>
        </View>
        <PlatformCard />

        <View style={styles.showcaseHead}>
          <Text style={styles.refactorName}>TaskTabBar</Text>
          <Text style={styles.scaleValue}>theme</Text>
        </View>
        <TaskTabBar />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.backgroundAlt,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space.lg,
    paddingHorizontal: theme.space['3xl'],
    paddingBottom: theme.space.xl,
  },
  back: {
    width: theme.size.iconButton,
    height: theme.size.iconButton,
    borderRadius: theme.size.iconButton / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderStrong,
  },
  pressed: {
    opacity: 0.65,
  },
  headerCopy: {
    flex: 1,
    gap: theme.space.xs,
  },
  kicker: {
    ...theme.type.kicker,
    color: theme.colors.secondary,
  },
  title: {
    ...theme.type.title,
    color: theme.colors.text,
  },
  content: {
    paddingHorizontal: theme.space['4xl'],
    paddingBottom: theme.space['6xl'],
    gap: theme.space.md,
  },
  lede: {
    ...theme.type.body,
    color: theme.colors.textMuted,
    marginBottom: theme.space.md,
  },
  sectionTitle: {
    ...theme.type.heading,
    color: theme.colors.text,
    marginTop: theme.space.lg,
  },
  swatchGrid: {
    gap: theme.space.md,
  },
  swatchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space.xl,
  },
  swatch: {
    width: theme.size.chip,
    height: theme.size.chip,
    borderRadius: theme.radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  swatchCopy: {
    flex: 1,
  },
  swatchName: {
    ...theme.type.note,
    color: theme.colors.text,
  },
  swatchValue: {
    ...theme.type.caption,
    color: theme.colors.textMuted,
    fontFamily: theme.font.mono,
  },
  block: {
    gap: theme.space.lg,
    padding: theme.space['3xl'],
    borderRadius: theme.radius.xl,
    backgroundColor: theme.colors.surfaceRaised,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderStrong,
  },
  scaleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space.xl,
  },
  scaleName: {
    ...theme.type.caption,
    color: theme.colors.textMuted,
    width: theme.size.labelColumn,
  },
  scaleBar: {
    height: theme.space.md,
    borderRadius: theme.radius.xs,
    backgroundColor: theme.colors.primary,
  },
  scaleValue: {
    ...theme.type.caption,
    color: theme.colors.textMuted,
    fontVariant: ['tabular-nums'],
  },
  radiusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.space.xl,
  },
  radiusItem: {
    alignItems: 'center',
    gap: theme.space.xs,
    width: theme.size.meter,
  },
  radiusBox: {
    width: theme.size.control,
    height: theme.size.control,
    backgroundColor: theme.colors.primarySurface,
    borderWidth: theme.size.hairline,
    borderColor: theme.colors.primary,
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: theme.space.xl,
  },
  typeSample: {
    color: theme.colors.text,
    flex: 1,
  },
  showcaseHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space.md,
    marginTop: theme.space.lg,
  },
  refactorName: {
    ...theme.type.note,
    color: theme.colors.text,
  },
});
