import Geolocation, { GeoPosition } from 'react-native-geolocation-service';
import {
  PERMISSIONS,
  RESULTS,
  request,
  check,
  openSettings,
} from 'react-native-permissions';
import { Platform } from 'react-native';

export type Coordinates = { latitude: number; longitude: number };

export class LocationService {
  static async requestWhenInUsePermission(): Promise<boolean> {
    const permission = Platform.select({
      ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      default: undefined,
    });

    if (!permission) return false;
    const current = await check(permission);
    if (current === RESULTS.GRANTED || current === RESULTS.LIMITED) {
      return true;
    }
    if (current === RESULTS.BLOCKED) {
      return false;
    }
    const result = await request(permission);
    return result === RESULTS.GRANTED || result === RESULTS.LIMITED;
  }

  static async getCurrentCoordinates(): Promise<Coordinates> {
    return new Promise<Coordinates>((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (pos: GeoPosition) =>
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          }),
        error => reject(error),
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
          forceRequestLocation: true,
          showLocationDialog: true,
        },
      );
    });
  }

  static async openAppSettings(): Promise<void> {
    try {
      await openSettings();
    } catch {}
  }
}
