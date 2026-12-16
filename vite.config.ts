/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { offline } from './offline-plugin';

// Relative Pfade: Die App läuft unter ihrer eigenen Subdomain, unter der alten Adresse
// https://<nutzer>.github.io/silhouette/ und lokal, ohne dass sich etwas ändern muss.
export default defineConfig({
  base: './',
  plugins: [preact(), offline()],
  build: {
    rollupOptions: {
      // Zwei Einstiegspunkte: die eigentliche App und die Testseite für Stufe 0.
      input: {
        main: 'index.html',
        cutterTest: 'cutter-test.html',
      },
    },
  },
  worker: {
    format: 'es',
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
});
