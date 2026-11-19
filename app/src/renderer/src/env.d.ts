import type { DesignSystem } from '@oblivion/shared'

export {}
declare global {
  interface Window {
    oblivion: {
      platform: string
      versions: { electron: string; node: string }
      listSystems: () => Promise<DesignSystem[]>
      bridgeStatus: () => Promise<{ listening: boolean; port: number }>
      revealSystemsFolder: () => Promise<string>
      onSystemsChanged: (callback: (id: string) => void) => () => void
    }
  }
}
