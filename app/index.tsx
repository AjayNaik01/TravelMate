import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function RootIndex() {
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    async function checkOnboardingState() {
      try {
        const result = await AsyncStorage.getItem('@onboarding_seen');
        setHasSeenOnboarding(result === 'false');
      } catch (e) {
        setHasSeenOnboarding(false);
      }
    }
    
    checkOnboardingState();
  }, []);

  // Return empty View instead of null to prevent React warning/flash if stack renders immediately, 
  // though splashing typically covers this gap instantly.
  if (hasSeenOnboarding === null) {
    return (
      <View style={{ flex: 1, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center' }}>
         <ActivityIndicator size="small" color="#0ea5e9" />
      </View>
    );
  }

  // Redirect instantly to either the Tab navigation or Onboarding Flow
  return hasSeenOnboarding ? <Redirect href="/(tabs)" /> : <Redirect href="/onboarding" />;
}
