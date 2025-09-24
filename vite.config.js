import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'react-native': 'react-native-web',
      '@react-native-async-storage/async-storage': path.resolve(__dirname, 'src/utils/AsyncStorage.web.js'),
      'react-native-vector-icons': 'react-native-web',
      'react-native-screens': 'react-native-web',
      'react-native-safe-area-context': 'react-native-web',
      'react-native-gesture-handler': 'react-native-web',
    },
    extensions: ['.web.js', '.js', '.web.ts', '.ts', '.web.tsx', '.tsx', '.json'],
  },
  define: {
    global: 'globalThis',
    __DEV__: process.env.NODE_ENV !== 'production',
  },
  server: {
    port: 3000,
    open: true,
  },
  optimizeDeps: {
    include: ['react-native-web'],
    exclude: [
      'react-native-vector-icons',
      'react-native-screens', 
      'react-native-safe-area-context',
      'react-native-gesture-handler',
      'react-native-image-picker',
      'react-native-modal-dropdown'
    ],
  },
});