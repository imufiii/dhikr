# Home Screen Widget Setup

The home screen widget shows the next prayer time on the device's home screen. To enable it, you need to create a development build (ejecting from Expo's managed workflow is not required, but a development build is).

## What's Been Done

1. **Utility layer** (`src/utils/homeScreenWidget.ts`):
   - Handles widget data updates
   - Stores prayer time data for widget access
   - Works on both iOS and Android

2. **Hook integration** (`src/hooks/usePrayerTimes.ts`):
   - Automatically updates widget whenever prayer times change
   - Updates on app startup, location changes, and every minute

3. **Native widget files**:
   - **iOS** (`ios/DhikrWidget/DhikrWidget.swift`): Swift widget with proper theming
   - **Android** (`android/app/src/main/java/com/imufiii/dhikr/DhikrWidgetProvider.kt`): Widget provider

## To Complete Setup

### Option 1: Development Build (Recommended)

```bash
# Install EAS if not already
npm install -g eas-cli

# Create a development build
eas build --platform ios --profile development
# or
eas build --platform android --profile development

# Run on simulator/device
eas build:run
```

### Option 2: Bare React Native (If Ejecting)

If you decide to eject to bare React Native:

1. Run: `npx expo prebuild --clean`
2. Open Xcode: `open ios/dhikr.xcworkspace`
3. Add widget target in Xcode
4. Connect Android widget in `AndroidManifest.xml`

### iOS-Specific Steps

1. In Xcode, create a new WidgetKit Extension target
2. Replace the generated Swift file with `ios/DhikrWidget/DhikrWidget.swift`
3. Add App Groups capability to both main app and widget target:
   - Identifier: `group.com.imufiii.dhikr`
4. Install shared storage package:
   ```bash
   npm install react-native-shared-group-preferences
   npx expo install react-native-shared-group-preferences
   ```

### Android-Specific Steps

1. Register widget in `AndroidManifest.xml`:
```xml
<receiver android:name=".DhikrWidgetProvider"
    android:exported="true">
    <intent-filter>
        <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
    </intent-filter>
    <meta-data
        android:name="android.appwidget.provider"
        android:resource="@xml/widget_info" />
</receiver>
```

2. Create `android/app/src/main/res/xml/widget_info.xml`:
```xml
<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="110dp"
    android:minHeight="110dp"
    android:updatePeriodMillis="3600000"
    android:previewImage="@drawable/preview"
    android:initialLayout="@layout/widget_layout"
    android:resizeMode="none"
    android:widgetCategory="home_screen" />
```

3. Create colors: Add to `android/app/src/main/res/values/colors.xml`:
```xml
<color name="widget_bg">#111C2A</color>
```

## How It Works

1. App calculates next prayer time using the user's location and selected prayer method
2. Updates widget data every minute or on location change
3. Widget reads data from shared container (iOS) or SharedPreferences (Android)
4. Widget UI displays prayer name and time in gold text on dark background
5. Widget size: Small (110x110dp on Android, systemSmall on iOS)

## Testing

- **iOS**: Run app on simulator, swipe to widget page, add Dhikr widget
- **Android**: Run app on simulator/device, long-press home screen, add Dhikr widget

## Limitations (Managed Expo)

Without a development build, widgets won't update because:
- Expo Go doesn't support native widget extensions
- App Groups (iOS) and SharedPreferences (Android) require native code
- A development build bundles your native code with your React Native code

Build with `eas build` to enable widgets!
