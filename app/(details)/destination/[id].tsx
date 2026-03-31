import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function DestinationDetailScreen() {
  const { id, name, description, image } = useLocalSearchParams<{ id: string; name: string; description: string; image: string }>();
  const insets = useSafeAreaInsets();
  const { height: screenHeight } = useWindowDimensions();

  return (
    <View style={styles.container}>
      {/* 1. Core Implementation: Light style on a translucent background for the hero image */}
      <StatusBar style="light" translucent={true} />
      {/* Hero Image Section */}
      <View style={{ height: screenHeight * 0.55 }}>
        <Image
          source={{ uri: image }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
        {/* Gradient Overlay for better readability of light status bar/icons */}
        <View style={styles.overlay} />

        {/* 2. Core Implementation: Custom Header offset using Safe Area Insets */}
        <View style={[styles.headerActions, { paddingTop: insets.top + 10 }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <IconSymbol name="chevron.left" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        <View style={styles.heroTextContainer}>
          <Text style={styles.heroTitle}>{name}</Text>
          <View style={styles.locationBadge}>
            <IconSymbol name="mappin.and.ellipse" size={14} color="#ffffff" />
            <Text style={styles.locationText}>Popular Destination</Text>
          </View>
        </View>
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>About the destination</Text>
        <Text style={styles.descriptionText}>
          {description} This is a world-class travel location that offers breathtaking views and unforgettable experiences.
          Enjoy local cuisine, historical landmarks, and the vibrant culture of this unique destination.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)', // Subtle darken for white icons/text
  },
  headerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroTextContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 10,
    letterSpacing: -1,
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  locationText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  content: {
    padding: 24,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -30,
    backgroundColor: '#ffffff',
    minHeight: 500,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 16,
  },
  descriptionText: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 26,
    marginBottom: 32,
  },
  featuresContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 40,
  },
  featureItem: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  bookButton: {
    backgroundColor: '#0ea5e9',
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  bookButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
