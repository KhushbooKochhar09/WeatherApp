// src/utils/location.ts
import { Platform, Alert, Linking } from 'react-native';
import { check, request, PERMISSIONS, RESULTS, openSettings } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';

/**
 * Ensure iOS location permission. 
 * On Android → will throw (since not supported in this setup).
 */
export async function ensureLocationPermission(): Promise<boolean> {
  if (Platform.OS !== 'ios') {
    throw new Error('Location permission flow is only implemented for iOS in this project.');
  }

  // Explicitly request authorization (iOS only)
  Geolocation.requestAuthorization('whenInUse');

  const status = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

  if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) return true;

  if (status === RESULTS.DENIED) {
    const req = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
    return req === RESULTS.GRANTED || req === RESULTS.LIMITED;
  }

  if (status === RESULTS.BLOCKED) {
    Alert.alert(
      'Location permission required',
      'Please enable location permission in Settings to get your local weather.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => openSettings() },
      ]
    );
    return false;
  }

  return false;
}

/**
 * Get current position after ensuring iOS permission.
 */
export async function getCurrentPosition(): Promise<Geolocation.GeoPosition> {
  const ok = await ensureLocationPermission();
  if (!ok) throw new Error('Location permission not granted');

  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      position => resolve(position),
      error => reject(error),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  });
}
