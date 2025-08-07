import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.ac.unpam.unpambike',
  appName: 'UNPAM Bike',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: true
  },
  plugins: {
    Camera: {
      permissions: ['camera', 'photos']
    },
    Geolocation: {
      permissions: ['location', 'coarse-location'],
      enableHighAccuracy: true
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert']
    },
    Haptics: {},
    Share: {},
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#1E3A8A",
      showSpinner: true,
      spinnerColor: "#ffffff"
    }
  },
  android: {
    allowMixedContent: true,
    captureInput: true,
    webContentsDebuggingEnabled: true,
    backgroundColor: '#1E3A8A',
    overrideUserAgent: 'UNPAM-Bike-App',
    appendUserAgent: 'UNPAM-Bike-App/1.0.0'
  }
};

export default config;
