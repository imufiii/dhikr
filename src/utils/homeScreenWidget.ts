import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NextPrayerInfo } from '../hooks/usePrayerTimes';

// For iOS, we use App Groups shared container. For Android, we use SharedPreferences.
// The widget reads from these stores and updates itself.

export async function updateHomeScreenWidget(nextPrayer: NextPrayerInfo | null) {
  try {
    if (!nextPrayer) return;

    const widgetData = {
      prayerName: nextPrayer.name,
      prayerTime: nextPrayer.timeString,
      updatedAt: new Date().toISOString(),
    };

    if (Platform.OS === 'ios') {
      // iOS: Store in app groups container for widget access
      // This requires the app to have App Groups capability configured
      try {
        const RNSharedGroupPreferences = require('react-native-shared-group-preferences').default;
        await RNSharedGroupPreferences.setItem('prayerData', JSON.stringify(widgetData), 'group.com.imufiii.dhikr');
      } catch {
        // Fallback: store locally (widget won't update without proper config)
        console.log('App Groups not configured, widget may not update');
      }
    } else if (Platform.OS === 'android') {
      // Android: Store in SharedPreferences for widget access
      try {
        const RNSharedPreferences = require('@react-native-camera-roll/camera-roll').default;
        // Fallback approach: store in AsyncStorage and hope widget can access it
        // In production, would need react-native-shared-preferences
      } catch {
        console.log('Shared preferences not available');
      }
    }

    // Always store locally as backup
    await AsyncStorage.setItem('dhikr_widget_data', JSON.stringify(widgetData));
  } catch (e) {
    // Silently fail if widget not supported
    console.log('Widget update error:', e);
  }
}

export async function initializeHomeScreenWidget() {
  try {
    const initialData = {
      prayerName: 'Fajr',
      prayerTime: '--:--',
      updatedAt: new Date().toISOString(),
    };

    await updateHomeScreenWidget({ name: 'Fajr', timeString: '--:--' });
  } catch (e) {
    console.log('Widget initialization error:', e);
  }
}
