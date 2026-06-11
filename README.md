# CalorAI Taste Profile

A premium, editorial React Native (Expo) application built in a strict Light Mode theme. It implements a 3-screen food card swiper flow that analyzes swiping choices to generate a personalized "Taste DNA" profile.

## Theme & Design Aesthetics
- **Backgrounds:** Pure white (`#FFFFFF`) or off-white (`#FAFAF8`)
- **Surfaces:** Warm-gray surfaces (`#F2F0EB`)
- **Accent:** Premium single green accent (`#3B7D3A`)
- **Typography:** Heavy Editorial Serif headline font (`Playfair Display`) with standard system sans-serif fallbacks.
- **Card Effect:** Glassmorphism frosted white (`rgba(255, 255, 255, 0.85)`) card with soft `rgba(0,0,0,0.06)` shadows (native elevation fallback for Android).

## Features
1. **Intro Screen:** Rounded 3x3 category emoji grid, slide-up animations, serif styling.
2. **Swipe Screen:** Live category filter chips, dual-card stack illusion, spring-loaded swipe gestures with 15-degree rotation mapping, undo button, and automated navigation.
3. **Results Screen:** Count-up stat row numbers, personality type analyzer ("The Protein King", "The Green Machine", "The Comfort Seeker", "The Explorer"), and horizontal scroll rows showing thumbnails of loved and passed food items.

---

## Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd calorai-taste-profile
   ```

2. **Install all package dependencies:**
   ```bash
   npm install
   ```

3. **Start the Expo Dev Server:**
   - Normal LAN mode (requires direct connection):
     ```bash
     npx expo start
     ```
   - **Tunnel mode** (highly recommended if you encounter local Wi-Fi connectivity or isolation issues):
     ```bash
     npx expo start --tunnel
     ```

4. **Launch on devices:**
   - Install the **Expo Go** app on your iOS or Android device.
   - Scan the terminal's **QR Code** using your phone's camera (iOS) or the Expo Go app (Android).
   - Press `i` to launch in the iOS Simulator (requires macOS/Xcode), or `a` to launch in the Android Emulator.

---

## Building Standalone Apps for iOS and Android (EAS Build)

We use **EAS Build** (Expo Application Services) to compile and build standalone installable files for both Android and iOS.

### Step-by-Step Instructions:

1. **Install the EAS CLI globally:**
   ```bash
   npm install -g eas-cli
   ```

2. **Log in to your Expo account:**
   ```bash
   eas login
   ```

3. **Link your project to your Expo account:**
   ```bash
   eas build:configure
   ```
   *(Select **All** when prompted. This links the project and automatically adds a `projectId`, `bundleIdentifier` for iOS, and `package` for Android into your configurations)*

4. **Trigger the builds:**
   - **For Android Standalone APK:**
     We have pre-configured `eas.json` with a `preview` profile setting the build output to APK. Trigger the build using:
     ```bash
     eas build --platform android --profile preview
     ```
     *(EAS will queue and compile the APK in the cloud. Once completed, the CLI will output a direct download link and a QR code to download the `.apk` file onto your device)*

   - **For iOS Simulator Build (.tar.gz / .app):**
     If you do not have a paid Apple Developer Account, you can build an iOS simulator build. We have pre-configured the `preview` profile to support this:
     ```bash
     eas build --platform ios --profile preview
     ```
     *(EAS will generate a `.tar.gz` archive containing the simulator-compatible `.app` file that you can download and drag-and-drop directly onto your Mac's Xcode iOS Simulator)*

   - **For iOS Production (App Store / TestFlight):**
     If you have a paid Apple Developer Account, you can run:
     ```bash
     eas build --platform ios --profile production
     ```
     *(EAS will prompt you to log in with your Apple credentials to generate the necessary signing profiles automatically)*
