![Medico - Doctor Appointment Booking App React Node](https://www.codester.com/static/uploads/items/000/052/52928/preview-xl.jpg)
# Medico - Doctor Appointment Booking App React Node

## Overview
Medico is a React Native app template designed. This application streamlines Employee processes, providing features for managing employee data, attendance tracking, payroll, and more. It is easy to install, use, and customize.

## Features
- Designed with React Native
- Ready to use
- Clean, understandable code
- Easy integration
- Separate files for each page & component
- Side menu navigation
- Bottom menu & tabs
- Modal support
- light/dark Theme
- Customizable color folder
- Input field & switch components
- Icons & images
- Dropdown menus
- Beautiful login, register & OTP screens
- Country code selection
- Home, profile, and search screens
- Favorites and rating system
- Notification system
- Language selection
- Logout functionality

## What You Get
- Medico
- Full Source Code
- Documentation
- Free Version Upgrades

## Requirements
### Prerequisites
- Node.js(version 20.17.0 or higher)
- npm (version 10.9.2 or higher)
- React Native CLI



## Contact Links

If you found this series helpful, please consider giving the **[repository](https://github.com/mah-shamim/medico-doctor-appointment-booking-app-react-node)** a star on GitHub or sharing the post on your favorite social networks 😍. Your support would mean a lot to me[!](https://chaindoorman.com/hzk8jsphf8?key=5ba736283dafd7f94a84865e3cc3d775)\
<a href="https://buymeacoffee.com/mah.shamim" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;box-shadow: 0px 3px 2px 0px rgba(190, 190, 190, 0.5) !important;-webkit-box-shadow: 0px 3px 2px 0px rgba(190, 190, 190, 0.5) !important;" ></a>

If you want more helpful content like this, feel free to follow me:

- **[LinkedIn](https://www.linkedin.com/in/arifulhaque/)**
- **[GitHub](https://github.com/mah-shamim)**


## Instructions
**Medico App Template Documentation**
**Created:** Dec 2024  
**Email:** [mah.shamim@gmail.com](mailto:mah.shamim@gmail.com)

---

## Table of Contents

- [1. Introduction](#introduction)
- [2. Prerequisites](#prerequisites)
- [3. Setup and Installation](#setup-and-installation)
- [4. Project Folder Structure](#project-folder-structure)
- [5. Customization Guide](#customization-guide)
- [6. Key Features](#key-features)
- [7. API Integration](#api-integration)
- [8. Themes (Light and Dark)](#themes-light-and-dark)
- [9. Fonts](#fonts)
- [10. Images](#images)
- [11. Language Files](#language-files)
- [12. Buttons Component](#buttons-component)
- [13. Troubleshooting and FAQs](#troubleshooting-and-faqs)
- [14. Support](#support)
- [15. Learn More](#learn-more)

---

## 1. Introduction

This React Native template is designed for **Medico**, a healthcare‑focused mobile application. It provides a robust foundation with ready‑to‑use components, theming support, multi‑language capabilities, and a well‑organized codebase. The template is built with React Native CLI and ensures seamless performance on Android and iOS platforms.

Whether you are starting a new project or integrating Medico into an existing app, this documentation will guide you through setup, customization, and usage.

---

## 2. Prerequisites

Make sure you have the following installed on your development machine:

- **Node.js** (version 20.17.0 or higher)
- **npm** (version 10.9.2 or higher) or **Yarn**
- **React Native CLI**
- **Android Studio** (for Android development) or **Xcode** (for iOS development) with the required SDKs and emulators/simulators

For a complete environment setup, refer to the official [React Native Environment Setup](https://reactnative.dev/docs/environment-setup) guide.

---

## 3. Setup and Installation

### Clone the repository (if not already done)

```bash
git clone <repository-url>
cd project-folder
```

### Install dependencies

```bash
npm install
# or
yarn install
```

### Link native dependencies (if needed)

```bash
npx react-native link
```

### Start Metro Bundler

Metro is the JavaScript bundler that ships with React Native. Open a terminal and run:

```bash
npm start
# or
yarn start
```

Keep Metro running in its own terminal.

### Run the app on Android

Open a **new** terminal and execute:

```bash
npm run android
# or
yarn android
```

### Run the app on iOS

```bash
npm run ios
# or
yarn ios
```

If everything is set up correctly, you should see the app running in your Android emulator or iOS simulator shortly.

---

## 4. Project Folder Structure

The source code is organized inside the `src/` directory:

```
src/
  ├── components/
  │    ├── commonComponents/       # Reusable UI components
  │    ├── FlatListRender/         # List rendering helpers
  ├── image/                       # Static image assets
  ├── images/                      # Additional images
  ├── Language/                    # JSON language files (en, fr, spa, ara)
  ├── redux/                       # Redux state management
  ├── routes/                      # Navigation stack
  ├── screens/                     # App screens (each screen in a separate folder)
  ├── styles/                      # Global style definitions
  ├── utils/                       # Utility files
       ├── Color.js                # Color constants
       ├── Colors.js               # Alternative color definitions
       ├── dimensions.js           # Screen dimensions
       ├── Fonts.js                # Font families
```

---

## 5. Customization Guide

### Changing Colors

Edit `src/utils/Color.js` or `src/utils/Colors.js` to update the global color palette:

```js
export const COLORS = {
  primary: '#3498db',
  secondary: '#2ecc71',
  // ... other colors
};
```

### Editing Fonts

Font families are defined in `src/utils/Fonts.js`. Update or replace them as needed:

```js
export const FONTS = {
  regular: 'Roboto-Regular',
  bold: 'Roboto-Bold',
};
```

### Modifying App Icons and Splash Screen

Replace the images in `src/image/` and `src/images/` with your own assets. The app uses the following images (see [Images](#images) section for details).

---

## 6. Key Features

- **Healthcare‑themed UI** – designed specifically for medical applications.
- **Time Management** – built‑in scheduling and calendar components.
- **Localization Support** – multi‑language files (English, French, Spanish, Arabic).
- **Offline Mode** – works seamlessly without an internet connection.
- **Light & Dark Themes** – fully themeable with easy toggle.
- **Redux State Management** – centralised store for app data.

---

## 7. API Integration

The template uses **Axios** for HTTP requests. You can find the base API configuration in the appropriate service file (e.g., `src/api/index.js`). Modify the `baseURL` to point to your backend:

```js
import axios from 'axios';

const API = axios.create({
  baseURL: 'https://api.example.com',
});

export default API;
```

To make authenticated requests, interceptors are already set up (if needed).

---

## 8. Themes (Light and Dark)

Two theme objects are defined in the `utils` folder. They are used throughout the app to style components dynamically.

### Light Theme

```js
export const lightTheme = {
  theme_background: '#4b4eeb',
  Light_theme_background: '#4b4eeb19',
  bottomTab: '#F8F7FB',
  // ... more color definitions ...
};
```

### Dark Theme

```js
export const darkTheme = {
  theme_background: '#4b4eeb',
  Light_theme_background: '#4b4eeb19',
  bottomTab: '#1b1c1c',
  // ... more color definitions ...
};
```

The current theme is selected based on a Redux state (`DarkReducer.isDarkMode`). You can toggle the theme by dispatching the appropriate action.

---

## 9. Fonts

The following font families are used in the project. Make sure they are linked properly (or replace them with your own):

```js
const Fonts = {
  Poppins_Regular: 'Poppins-Regular',
  Poppins_Medium: 'Poppins-Medium',
  Poppins_Bold: 'Poppins-Bold',
  Poppins_Italic: 'Poppins-Italic',
  Poppins_MediumItalic: 'Poppins-MediumItalic',
  Poppins_BoldItalic: 'Poppins-BoldItalic',
};
export default Fonts;
```

To use a font, import `Fonts` and apply it via the `fontFamily` style property.

---

## 10. Images

All static images are stored in `src/image/` and `src/images/`. They are imported and exported as an object for easy access:

```js
const images = {
  App_logo: require('./hundred.png'),
  Image_1: require('./hundred.png'),
  Image_2: require('./hundred.png'),
  // ... other images
};
export default images;
```

Replace these files with your own assets, ensuring the file names and paths remain consistent.

---

## 11. Language Files

Localization is handled using JSON files in the `src/Language/` folder. The following languages are supported by default:

```js
export { default as Fr } from './Fr.json';
export { default as Spa } from './Spa.json';
export { default as ara } from './ara.json';
export { default as en } from './en.json';
```

To add a new language, create a new JSON file and import it accordingly. The app uses a Redux state to manage the active language.

---

## 12. Buttons Component

A reusable `Buttons` component is provided. It uses the **React Native Elements** `Button` component and adapts to the current theme.

```jsx
import React, { useMemo } from 'react';
import { TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Fonts, Colors, darkTheme, lightTheme } from '../../utils';
import { Button } from '@rneui/themed';
import { useSelector } from 'react-redux';

function Buttons(props) {
  const isDarkMode = useSelector(state => state.DarkReducer.isDarkMode);
  const Colors = isDarkMode ? darkTheme : lightTheme;

  const { title, onPress, buttonStyle, buttonTextStyle, icon } = props;

  const styles = useMemo(() => StyleSheet.create({
    buttonStyle: {
      backgroundColor: Colors.theme_background,
      borderRadius: 8,
      width: '100%',
    },
    buttonTextStyle: {
      color: Colors.white_color,
      fontFamily: Fonts.Poppins_Medium,
      fontSize: 17,
    },
  }), [Colors]);

  return (
    <Button
      title={title}
      onPress={onPress}
      icon={icon}
      buttonStyle={[styles.buttonStyle, buttonStyle]}
      titleStyle={[styles.buttonTextStyle, buttonTextStyle]}
    />
  );
}

export default Buttons;
```

**Props:**

| Prop             | Type       | Description                              |
|------------------|------------|------------------------------------------|
| `title`          | `string`   | Text displayed on the button.            |
| `onPress`        | `function` | Callback when button is pressed.         |
| `buttonStyle`    | `object`   | Custom styles for the button container.  |
| `buttonTextStyle`| `object`   | Custom styles for the button text.       |
| `icon`           | `object`   | Icon component to display inside button. |

---

## 13. Troubleshooting and FAQs

### The app doesn’t build / Metro fails to start

- Ensure all dependencies are installed: run `npm install` (or `yarn install`) again.
- Clear the Metro bundler cache: `npm start --reset-cache` or `yarn start --reset-cache`.
- For Android, make sure the emulator is running or a device is connected.
- For iOS, run `cd ios && pod install` and then try again.

### The app crashes on launch

- Check if you have linked any native libraries properly.
- Verify that the required fonts and images are present.
- Look at the logs (Android: `adb logcat`, iOS: Xcode console) for detailed error messages.

### How do I change the app name and package name?

- For Android, modify `android/app/src/main/AndroidManifest.xml` and the package name in `android/app/build.gradle`.
- For iOS, change the bundle identifier in Xcode project settings.

---

## 14. Support

If you have any questions, encounter issues, or need assistance, please email:

**mah.shamim@gmail.com**

We’ll be happy to help you get the most out of this template.

---

## 15. Learn More

To learn more about React Native, check out the following resources:

- [React Native Website](https://reactnative.dev) – learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) – an overview of React Native and how to set up your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) – a guided tour of React Native basics.
- [Blog](https://reactnative.dev/blog) – read the latest official React Native blog posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) – the open‑source GitHub repository for React Native.

---

**Thank you for using the Medico App Template!**
