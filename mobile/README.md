# SmartMart – Android Mobile Application

The Android mobile application for the Smart Supermarket Assistant project, built using **React Native and Expo SDK 58**.

## Features

- Home screen with grocery categories and featured products.
- Product browsing, search and category filtering.
- Shopping list management.
- Estimated basket total and item completion tracking.
- User profile and preferences.
- English and Nepali language support.
- Light, dark and system appearance modes.
- Address management with map and current location.
- Help and Contact Us screens.
- Rate App interface.

## Technology Stack

- React Native
- Expo SDK 58
- JavaScript
- Expo Router
- React Context API
- React Native Maps
- AsyncStorage

## Prerequisites

Before running the application, install:

- Node.js
- npm
- Expo Go (on a compatible Android device), or an Android emulator.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/prometheus-log/Smart-Supermarket-Assistant-App.git
```

### 2. Switch to the Android development branch

```bash
cd Smart-Supermarket-Assistant-App
git checkout feature/android-mobile-app
```

### 3. Navigate to the mobile directory

```bash
cd mobile
```

### 4. Install dependencies

```bash
npm install
```

### 5. Start the Expo development server

```bash
npx expo start
```

### 6. Run on Android

- Scan the QR code using Expo Go if your installed Expo Go version supports SDK 58.
- Alternatively, press `a` to launch an available Android emulator.

## Project Structure

```text
mobile/
├── src/
│   ├── app/
│   │   ├── (tabs)/
│   │   └── product/
│   ├── components/
│   ├── context/
│   └── services/
├── assets/
├── app.json
├── package.json
└── index.js
```

## Current Development Status

The initial Android UI and navigation are implemented.

- Product and shopping list screens currently use sample data.
- Backend/API integration is pending coordination with the backend team.
- Help, contact and rating interfaces are currently demonstration UI features.

## Development Branch

`feature/android-mobile-app`

## Latest Commit

`9929c92` – Build SmartMart mobile app screens and support features