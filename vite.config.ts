import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: [
      '@granite-js/react-native',
      '@react-native',
      'react-native',
      'react-native-video',
      'react-native-webview',
    ],
  },
});
