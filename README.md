# Solar Shop Expo App

A React Native mobile application built with Expo SDK 48. It allows users to browse and buy high-quality solar products. It includes Firebase Authentication for user accounts.

## Features
- **Firebase Auth**: Login and Sign-up screens.
- **Product Feed**: Browse solar products (panels, inverters, battery banks, etc.) with prices.
- **Product Details**: Detailed view for each product.
- **Modern UI**: Clean and warm aesthetics themed around clean energy.

## Project Structure
- `App.js`: Entry point setting up the stack navigation.
- `screens/`: Contains Login, Signup, Home, and Detail screens.
- `assets/`: Contains local images and logos for products.
- `firebase.js`: Firebase configuration and initialization.
- `colors.js`: Consistent color palette used throughout the app.
- `mockData.js`: Local mock data representing solar products.

## How to Run locally

### 1. Install Dependencies
Run the following command to install the required packages:
```bash
npm install --legacy-peer-deps
```

### 2. Start the Dev Server
To start the Expo development server, run:
```bash
npx expo start
```

### 3. Connection Modes

- **For local development (web)**:
  Run `npx expo start --web` to run in the web browser. Or press `w` in the terminal after starting.
  
- **For Expo Go (Android/iOS)**:
  Make sure your mobile device and PC are connected to the same Wi-Fi network. Scan the QR code displayed in the terminal using the **Expo Go** app (or the camera app on iOS).
  
  *Note: If you run into network restrictions or firewalls blocking local connections, run the server in **tunnel mode**:*
  ```bash
  npx expo start --tunnel
  ```
