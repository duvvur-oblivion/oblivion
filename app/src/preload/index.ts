import { contextBridge } from 'electron'

// The safe bridge: only what's listed here is visible to the screens.
contextBridge.exposeInMainWorld('oblivion', {
  platform: process.platform,
  versions: { electron: process.versions.electron, node: process.versions.node }
})
