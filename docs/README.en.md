# Financial Tracking — Developer Guide (English)

## Overview

Financial Tracking is a React Native (Expo) mobile app for recording income and expenses. The project uses **Redux Toolkit**, **React Navigation**, **TypeScript**, and **AsyncStorage** for local persistence.

### Implemented criteria (1–10)

| # | Area | Implementation |
|---|------|----------------|
| 1 | Architecture | Feature-based folders, Redux Toolkit slices & thunks |
| 2 | Screen sizes | `useWindowDimensions`, tablet/landscape layout hooks |
| 3 | Code quality | TypeScript strict mode, ESLint |
| 4 | Tests | Jest + unit tests for reducers and utils |
| 5 | Documentation | This guide + architecture notes below |
| 6 | Native features | AsyncStorage, Expo Haptics |
| 7 | Async operations | `createAsyncThunk` for hydrate/save/delete |
| 8 | Navigation | Bottom tabs + stack (React Navigation v7) |
| 9 | Performance | Memoized components, `FlatList`/`SectionList` tuning |
| 10 | UI/UX | Light/dark theme, i18n (EN/RU), responsive layout |
| 11 | State management | Centralized Redux store, sync status, selectors, listeners |
| 12 | Error handling | ErrorBoundary, error middleware, toast banner, rejectWithValue |
| 13 | Offline mode | NetInfo, offline banner, local-first + pending sync retry |

---

## Requirements

- **Node.js** 20.19.4+ (20 LTS recommended)
- **npm** 9+
- **Expo Go** with **SDK 54** support ([App Store](https://apps.apple.com/app/expo-go/id982107779) / [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent))
- **Android Studio** (emulator) / **Xcode 16.1+** (iOS simulator, macOS only)

> This project uses **Expo SDK 54** (React Native 0.81, React 19.1). Make sure Expo Go on your phone is updated to the latest version.

---

## Installation

```bash
cd mobile
npm install
```

---

## Running the app

### Start Metro bundler

```bash
npm start
```

Then choose a target in the Expo CLI:

| Key | Action |
|-----|--------|
| `a` | Open on Android emulator/device |
| `i` | Open on iOS simulator (macOS) |
| `w` | Open in web browser |
| Scan QR | Open in **Expo Go** on your phone |

### Platform shortcuts

```bash
npm run android
npm run ios
npm run web
```

### First launch

1. App loads persisted data from AsyncStorage.
2. Default categories are created on first run.
3. Use **+** to add income/expense transactions.

---

## Building the app

This project uses **Expo**. For local release builds you need native projects:

```bash
npm run prebuild
```

This generates `android/` and `ios/` folders.

### Android (debug APK)

```bash
cd android
./gradlew assembleDebug
```

APK path: `android/app/build/outputs/apk/debug/app-debug.apk`

On Windows:

```powershell
cd android
.\gradlew.bat assembleDebug
```

### Android (release)

Configure signing in `android/app/build.gradle`, then:

```bash
cd android
./gradlew assembleRelease
```

### iOS (macOS only)

```bash
cd ios
pod install
open FinancialTracking.xcworkspace
```

Build from Xcode: **Product → Archive**.

### EAS Build (recommended for production)

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android
eas build --platform ios
```

---

## Debugging

### React Native Debugger / Dev Menu

- **Android emulator:** `Ctrl+M` or `Cmd+M`
- **iOS simulator:** `Cmd+D`
- **Physical device:** shake the device

Options:

- **Debug JS Remotely** — attach Chrome DevTools
- **Show Element Inspector** — inspect layout
- **Enable Fast Refresh** — hot reload (on by default)

### Expo Dev Tools

When `npm start` is running, open the URL shown in the terminal (usually `http://localhost:8081`).

### Redux state

Install [Redux DevTools](https://github.com/reduxjs/redux-devtools) and add the enhancer in `src/app/store/index.ts` if needed during development.

### Logs

```bash
# Android logcat
npx react-native log-android

# iOS logs
npx react-native log-ios
```

With Expo:

```bash
npx expo start --dev-client
```

### Type checking & lint

```bash
npm run typecheck
npm run lint
```

### Tests

```bash
npm test
npm run test:coverage
npm run test:watch
```

---

## Project structure

```
src/
  app/           # store, navigation
  features/      # home, transactions, stats, settings
  shared/        # UI, hooks, services, utils, theme
  types/         # shared TypeScript types
App.tsx          # root component
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Metro cache issues | `npx expo start -c` |
| Module not found `@/...` | Restart Metro after changing `babel.config.js` |
| Android build fails | Run `npm run prebuild` again, check JDK 17 |
| iOS pod errors | `cd ios && pod install --repo-update` |

---

## State management (11)

- **Single store** in `src/app/store/index.ts` with feature slices
- **App-level UI state** in `uiSlice`: hydration, sync status, network, pending changes
- **Selectors** in `uiSelectors.ts` — use `selectAppStatus` for combined status
- **Persistence** via `persistAppState` / `hydrateApp` thunks
- **Network listener** auto-retries sync when connection is restored

## Error handling (12)

- `ErrorBoundary` catches React render errors
- `errorMiddleware` surfaces failed async actions as toast messages
- Thunks use `rejectWithValue` + `getErrorMessage()` for consistent messages
- Hydration failures show full-screen `ErrorView` with retry

## Offline mode (13)

- `@react-native-community/netinfo` monitors connectivity
- `OfflineBanner` shown when offline or sync is pending
- CRUD works locally; data persists to AsyncStorage when possible
- `pendingSync` flag + automatic retry via `syncPendingChanges` when online

---

## Planned (criteria 14–15)

- Biometric app lock (Secure Store)
- Production deployment pipeline (EAS CI/CD)
