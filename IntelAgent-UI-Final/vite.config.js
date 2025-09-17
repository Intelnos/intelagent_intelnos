import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for IntelAgent UI.  This file tells Vite to use
// the React plugin so that JSX files are automatically transformed.
export default defineConfig({
  plugins: [react()],
});