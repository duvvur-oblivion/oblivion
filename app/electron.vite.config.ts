import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

// Three parts of a desktop app:
// main     = the app itself (opens windows, talks to your computer)
// preload  = a safe bridge between the app and its screens
// renderer = the screens you see (React)
export default defineConfig({
  main: { plugins: [externalizeDepsPlugin()] },
  preload: { plugins: [externalizeDepsPlugin()] },
  renderer: { plugins: [react()] }
})
