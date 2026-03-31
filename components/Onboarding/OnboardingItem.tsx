import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';

const { width } = Dimensions.get('window');

export default function OnboardingItem({ item }: { item: any }) {
  return (
    <View style={styles.container}>
      {/* Dynamic graphic animation block */}
      <View style={styles.imageContainer}>
        <LottieView
          source={item.animation}
          autoPlay
          loop
          style={styles.animation}
        />
      </View>
      
      {/* Typography block */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    alignItems: 'center',
    marginTop: 80,
  },
  imageContainer: {
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  animation: {
    width: width * 0.8,
    height: width * 0.8,
  },
  textContainer: {
    paddingHorizontal: 40,
    alignItems: 'center',
    marginTop: 40,
  },
  title: {
    fontFamily: 'System', // Looks great on iOS/Android natively
    fontWeight: '900',
    fontSize: 28,
    marginBottom: 16,
    color: '#0ea5e9', // Vibrant primary
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  description: {
    fontFamily: 'System',
    fontWeight: '400',
    color: '#64748b', // Modern slate tone
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
  },
});
