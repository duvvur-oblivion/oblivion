import { app, BrowserWindow, ipcMain, shell } from 'electron'
import { join } from 'path'
import { bridgeStatus, startBridge } from './bridge'
import { listSystems, systemsFolder } from './store'

let win: BrowserWindow | null = null

function createWindow(): void {
  win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    title: 'Oblivion',
    backgroundColor: '#050505',
    titleBarStyle: 'hiddenInset',
    show: false,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      sandbox: false
    }
  })

  win.once('ready-to-show', () => win?.show())
  win.on('closed', () => { win = null })

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  if (process.env['ELECTRON_RENDERER_URL']) {
    win.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  // What the screens are allowed to ask for:
  ipcMain.handle('systems:list', () => listSystems())
  ipcMain.handle('bridge:status', () => bridgeStatus())
  ipcMain.handle('systems:reveal', () => shell.openPath(systemsFolder()))

  // When the Figma plugin registers a file, tell the screen and bring Oblivion to the front.
  startBridge((ds) => {
    if (!win) createWindow()
    win?.webContents.send('systems:changed', ds.id)
    if (win?.isMinimized()) win.restore()
    win?.focus()
  })

  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
