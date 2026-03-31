import React, { useState, useRef } from 'react';
import { View, StyleSheet, FlatList, Animated, TouchableOpacity, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import useBackHandler from '@/hooks/use-back-handler';
import OnboardingItem from '@/components/Onboarding/OnboardingItem';
import Paginator from '@/components/Onboarding/Paginator';

// We reuse your passport asset as a premium placeholder for all slides until you add more visuals
const slides = [
  {
    id: '1',
    title: 'Discover Destinations',
    description: 'Explore breathtaking spots around the globe and find the perfect locations tailored for your next adventure.',
    animation: require('@/assets/animations/passport.json'),
  },
  {
    id: '2',
    title: 'Plan Itineraries',
    description: 'Say goodbye to messy plans. Craft the perfect day-by-day itinerary and manage every single detail flawlessly.',
    animation: require('@/assets/animations/passport.json'),
  },
  {
    id: '3',
    title: 'Log Trips & Share',
    description: 'Document your beautiful travel experiences and share your favorite hidden gems with the community.',
    animation: require('@/assets/animations/passport.json'),
  }
];

export default function OnboardingScreen() {
  /**
   * Requirement 4: Disable back on the splash/onboarding screen to prevent re-entry.
   */
  useBackHandler(() => {
    return true; // Disable back navigation during this flow
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const slidesRef = useRef<FlatList>(null);

  // Updates the current index when 50% of the flatlist item is visible to the user
  const viewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems && viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const completeOnboarding = async () => {
    try {
      // Core Concept 1 & 5: Save state to persistent storage
      await AsyncStorage.setItem('@onboarding_seen', 'true');
      router.replace('/(tabs)');
    } catch (err) {
      console.error('Failed to set onboard state', err);
    }
  };

  const scrollToNext = () => {
    if (currentIndex < slides.length - 1) {
      slidesRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      completeOnboarding();
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <View style={{ flex: 3 }}>
        <FlatList
          data={slides}
          renderItem={({ item }) => <OnboardingItem item={item} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          bounces={false}
          keyExtractor={(item) => item.id}
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
            useNativeDriver: false, // Required false because width is not supported by native driver
          })}
          scrollEventThrottle={32}
          onViewableItemsChanged={viewableItemsChanged}
          viewabilityConfig={viewConfig}
          ref={slidesRef}
        />
      </View>

      <View style={{ flex: 1 }}>
        <Paginator data={slides} scrollX={scrollX} />
        
        <View style={styles.buttonContainer}>
          {currentIndex < slides.length - 1 && (
            <TouchableOpacity style={styles.skipButton} onPress={completeOnboarding}>
              <Text style={styles.skipButtonText}>Skip</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity 
            style={[styles.nextButton, currentIndex === slides.length -1 && styles.getStartedButton]} 
            activeOpacity={0.8} 
            onPress={scrollToNext}
          >
            <Text style={styles.nextButtonText}>
              {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: 20,
  },
  skipButton: {
    paddingVertical: 15,
  },
  skipButtonText: {
    color: '#94a3b8', // slate-400
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    marginLeft: 'auto', // Push to right if skip is missing
  },
  getStartedButton: {
    flex: 1, // Make button span full width creatively when it's the last slide
    alignItems: 'center',
    marginLeft: 0, 
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
