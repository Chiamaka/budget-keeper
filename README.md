# Budget Keeper App

This is an app that helps you keep track of your monthly budget. The user can set their monthly budget percentages. For instance, they can set how many percent for rent, for tithe, for spending etc.

## Features

The application has three main screens:

1. **Current Budget** - Where the current budget for the month lives
2. **History** - History of all the previous calculated budgets
3. **Settings** - Where the percentages are set. This can be changed at any time by the user

## Technology Stack

- **Framework**: [Expo](https://expo.dev/) - A framework for building React Native apps
- **UI Framework**: React Native with [Tamagui](https://tamagui.dev/) for cross-platform components
- **Navigation**: [Expo Router](https://expo.dev/routing) - File-based routing for React Native
- **Language**: TypeScript
- **Styling**: Tamagui components with theme support
- **Runtime**: Supports iOS, Android, and Web platforms

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Expo CLI (will be installed as a dependency)

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd budget-keeper
```

2. Install dependencies:

```bash
npm install
```

## Running the App

### Development Mode

Start the Expo development server:

```bash
npm start
```

This will display a menu where you can choose to run on:

- **iOS**: Press `i` to open in iOS simulator
- **Android**: Press `a` to open in Android emulator
- **Web**: Press `w` to open in web browser

### Platform-Specific Commands

Run on iOS:

```bash
npm run ios
```

Run on Android:

```bash
npm run android
```

Run on Web:

```bash
npm run web
```

## Building

To build the project for production, use the Expo build service. Refer to the [Expo documentation](https://docs.expo.dev/build/introduction/) for detailed instructions.

## Linting

Run the linter to check code quality:

```bash
npm run lint
```

## Project Structure

- `app/` - Main application screens and layouts
  - `(tabs)/` - Tab-based navigation screens (index, allocate, history, settings)
  - `_layout.tsx` - Root layout component
  - `modal.tsx` - Modal screen
- `components/` - Reusable React components
  - `ui/` - UI components (collapsible, icons, etc.)
- `constants/` - App constants (theme configuration)
- `hooks/` - Custom React hooks
- `assets/` - Images and other static assets
- `scripts/` - Utility scripts

## Development

The app uses:

- **Type Checking**: TypeScript for type safety
- **Code Quality**: ESLint for linting
- **Hot Reload**: Enabled by default with Expo for faster development
- **Themes**: Automatic light/dark mode support via `useColorScheme` hook
