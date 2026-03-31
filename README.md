# TravelMate 🌍

> A feature-rich travel companion mobile application built with **React Native (Expo)**. Discover destinations, plan itineraries, log trips, and share experiences.

---

## 📱 Screenshots

| Home | Trips | Profile | Settings |
|------|-------|---------|----------|
| Destination feed with search | Trip planner with Add Trip modal | User stats and menu | Device permissions & camera |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js v20](https://nodejs.org/) (use `nvm` — `.nvmrc` is included)
- [Expo Go](https://expo.dev/go) app on your phone **or** an iOS/Android emulator
- [Git](https://git-scm.com/)

```bash
# 1. Install correct Node version
nvm install   # reads .nvmrc automatically
nvm use

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start -c
```

Scan the QR code with **Expo Go** (Android) or the **Camera app** (iOS).

---

## 🗂️ Project Architecture

```
myApp/
├── app/                        # Expo Router file-based routes
│   ├── _layout.tsx             # Root layout — ThemeProvider, SplashScreen
│   ├── index.tsx               # Entry point — onboarding gate
│   ├── (welcome)/
│   │   └── onboarding.tsx      # 3-step onboarding carousel
│   ├── (auth)/
│   │   └── login.tsx           # Login screen (KeyboardAvoidingView)
│   ├── (tabs)/
│   │   ├── _layout.tsx         # Bottom tab navigator (4 tabs)
│   │   ├── index.tsx           # Home — destination feed
│   │   ├── explore.tsx         # Explore tab
│   │   ├── trips.tsx           # Trips — Add/Delete trip planner
│   │   ├── profile.tsx         # Profile — stats and settings menu
│   │   └── settings.tsx        # Device permissions & camera/location
│   └── (details)/
│       └── destination/[id].tsx # Destination detail hero screen
├── assets/
│   ├── animations/             # Lottie JSON animations
│   ├── fonts/                  # Custom font files (drop .ttf here)
│   └── images/                 # App icons, splash, adaptive icons
├── components/
│   ├── Onboarding/             # OnboardingItem, Paginator
│   ├── common/                 # Skeleton, SplashScreenAnimation
│   └── ui/                     # IconSymbol (SF Symbols → Material Icons)
├── constants/
│   └── theme.ts                # Design tokens — Colors, AppLightTheme, AppDarkTheme
├── hooks/
│   ├── use-back-handler.ts     # Android hardware back button hook
│   ├── use-color-scheme.ts     # System appearance hook
│   └── use-theme-color.ts      # Per-component themed color helper
├── .nvmrc                      # Node version pin (v20)
├── .gitignore
├── app.json                    # Expo config — icons, splash, permissions
├── package.json
└── tsconfig.json
```

---

## ✅ PRD Requirements Status

| # | Requirement | Status |
|---|-------------|--------|
| 01 | Splash Screen & App Branding | ✅ Done |
| 02 | Onboarding Flow & Screen Transitions | ✅ Done |
| 02 | Tab Navigation (Home, Explore, Trips, Profile) | ✅ Done |
| 03 | Layout & Responsive Design | ✅ Done (Flexbox, SafeAreaView, landscape grid) |
| 04 | Keyboard Avoiding Behaviour | ✅ Done (KeyboardAvoidingView + tap-dismiss) |
| 05 | Status Bar Management | ✅ Done (per-screen, translucent on hero) |
| 06 | Hardware Back Button (Android) | ✅ Done (exit dialog on root tabs) |
| 07 | Permissions & Device APIs | ✅ Done (Camera, Location, Media Library) |
| 08 | App Icons, Assets & Theming | ✅ Done (light/dark tokens, custom icon) |

---

## 🎨 Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React Native + Expo SDK 54 |
| Navigation | Expo Router v6 (file-based) |
| Animations | React Native Reanimated v4 + Lottie |
| Theming | React Navigation ThemeProvider + custom tokens |
| Storage | AsyncStorage |
| Permissions | expo-camera, expo-location, expo-media-library |
| Icons | SF Symbols (iOS) / Material Icons (Android) |
| Language | TypeScript |

---

## 🛠️ Key Scripts

```bash
npm start              # Start Expo development server
npm run android        # Open on Android emulator
npm run ios            # Open on iOS simulator
npm run web            # Open in browser
npm run lint           # Run ESLint
```

---

## 📋 Known Limitations

- **Media Library on Expo Go (Android):** Full media access requires a development build due to Android 13+ split permissions. Use `npx expo run:android` for full testing.
- **Android SDK:** If you see `spawn adb ENOENT`, install Android Studio and set `ANDROID_HOME`. For physical device testing via QR code, this can be ignored.
- **Shared Element Transitions:** Currently using fade transitions. Full shared-element hero transitions require `react-native-shared-element`.

---

## 📄 License

MIT © TravelMate
