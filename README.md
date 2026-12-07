# React Native Practical

This project contains all four practical tasks in a single Expo (React Native, TypeScript) app. Each task has its own screen, and a menu screen lets you open any of them.

## How the app is organised

`App.tsx` keeps track of which screen is showing and switches between them. It starts on the menu (`HomeScreen`). Tapping a button opens that task's screen, and the back button on each screen returns to the menu.

| Screen | File | What it shows |
| --- | --- | --- |
| Menu | `src/screens/HomeScreen.tsx` | Four buttons, one per task |
| Task 1 | `src/screens/Task1List.tsx` | 1,000 items in a `ScrollView` vs a `FlatList` |
| Task 2 | `src/screens/Task2Layout.tsx` | Flexbox layout: fixed header, scrollable body, fixed footer |
| Task 3 | `src/screens/Task3Card.tsx` | Student information card with iOS shadow and Android elevation |
| Task 4 | `src/screens/Task4Theme.tsx` | Components styled from a central `theme.ts` |

## Project structure

```
Assignment/
  App.tsx                  # switches between the 4 screens
  assets/                  # images (hero image for Task 2)
  src/
    theme.ts               # design tokens (Task 4)
    components/
      BackBar.tsx          # "Menu" back bar used on several screens
      Header.tsx           # themed component (Task 4)
      Card.tsx             # themed component (Task 4)
      Button.tsx           # themed component (Task 4)
    screens/
      HomeScreen.tsx
      Task1List.tsx
      Task2Layout.tsx
      Task3Card.tsx
      Task4Theme.tsx
```

## The four tasks

### Task 1: List performance
Renders the same 1,000 items using both `ScrollView` and `FlatList`. A toggle at the top switches between them and shows the mount time. Scroll performance was compared using React Native's Performance Monitor.

**Observations:** _add your FPS and mount time results here_

### Task 2: Flexbox layout
Recreates the provided layout using only Flexbox. The header (total investment card) and footer (tab bar) stay fixed, while the body (hero image and content) scrolls inside a `ScrollView` with `flex: 1`.

### Task 3: Platform styling
A student information card whose shadow is set with `Platform.select`:
- **iOS:** `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`
- **Android:** `elevation`

**Differences observed:** _add your comparison of the iOS and Android results here_

### Task 4: Design token system
`src/theme.ts` stores the colours, spacing, font sizes and border radii. Three components (`Header`, `Card`, `Button`) were refactored to read their values from the theme instead of hardcoded numbers and colours.

## Screenshots

_Add your screenshots here, for example:_

```
screenshots/
  task1-scrollview.png
  task1-flatlist.png
  task2-layout.png
  task2-original.png
  task3-ios.png
  task3-android.png
  task4-components.png
```

## How to run

```bash
npm install
npx expo install react-native-safe-area-context @expo/vector-icons
npx expo start
```

Then:
- Scan the QR code with the **Expo Go** app on your phone, or
- Press `a` to open the Android emulator, or
- Press `i` to open the iOS simulator (macOS only).

## Tech

- Expo with React Native
- TypeScript
- `react-native-safe-area-context`
- `@expo/vector-icons`
