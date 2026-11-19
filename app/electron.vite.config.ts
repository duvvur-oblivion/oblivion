import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

// Three parts of a desktop app:
// main     = the app itself (opens windows, listens for the Figma plugin, saves files)
// preload  = a safe bridge between the app and its screens
// renderer = the screens you see (React)
// "@oblivion/shared" is our own code, so it's bundled in rather than loaded separately.
export default defineConfig({
  main: { plugins: [externalizeDepsPlugin({ exclude: ['@oblivion/shared'] })] },
  preload: { plugins: [externalizeDepsPlugin({ exclude: ['@oblivion/shared'] })] },
  renderer: { plugins: [react()] }
})
