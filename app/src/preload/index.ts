import { contextBridge, ipcRenderer } from 'electron'

// The safe bridge: only what's listed here is visible to the screens.
contextBridge.exposeInMainWorld('oblivion', {
  platform: process.platform,
  versions: { electron: process.versions.electron, node: process.versions.node },
  listSystems: () => ipcRenderer.invoke('systems:list'),
  bridgeStatus: () => ipcRenderer.invoke('bridge:status'),
  revealSystemsFolder: () => ipcRenderer.invoke('systems:reveal'),
  onSystemsChanged: (callback: (id: string) => void) => {
    const handler = (_event: unknown, id: string) => callback(id)
    ipcRenderer.on('systems:changed', handler)
    return () => ipcRenderer.removeListener('systems:changed', handler)
  }
})
