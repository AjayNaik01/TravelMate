import React from 'react';
import LottieView from 'lottie-react-native';
import { StyleSheet, Text, View } from 'react-native';

interface SplashScreenAnimationProps {
  onLayoutRootView: () => Promise<void>;
}

export default function SplashScreenAnimation({ onLayoutRootView }: SplashScreenAnimationProps) {
  return (
    <View style={styles.animationContainer} onLayout={onLayoutRootView}>
      <LottieView
        autoPlay
        loop={true} // Allow it to smoothly animate for the entire 2 seconds!
        style={styles.lottieFile}
        // Point this to your newly downloaded JSON file
        source={require('../../assets/animations/passport.json')}
      />
      <Text style={styles.brandingText}>TravelMate</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  animationContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff', // Match this to your app.json splash background color
  },
  lottieFile: {
    width: 300,
    height: 300,
  },
  brandingText: {
    fontSize: 38,
    fontWeight: '900', // Extra thick and bold
    color: '#0ea5e9', // Vibrant and premium Sky Blue
    letterSpacing: 1.5,
    marginTop: -30, // Pulls the text closer up to the animation to look attached
    textTransform: 'uppercase', // Modern structural look
    // A subtle glow effect behind the text for a 'WOW' impression
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5, // Ensures drop shadow works smoothly on Android
  },
});
