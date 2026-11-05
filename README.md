# Oblivion

**Change it once. Forget it.**
A desktop app (Mac + Windows) that manages your Figma design systems, with an AI mode and a manual mode.

## What's in this folder

| Folder    | What it is |
|-----------|------------|
| `app/`    | The Oblivion desktop app (Electron + React). |
| `shared/` | The "rules" both the app and the Figma plugin follow: what a token, theme, component and version look like. |
| `plugin/` | The Figma plugin (Register + Sync). Built in the next milestone. |
| `docs/`   | Project decisions and notes. |

## Run the app (on your Mac)

1. Open **Terminal**.
2. Go to the project: `cd ~/Documents/oblivion`
3. First time only, download the building blocks: `npm install`
4. Start Oblivion: `npm run dev`

A window called **Oblivion** opens. To stop it, click the Terminal window and press `Ctrl + C`.

## Troubleshooting

**"Error: Electron uninstall" when running `npm run dev`**
Electron downloaded but didn't unpack (this happened on the office Mac). Fix, inside the `oblivion` folder:

```
rm -rf node_modules/electron/dist
ditto -x -k ~/Library/Caches/electron/*/electron-v*-darwin-arm64.zip node_modules/electron/dist
printf "Electron.app/Contents/MacOS/Electron" > node_modules/electron/path.txt
```
