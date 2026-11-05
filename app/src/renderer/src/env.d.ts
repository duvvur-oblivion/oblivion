export {}
declare global {
  interface Window {
    oblivion: { platform: string; versions: { electron: string; node: string } }
  }
}
