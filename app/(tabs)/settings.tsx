import { IconSymbol } from '@/components/ui/icon-symbol';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import * as MediaLibrary from 'expo-media-library';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();

  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [locationStatus, setLocationStatus] = useState<string | null>(null);
  const [mediaStatus, setMediaStatus] = useState<string | null>(null);

  const [isCameraVisible, setIsCameraVisible] = useState(false);
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const [locationData, setLocationData] = useState<Location.LocationObject | null>(null);
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    checkInitialPermissions();
  }, []);

  const checkInitialPermissions = async () => {
    try {
      const { status: loc } = await Location.getForegroundPermissionsAsync();
      // Note: checkPermissionsAsync (plural) is often safer, or use the hook version
      const { status: med } = await MediaLibrary.getPermissionsAsync();

      setLocationStatus(loc);
      setMediaStatus(med);
    } catch (error) {
      console.log("Permission check failed:", error);
    }
  };

  const requestCamera = async () => {
    if (cameraPermission?.status === 'granted') {
      setIsCameraVisible(true);
      return;
    }

    try {
      const { status } = await requestCameraPermission();
      if (status === 'granted') setIsCameraVisible(true);
    } catch (error) {
      Alert.alert('Error', 'Could not request camera access.');
    }
  };

  const requestLocation = async () => {
    if (locationStatus === 'granted') {
      fetchLocation();
      return;
    }

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationStatus(status);
      if (status === 'granted') fetchLocation();
    } catch (error) {
      Alert.alert('Error', 'Could not request location access.');
    }
  };

  const fetchLocation = async () => {
    setIsLocationLoading(true);
    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced
      });
      setLocationData(location);

      const geo = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (geo.length > 0) {
        const place = geo[0];
        const formattedAddress = `${place.streetNumber || ''} ${place.street || ''}, ${place.city}, ${place.region}`;
        setAddress(formattedAddress);
        Alert.alert('Current Location', `📍 ${formattedAddress}\n\nLat: ${location.coords.latitude.toFixed(4)}, Lon: ${location.coords.longitude.toFixed(4)}`);
      }
    } catch (error) {
      Alert.alert('Location Error', 'Unable to fetch your current position. Make sure GPS is enabled.');
    } finally {
      setIsLocationLoading(false);
    }
  };

  const requestMedia = async () => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      setMediaStatus(status);
      if (status === 'granted') Alert.alert('Success', 'Media library access enabled!');
    } catch (error) {
      Alert.alert('Error', 'Could not request media access.');
    }
  };

  const PermissionCard = ({
    title,
    desc,
    icon,
    onPress,
    status,
    color,
    delay,
    isLoading = false
  }: {
    title: string;
    desc: string;
    icon: string;
    onPress: () => void;
    status: string | null;
    color: string;
    delay: number;
    isLoading?: boolean;
  }) => {
    const isGranted = status === 'granted';

    return (
      <Animated.View
        entering={FadeInDown.delay(delay).springify()}
        layout={Layout.springify()}
      >
        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.7}
          onPress={onPress}
        >
          <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
            {isLoading ? (
              <ActivityIndicator color={color} size="small" />
            ) : (
              <IconSymbol name={icon as any} size={28} color={color} />
            )}
          </View>

          <View style={styles.textContainer}>
            <Text style={styles.cardTitle}>{isGranted ? `Use ${title.split(' ')[0]}` : title}</Text>
            <Text style={styles.cardDesc}>{isGranted ? `Access granted! Tap to open ${title.toLowerCase()}.` : desc}</Text>
          </View>

          <View style={[styles.statusBadge, isGranted && styles.grantedBadge]}>
            <IconSymbol
              name={isGranted ? "checkmark.circle.fill" : "arrow.right.circle.fill"}
              size={20}
              color={isGranted ? "#10b981" : "#94a3b8"}
            />
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(400)}>
          <Text style={styles.mainTitle}>App Settings & Control</Text>
        </Animated.View>
        <View style={styles.divider} />
        <Text style={styles.sectionHeading}>Device Permissions</Text>
        <PermissionCard
          title="Camera Access"
          desc="Take photos of your favorite destinations and log them in your trip diary."
          icon="camera.fill"
          color="#0ea5e9"
          status={cameraPermission?.status || null}
          onPress={requestCamera}
          delay={200}
        />

        <PermissionCard
          title="Location Services"
          desc="Discover nearby hotels, restaurants, and hidden spots automatically."
          icon="location.fill"
          color="#f43f5e"
          status={locationStatus}
          onPress={requestLocation}
          delay={400}
          isLoading={isLocationLoading}
        />

        <PermissionCard
          title="Media Library"
          desc="Save and share your high-quality travel memories with your friends."
          icon="photo.fill"
          color="#8b5cf6"
          status={mediaStatus}
          onPress={requestMedia}
          delay={600}
        />

        {/* Camera Modal */}
        <Modal
          visible={isCameraVisible}
          animationType="slide"
          transparent={false}
          onRequestClose={() => setIsCameraVisible(false)}
        >
          <View style={styles.cameraContainer}>
            <CameraView style={styles.camera} facing="back">
              <View style={styles.cameraHeader}>
                <TouchableOpacity
                  style={styles.cameraControl}
                  onPress={() => setIsCameraVisible(false)}
                >
                  <IconSymbol name="chevron.left" size={32} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cameraControl}
                  onPress={() => setIsCameraVisible(false)}
                >
                  <IconSymbol name="xmark.circle.fill" size={32} color="#fff" />
                </TouchableOpacity>
              </View>

              <View style={styles.cameraShutterContainer}>
                <TouchableOpacity style={styles.shutterButton} activeOpacity={0.7} />
              </View>
            </CameraView>
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingBottom: 40,
    paddingTop: 20,
  },
  greeting: {
    fontSize: 18,
    color: '#64748b',
    fontWeight: '500',
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0f172a',
    marginTop: 5,
    marginBottom: 15,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    width: '100%',
    marginBottom: 30,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
  },
  statusBadge: {
    marginLeft: 10,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  grantedBadge: {
    // Optional styling for when it's granted
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#64748b',
    lineHeight: 20,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  cameraHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  cameraControl: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraShutterContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  shutterButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    borderWidth: 6,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
});
