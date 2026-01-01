
import Geolocation from '@react-native-community/geolocation';

export function getCurrentLocation(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      pos => {
        resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      err => reject(err),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  });
}
