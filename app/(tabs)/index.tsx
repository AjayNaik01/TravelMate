import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, useWindowDimensions,
  RefreshControl, TouchableOpacity, TextInput, Keyboard,
  KeyboardAvoidingView, Platform, BackHandler, Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Skeleton from '@/components/common/Skeleton';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import useBackHandler from '@/hooks/use-back-handler';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

// Requirement: Example data to loop
const MOCK_DESTINATIONS = [
  { id: '1', name: 'Kyoto, Japan', description: 'Ancient temples & cherry blossoms.', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop' },
  { id: '2', name: 'Santorini, Greece', description: 'Iconic white and blue vistas.', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800&auto=format&fit=crop' },
  { id: '3', name: 'Banff, Canada', description: 'Breathtaking alpine lakes.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop' },
  { id: '4', name: 'Machu Picchu, Peru', description: 'Mystical Incan citadel in the clouds.', image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800&auto=format&fit=crop' },
  { id: '5', name: 'Amalfi Coast, Italy', description: 'Dramatic coastlines and colorful towns.', image: 'https://images.unsplash.com/photo-1533676802871-eca1ae998cd5?q=80&w=800&auto=format&fit=crop' },
  { id: '6', name: 'Bora Bora', description: 'Crystal clear waters and overwater bungalows.', image: 'https://images.unsplash.com/photo-1589394815804-964ce0ff96c7?q=80&w=800&auto=format&fit=crop' }
];

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const isLandscape = width > height;
  const numColumns = isLandscape ? 2 : 1;

  const [data, setData] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // PRD #06: Android back button — exit confirmation on root home tab
  useBackHandler(() => {
    Alert.alert('Exit TravelMate?', 'Are you sure you want to exit?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Exit', style: 'destructive', onPress: () => BackHandler.exitApp() },
    ]);
    return true;
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setData(MOCK_DESTINATIONS);
      setIsLoading(false);
    }, 2000); // Fake network delay
  };

  const onRefresh = () => {
    setIsRefreshing(true);
    setSearchQuery(''); // Reset search on refresh
    setTimeout(() => {
      setData([...MOCK_DESTINATIONS].reverse()); // Shows fresh content
      setIsRefreshing(false);
    }, 1500);
  };

  const filteredData = data.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.cardContainer, { flex: 1 }]}
      accessibilityLabel={`${item.name}: ${item.description}`}
      accessibilityRole="button"
      onPress={() => {
        Keyboard.dismiss();
        router.push({
          pathname: '/destination/[id]',
          params: { id: item.id, name: item.name, description: item.description, image: item.image },
        });
      }}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} contentFit="cover" transition={300} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderSkeletons = () => {
    return Array.from({ length: isLandscape ? 4 : 3 }).map((_, i) => (
      <View key={i} style={[styles.cardContainer, { width: isLandscape ? '48%' : '100%', marginBottom: 20 }]}>
        <Skeleton width="100%" height={250} borderRadius={20} />
        <View style={styles.cardContent}>
          <Skeleton width="60%" height={24} style={{ marginBottom: 8 }} />
          <Skeleton width="90%" height={16} />
        </View>
      </View>
    ));
  };

  return (
    // PRD #04: KeyboardAvoidingView keeps search bar visible when keyboard opens
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

      {/* PRD #04: Tap anywhere outside to dismiss keyboard */}
      <TouchableOpacity
        activeOpacity={1}
        style={[styles.safeArea, { paddingTop: insets.top }]}
        onPress={Keyboard.dismiss}
      >
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Home</Text>
        </View>

        <View style={styles.searchContainer}>
          <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <IconSymbol name="magnifyingglass" size={20} color={colors.textSecondary} style={styles.searchIcon} />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Search destinations..."
              placeholderTextColor={colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCorrect={false}
              returnKeyType="search"
              onSubmitEditing={Keyboard.dismiss}
              clearButtonMode="while-editing"
              accessibilityLabel="Search destinations"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                style={styles.clearButton}
                accessibilityLabel="Clear search"
              >
                <IconSymbol name="xmark.circle.fill" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </TouchableOpacity>

      {isLoading ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 10 }}>
          {renderSkeletons()}
        </View>
      ) : (
        <FlatList
          data={filteredData}
          key={isLandscape ? 'grid' : 'list'}
          numColumns={numColumns}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 80 }]}
          columnWrapperStyle={isLandscape ? { gap: 15 } : undefined}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor="#0ea5e9" />
          }
        />
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { zIndex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 5,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderRadius: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, height: '100%', fontSize: 16 },
  clearButton: { padding: 5 },
  listContent: { paddingHorizontal: 20, paddingTop: 5 },
  cardContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    marginBottom: 20,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
    overflow: 'hidden',
  },
  cardImage: { width: '100%', height: 250 },
  cardContent: { padding: 20 },
  cardTitle: { fontSize: 22, fontWeight: '800', color: '#0f172a', marginBottom: 6 },
  cardDescription: { fontSize: 15, color: '#64748b', lineHeight: 22 },
});
