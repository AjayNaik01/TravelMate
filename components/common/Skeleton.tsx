import React, { useEffect } from 'react';
import { ViewStyle, StyleProp } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';

interface SkeletonProps {
  width: number | string;
  height: number | string;
  style?: StyleProp<ViewStyle>;
  borderRadius?: number;
}

export default function Skeleton({ width, height, style, borderRadius = 8 }: SkeletonProps) {
  const opacity = useSharedValue(0.3);

  // Requirement: Pulse animation simulating a premium skeleton loader
  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 800 }),
        withTiming(0.3, { duration: 800 })
      ),
      -1, // infinite
      true // reverse
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height: height as any,
          backgroundColor: '#cbd5e1', // slate-300
          borderRadius,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}
