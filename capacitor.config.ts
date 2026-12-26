import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.level29ent.godlight',
  appName: 'Godlight',
  webDir: 'out',
  backgroundColor: '#060817',
  ios: {
    contentInset: 'never',
    scrollEnabled: false,
    backgroundColor: '#060817',
  },
  android: {
    backgroundColor: '#060817',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#060817',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#060817',
      overlaysWebView: true,
    },
  },
}

export default config
