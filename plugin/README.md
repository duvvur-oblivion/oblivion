# Oblivion Figma plugin

Reads your design system file and sends it to the Oblivion app. It never changes your file.

## Load it into Figma (once)
1. Open the **Figma desktop app** (plugins in development don't load in the browser).
2. Open any file → menu **Plugins → Development → Import plugin from manifest…**
3. Choose `Documents/oblivion/plugin/manifest.json`.

## Use it
1. Open the Oblivion app on your Mac (`npm run dev`).
2. In your design system file: **Plugins → Development → Oblivion**.
3. Wait for the counts, then click **Register in Oblivion**.

## Clean-up tab: "Make it Oblivion"
One button, with each part switchable: words/names/links → Oblivion, every logo swapped, showcase images replaced with Oblivion artwork, every page background painted #050505, and the overview thumbnails (PageCard illustrations) re-skinned in the Oblivion palette. "Re-skin selected layers" applies the palette to anything you select. Locked layers don't need unlocking; plugins can edit them.

### Details
Finds every trace of "Nuxt" (text, hyperlinks, layer and page names, component descriptions and documentation links, variables, styles) and replaces it with Oblivion, keeping each text's original styling.
- **Scan** only reads. **Replace all** changes the file, so save a version first (File → Save to version history).
- Logos (anything named Nuxt, plus the main **Logo** component) are listed separately. **Swap** hides the old artwork and builds the Oblivion logo (mark + wordmark) in its place. Swapping the main Logo component updates every instance.
- Images on showcase pages (Welcome, README, Templates… not the ❖ component pages) can be replaced with Oblivion artwork drawn by the plugin, one by one or all at once.
- Text using fonts that aren't installed is skipped and reported.
- Plugins can't rename the file itself; rename it by hand.

Coming next: **Sync** (apply approved changes back to the file).
