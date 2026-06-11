# CalorAI Taste Profile

A premium, gesture-driven React Native (Expo SDK 54) mobile application designed for both iOS and Android. Recreated with pixel-perfect accuracy from the CalorAI Figma designs, it features a modern frosted-glass card aesthetic, 60fps card swiping physics, a custom dynamic "Taste DNA" results parser, and a floating navigation dock.

## 🚀 Standalone Build Links (Expo EAS)

For quick testing and evaluation, download the standalone build artifacts generated via EAS Build:
- **🍏 iOS Simulator Build:** [Download iOS Build (Expo)](https://expo.dev/accounts/abhijeet_k3/projects/calorai-taste-profile/builds/ccdc7959-5c55-48d9-902f-30f09d2280f1)
- **🤖 Android APK Build:** [Download Android APK Build (Expo)](https://expo.dev/accounts/abhijeet_k3/projects/calorai-taste-profile/builds/5b170abb-ce74-4a71-9d8c-80e58bfb0313)

## 🎨 Design System & Aesthetics
- **Theme:** Ultra-sleek dark mode.
- **Backgrounds:** Deep space-black/dark-blue (`#080B10`)
- **Surfaces:** Solid glassmorphic cards (`#15181F`) to prevent stack bleed-through, and translucent bottom dock capsules (`rgba(28, 30, 36, 0.85)`).
- **Accents:** Vibrant neon mint green (`#2AD178`) for call-to-actions, checkmarks, likes, and active tab highlights.
- **Typography:** Modern typography using standard system sans-serif font families (Inter/Outfit style).
- **Icons:** Premium vector icons provided via `@expo/vector-icons` (Ionicons and MaterialCommunityIcons).

---

## 📱 Core Screens
1. **Intro Screen**: Left-aligned headline below the back button. Features the "Build Your Taste Profile" glass welcome card with a 😋 emoji, user instructions, and a green CTA button.
2. **Swipe Screen**: Immersive vertical layout with a thin spring-loaded progress bar at the top, a 2-card interactive swipe stack (featuring 3D rotation and dynamic LIKE/DISLIKE stamp overlays), and a 4-button controller at the bottom (✕ Dislike, ? Not Sure, ★ Super Like, ❤ Like).
3. **Results Screen**: Personal analysis including:
   - **Key Highlights Carousel**: Dynamic badges (e.g., 🥩 Carnivore, 🇮🇹 Italian Food, 🍇 Fruit-Lover) computed in real-time from the liked items.
   - **Lifestyle & Goals**: Checklist with neon green icons.
   - **Foods You Love**: A list of liked items with electric blue hearts (`#35A0FC`).

---

## 🛠️ Installation & Setup (Expo Go)

1. **Navigate to the project directory:**
   ```bash
   cd calorai-taste-profile
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the Expo Dev Server:**
   ```bash
   npx expo start
   ```
   *Note: If you run into Wi-Fi connectivity or network isolation issues on local networks, run using **tunnel mode**:*
   ```bash
   npx expo start --tunnel
   ```
4. **Run on a Device or Emulator:**
   - Install **Expo Go** on your iOS (App Store) or Android (Google Play Store) device.
   - Scan the terminal's **QR Code** using your phone's camera (iOS) or the Expo Go app (Android).
   - Press `i` to launch in the iOS Simulator (macOS/Xcode required), or `a` to run in the Android Emulator.

---

## 📦 Libraries Used & Rationale

- **`react-native-gesture-handler`**: Handles pan gestures for swiping cards. We chose this over native responders to guarantee responsiveness and direct gesture manipulation.
- **`react-native-reanimated`**: Drives 60fps animations for swiping (translations, rotation interpolations, overlay opacity, and stack card scaling). Runs animations on the UI thread to prevent lag when the JavaScript thread is busy.
- **`@react-navigation/native` & `@react-navigation/native-stack`**: Standard industry-standard library for native-feeling screen-to-screen transitions and navigation stacks.
- **`@expo/vector-icons`**: Bundles high-quality vector iconography (Ionicons and MaterialCommunityIcons) for the action buttons and bottom dock without adding custom image asset sizes.
- **`expo-status-bar`**: Direct control over system status bars (switched to `light` to match the dark theme).

---

## 🔄 Platform Differences & Fallbacks (iOS vs. Android)

- **Frosted Glass / Backdrop Blur**: Android does not natively support CSS-style backdrop filters or iOS-style `BlurView` in standard rendering engines. To achieve visual parity:
  - **Android Fallback**: Cards and the bottom dock use a solid dark surface color (`#15181F` / `rgba(28, 30, 36, 0.95)`) paired with a very thin white border (`rgba(255, 255, 255, 0.09)`) and elevated drop shadows. This creates an identical card border highlight, mimicking the glass reflection flawlessly without any render distortion or lag.
  - **iOS Fallback**: Configured with matching transparent overlays.
- **Shadows & Elevation**: iOS uses shadow parameters (`shadowColor`, `shadowRadius`, etc.), while Android requires native `elevation`. We defined custom shadow helpers in `theme.ts` that platform-select the appropriate rendering method.
- **Top Safe Area Spacing**: Implemented `Platform.OS === 'ios'` conditional spacing in headers and bottom padding in navigation docks to prevent overlap with the dynamic island / status bar at the top, and home swipe indicator at the bottom.

---

## ⚖️ Assumptions & Trade-offs

- **Static Database (`foods.json`)**: We assumed the local database represents the static catalog. We structured categories ("Protein", "Carb", "Vegetable", "Other") so we could dynamically compute the results profile in real-time.
- **Card Stacking Depth**: Instead of rendering all 30 cards in a pile (which leads to significant memory overhead and freezes), we implemented a **2-card stack render system** where card index `0` is active and card index `1` is ready behind it. When a swipe is complete, the list is popped and index `1` becomes the new active card.
- **No Native Blur View Dependency**: We avoided injecting extra native C-based blur libraries on Android that can cause instability or crashes inside Expo Go, opting instead for custom translucent styles that are extremely reliable and performant.

---

## ⏱️ Time Breakdown (Total: 6.5 Hours)

- **Hour 1**: Project initialization, environment setup, and dependency configurations (Expo SDK 54, Reanimated, Gesture Handler).
- **Hour 2**: Constants setup (theme colors, shadows, typography) and writing the dynamic `useSwipeStore` Context.
- **Hour 3**: UI Component Implementation: Custom floating `BottomDock`, responsive `ActionButtons`, and static `ProfileBadge`.
- **Hour 4**: Swiping Physics and card gesture calculations (rotation interpolation, drag offsets, state resets).
- **Hour 5**: Screen development (Intro Screen, Swipe Stack Screen, Results Screen).
- **Hour 6**: Layout alignment refinement (Figma match - left alignment, paddings, dock vertical stacking), testing, and code clean-ups.
- **Hour 0.5**: Documentation, commit history generation, and recording preparations.

---

## 🤖 AI Tool Usage

This project was built in partnership with **Antigravity (Google DeepMind)**:
- **How it helped**: The AI acted as a pair programmer, automating component boilerplate code, managing step-by-step refactors, ensuring code correctness with TypeScript compilation checks, and helping isolate and fix coordinate freeze issues in the card stack animations.

---

## 🚀 Building Standalone Apps (EAS Build)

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
   *(Select **All** when prompted)*
4. **Trigger the builds:**
   - **For Android Standalone APK:**
     ```bash
     eas build --platform android --profile preview
     ```
   - **For iOS Simulator Build:**
     ```bash
     eas build --platform ios --profile preview
     ```
   - **For iOS Production (App Store):**
     ```bash
     eas build --platform ios --profile production
     ```
