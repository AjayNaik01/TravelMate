import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, BackHandler,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import useBackHandler from '@/hooks/use-back-handler';
import Animated, { FadeInDown } from 'react-native-reanimated';

const MENU_ITEMS = [
  { icon: 'gearshape.fill', label: 'App Settings & Permissions', route: '/(tabs)/settings', color: '#64748b' },
  { icon: 'star.fill', label: 'Favourite Destinations', route: null, color: '#f59e0b' },
  { icon: 'clock.fill', label: 'Travel History', route: null, color: '#8b5cf6' },
  { icon: 'info.circle.fill', label: 'About TravelMate', route: null, color: '#0ea5e9' },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  // PRD #06: Back handler with exit dialog on root tab
  useBackHandler(() => {
    Alert.alert('Exit TravelMate?', 'Are you sure you want to exit?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Exit', style: 'destructive', onPress: () => BackHandler.exitApp() },
    ]);
    return true;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 80 }]}
        showsVerticalScrollIndicator={false}>

        {/* Profile Header */}
        <Animated.View entering={FadeInDown.duration(400)} style={styles.profileHeader}>
          <View style={[styles.avatar, { backgroundColor: Colors.light.primary }]}>
            <Text style={styles.avatarText}>T</Text>
          </View>
          <Text style={[styles.userName, { color: colors.text }]}>Traveller</Text>
          <Text style={[styles.userHandle, { color: colors.textSecondary }]}>@travelmate_user</Text>

          {/* Stats Row */}
          <View style={[styles.statsRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {[
              { label: 'Trips', value: '3' },
              { label: 'Countries', value: '8' },
              { label: 'Photos', value: '142' },
            ].map((stat, i) => (
              <React.Fragment key={stat.label}>
                {i > 0 && <View style={[styles.statDivider, { backgroundColor: colors.border }]} />}
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{stat.label}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </Animated.View>

        {/* Menu Items */}
        <Animated.View entering={FadeInDown.delay(150).springify()} style={[styles.menuCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.menuItem, index < MENU_ITEMS.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}
              activeOpacity={0.7}
              accessibilityLabel={item.label}
              accessibilityRole="button"
              onPress={() => {
                if (item.route) router.push(item.route as any);
                else Alert.alert('Coming Soon', `${item.label} will be available soon!`);
              }}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.color + '15' }]}>
                <IconSymbol name={item.icon as any} size={20} color={item.color} />
              </View>
              <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
              <IconSymbol name="chevron.right" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 20 },
  profileHeader: { alignItems: 'center', marginBottom: 28 },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    justifyContent: 'center', alignItems: 'center', marginBottom: 12,
  },
  avatarText: { fontSize: 32, fontWeight: '900', color: '#fff' },
  userName: { fontSize: 24, fontWeight: '900', letterSpacing: -0.3 },
  userHandle: { fontSize: 14, marginTop: 4, marginBottom: 20 },
  statsRow: {
    flexDirection: 'row', borderRadius: 20, borderWidth: 1,
    paddingVertical: 16, paddingHorizontal: 20, width: '100%',
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 12, marginTop: 2 },
  statDivider: { width: 1, marginVertical: 4 },
  menuCard: { borderRadius: 20, borderWidth: 1, overflow: 'hidden' },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 16, paddingHorizontal: 16, gap: 14,
  },
  menuIcon: { width: 38, height: 38, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
});
