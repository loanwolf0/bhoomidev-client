import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'Bhoomidev',
  webDir: 'build',
  server: {
    url: 'http://10.72.105.170:3000',
    cleartext: true,
    hostname: '10.72.105.170'
  },
  android: {
    allowMixedContent: true,
    buildOptions: {
    }
  },
  plugins: {
    // CapacitorHttp: { // This plugin is now included by default in Capacitor 3+
    //   enabled: true
    // },
    LocalNotifications: { // Example of another useful plugin
      smallIcon: "ic_stat_icon_config_sample",
      iconColor: "#488AFF",
      sound: "beep.wav",
    }
  }
};

export default config;