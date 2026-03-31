import React from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface PaginatorProps {
  data: any[];
  scrollX: Animated.Value;
}

export default function Paginator({ data, scrollX }: PaginatorProps) {
  return (
    <View style={styles.container}>
      {data.map((_, i) => {
        // We define the visible bounds for each independent dot 
        const inputRange = [(i - 1) * width, i * width, (i + 1) * width];

        // Smoothly expand width to 20 when active
        const dotWidth = scrollX.interpolate({
          inputRange,
          outputRange: [10, 24, 10], // Wider pill shape when focused
          extrapolate: 'clamp',
        });

        const opacity = scrollX.interpolate({
          inputRange,
          outputRange: [0.2, 1, 0.2], // Subtle fade effect
          extrapolate: 'clamp',
        });

        return (
          <Animated.View
            style={[
              styles.dot,
              { width: dotWidth, opacity },
            ]}
            key={i.toString()}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0ea5e9', // Consistent sky-blue branding
    marginHorizontal: 8,
  },
});
