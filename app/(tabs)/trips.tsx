import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, Alert,
  BackHandler, Modal, TextInput, KeyboardAvoidingView,
  Platform, ScrollView, Keyboard, Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import useBackHandler from '@/hooks/use-back-handler';
import Animated, { FadeInDown } from 'react-native-reanimated';

type Trip = {
  id: string;
  name: string;
  dates: string;
  status: 'Upcoming' | 'Planning' | 'Completed';
  destinations: number;
};

const INITIAL_TRIPS: Trip[] = [
  { id: '1', name: 'Japan Spring 2025', dates: 'Mar 20 – Apr 3', status: 'Upcoming', destinations: 4 },
  { id: '2', name: 'Greek Islands', dates: 'Jun 10 – Jun 22', status: 'Planning', destinations: 3 },
  { id: '3', name: 'Canadian Rockies', dates: 'Aug 5 – Aug 14', status: 'Planning', destinations: 2 },
];

const STATUS_OPTIONS: Trip['status'][] = ['Planning', 'Upcoming', 'Completed'];
const STATUS_COLORS: Record<Trip['status'], string> = {
  Upcoming: '#0ea5e9',
  Planning: '#f59e0b',
  Completed: '#10b981',
};

export default function TripsScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const [trips, setTrips] = useState<Trip[]>(INITIAL_TRIPS);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [destinations, setDestinations] = useState('1');
  const [selectedStatus, setSelectedStatus] = useState<Trip['status']>('Planning');
  const [errors, setErrors] = useState<{ name?: string; startDate?: string; endDate?: string }>({});

  // PRD #06: Back button — exit confirmation on root tab
  useBackHandler(() => {
    if (isModalVisible) {
      closeModal();
      return true;
    }
    Alert.alert('Exit TravelMate?', 'Are you sure you want to exit?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Exit', style: 'destructive', onPress: () => BackHandler.exitApp() },
    ]);
    return true;
  });

  const openModal = () => {
    setName('');
    setStartDate('');
    setEndDate('');
    setDestinations('1');
    setSelectedStatus('Planning');
    setErrors({});
    setIsModalVisible(true);
  };

  const closeModal = () => {
    Keyboard.dismiss();
    setIsModalVisible(false);
  };

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) newErrors.name = 'Trip name is required';
    if (!startDate.trim()) newErrors.startDate = 'Start date is required';
    if (!endDate.trim()) newErrors.endDate = 'End date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const newTrip: Trip = {
      id: Date.now().toString(),
      name: name.trim(),
      dates: `${startDate.trim()} – ${endDate.trim()}`,
      status: selectedStatus,
      destinations: Math.max(1, parseInt(destinations) || 1),
    };
    setTrips(prev => [newTrip, ...prev]);
    closeModal();
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete Trip', 'Are you sure you want to delete this trip?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => setTrips(prev => prev.filter(t => t.id !== id)) },
    ]);
  };

  const renderTrip = ({ item, index }: { item: Trip; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 80).springify()}>
      <TouchableOpacity
        style={[styles.tripCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
        activeOpacity={0.75}
        accessibilityLabel={`Trip: ${item.name}, ${item.dates}`}
        accessibilityRole="button"
        onLongPress={() => handleDelete(item.id)}
      >
        <View style={styles.tripContent}>
          <View style={styles.tripHeader}>
            <Text style={[styles.tripName, { color: colors.text }]} numberOfLines={1}>{item.name}</Text>
            <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[item.status] + '20' }]}>
              <Text style={[styles.statusText, { color: STATUS_COLORS[item.status] }]}>{item.status}</Text>
            </View>
          </View>
          <Text style={[styles.tripDates, { color: colors.textSecondary }]}>{item.dates}</Text>
          <View style={styles.tripMeta}>
            <IconSymbol name="location.fill" size={13} color={colors.textMuted} />
            <Text style={[styles.tripMetaText, { color: colors.textMuted }]}>
              {item.destinations} destination{item.destinations !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>
        <IconSymbol name="chevron.right" size={18} color={colors.textMuted} />
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.text }]}>My Trips</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {trips.length} planned adventure{trips.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          activeOpacity={0.8}
          accessibilityLabel="Add a new trip"
          accessibilityRole="button"
          onPress={openModal}
        >
          <IconSymbol name="plus" size={16} color="#fff" />
          <Text style={styles.addButtonText}>New Trip</Text>
        </TouchableOpacity>
      </View>

      {/* Trip List */}
      <FlatList
        data={trips}
        renderItem={renderTrip}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 90 }]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={[styles.emptyIcon, { backgroundColor: colors.surface }]}>
              <IconSymbol name="paperplane.fill" size={40} color={colors.textMuted} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No trips yet</Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Tap "New Trip" to start planning your next adventure!
            </Text>
          </View>
        }
      />

      {/* Add Trip Modal */}
      <Modal
        visible={isModalVisible}
        transparent
        animationType="none"
        onRequestClose={closeModal}
      >
        <Pressable style={styles.backdrop} onPress={closeModal} />

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.kav}
        >
          <View
            style={[styles.sheet, { backgroundColor: colors.background, paddingBottom: insets.bottom + 20 }]}
          >
            {/* Sheet Handle */}
            <View style={[styles.handle, { backgroundColor: colors.border }]} />

            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: colors.text }]}>New Trip</Text>
              <TouchableOpacity onPress={closeModal} accessibilityLabel="Close modal" hitSlop={12}>
                <IconSymbol name="xmark.circle.fill" size={28} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

              {/* Trip Name */}
              <View style={styles.field}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>Trip Name *</Text>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.surface, borderColor: errors.name ? '#ef4444' : colors.border, color: colors.text }]}
                  placeholder="e.g. Japan Spring 2025"
                  placeholderTextColor={colors.textMuted}
                  value={name}
                  onChangeText={(v) => { setName(v); setErrors(e => ({ ...e, name: undefined })); }}
                  returnKeyType="next"
                  accessibilityLabel="Trip name"
                />
                {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
              </View>

              {/* Dates Row */}
              <View style={styles.row}>
                <View style={[styles.field, { flex: 1 }]}>
                  <Text style={[styles.label, { color: colors.textSecondary }]}>Start Date *</Text>
                  <TextInput
                    style={[styles.input, { backgroundColor: colors.surface, borderColor: errors.startDate ? '#ef4444' : colors.border, color: colors.text }]}
                    placeholder="e.g. Mar 20"
                    placeholderTextColor={colors.textMuted}
                    value={startDate}
                    onChangeText={(v) => { setStartDate(v); setErrors(e => ({ ...e, startDate: undefined })); }}
                    returnKeyType="next"
                    accessibilityLabel="Start date"
                  />
                  {errors.startDate && <Text style={styles.errorText}>{errors.startDate}</Text>}
                </View>
                <View style={{ width: 12 }} />
                <View style={[styles.field, { flex: 1 }]}>
                  <Text style={[styles.label, { color: colors.textSecondary }]}>End Date *</Text>
                  <TextInput
                    style={[styles.input, { backgroundColor: colors.surface, borderColor: errors.endDate ? '#ef4444' : colors.border, color: colors.text }]}
                    placeholder="e.g. Apr 3"
                    placeholderTextColor={colors.textMuted}
                    value={endDate}
                    onChangeText={(v) => { setEndDate(v); setErrors(e => ({ ...e, endDate: undefined })); }}
                    returnKeyType="next"
                    accessibilityLabel="End date"
                  />
                  {errors.endDate && <Text style={styles.errorText}>{errors.endDate}</Text>}
                </View>
              </View>

              {/* Destinations */}
              <View style={styles.field}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>Number of Destinations</Text>
                <View style={styles.stepper}>
                  <TouchableOpacity
                    style={[styles.stepBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
                    onPress={() => setDestinations(d => String(Math.max(1, parseInt(d) - 1)))}
                    accessibilityLabel="Decrease destinations"
                  >
                    <Text style={[styles.stepBtnText, { color: colors.text }]}>−</Text>
                  </TouchableOpacity>
                  <Text style={[styles.stepValue, { color: colors.text }]}>{destinations}</Text>
                  <TouchableOpacity
                    style={[styles.stepBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
                    onPress={() => setDestinations(d => String(parseInt(d) + 1))}
                    accessibilityLabel="Increase destinations"
                  >
                    <Text style={[styles.stepBtnText, { color: colors.text }]}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Status */}
              <View style={styles.field}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>Status</Text>
                <View style={styles.statusRow}>
                  {STATUS_OPTIONS.map(s => (
                    <TouchableOpacity
                      key={s}
                      style={[
                        styles.statusChip,
                        { borderColor: STATUS_COLORS[s] },
                        selectedStatus === s && { backgroundColor: STATUS_COLORS[s] },
                      ]}
                      onPress={() => setSelectedStatus(s)}
                      accessibilityLabel={`Set status to ${s}`}
                    >
                      <Text style={[styles.statusChipText, { color: selectedStatus === s ? '#fff' : STATUS_COLORS[s] }]}>{s}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Save Button */}
              <TouchableOpacity
                style={[styles.saveButton, { backgroundColor: colors.primary }]}
                activeOpacity={0.85}
                onPress={handleSave}
                accessibilityLabel="Save trip"
                accessibilityRole="button"
              >
                <Text style={styles.saveButtonText}>Save Trip</Text>
              </TouchableOpacity>

            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 15, paddingBottom: 10,
  },
  headerTitle: { fontSize: 34, fontWeight: '900', letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 14, marginTop: 2 },
  addButton: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20,
  },
  addButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  listContent: { paddingHorizontal: 20, paddingTop: 10 },
  tripCard: {
    flexDirection: 'row', alignItems: 'center', borderRadius: 20,
    marginBottom: 14, borderWidth: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06, shadowRadius: 12, elevation: 4,
  },
  tripContent: { flex: 1, padding: 16 },
  tripHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  tripName: { fontSize: 17, fontWeight: '800', flex: 1, marginRight: 8 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  statusText: { fontSize: 12, fontWeight: '700' },
  tripDates: { fontSize: 14, marginBottom: 6 },
  tripMeta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  tripMetaText: { fontSize: 13 },
  emptyState: { alignItems: 'center', paddingTop: 80, paddingHorizontal: 40 },
  emptyIcon: { width: 80, height: 80, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  emptyTitle: { fontSize: 22, fontWeight: '800', marginBottom: 8 },
  emptySubtitle: { fontSize: 15, textAlign: 'center', lineHeight: 22 },

  // Modal
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  kav: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    borderTopLeftRadius: 28, borderTopRightRadius: 28,
    paddingHorizontal: 20, paddingTop: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.12, shadowRadius: 20, elevation: 20,
  },
  handle: { width: 40, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sheetTitle: { fontSize: 22, fontWeight: '900' },
  field: { marginBottom: 18 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  input: {
    height: 50, borderRadius: 14, borderWidth: 1.5,
    paddingHorizontal: 16, fontSize: 16,
  },
  errorText: { color: '#ef4444', fontSize: 12, marginTop: 4 },
  row: { flexDirection: 'row', marginBottom: 0 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  stepBtn: {
    width: 44, height: 44, borderRadius: 14, borderWidth: 1.5,
    justifyContent: 'center', alignItems: 'center',
  },
  stepBtnText: { fontSize: 22, fontWeight: '300', lineHeight: 26 },
  stepValue: { fontSize: 22, fontWeight: '800', minWidth: 32, textAlign: 'center' },
  statusRow: { flexDirection: 'row', gap: 10 },
  statusChip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5,
  },
  statusChipText: { fontSize: 13, fontWeight: '700' },
  saveButton: {
    height: 56, borderRadius: 18, justifyContent: 'center',
    alignItems: 'center', marginTop: 8, marginBottom: 8,
  },
  saveButtonText: { color: '#fff', fontSize: 17, fontWeight: '800' },
});
