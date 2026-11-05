# Oblivion: decision log

## Confirmed
- **Product:** Oblivion runs your Figma design systems. Register a Figma library, preview components live, change tokens/themes/variants/sizes by AI or by hand, approve, push back to Figma. New drawn UI is made in Figma and auto-registered.
- **Rules:** nothing changes without preview + approval; every change is versioned and undoable; the AI can never publish on its own.
- **Users:** single user for version 1.
- **Platform:** desktop app for Mac + Windows, local data, with Export/Import.
- **ODS:** a 1:1 replica of the Nuxt UI Figma kit with Oblivion tokens, kept in a personal Figma account (check the kit's terms and keep a credit).
- **Tech:** React + Vite + Electron (desktop), TypeScript, Claude (Anthropic API) for AI mode, Figma plugin for Register/Sync.
- **Visual style:** Quarn-inspired: black dot-grid canvas, dark framed cards, neon-green (#5BE36B) connectors, Urbanist font.
- **Accounts:** personal email everywhere. GitHub: duvvur-oblivion.

## Changed (with reason)
- **Nuxt/Next.js → React + Vite + Electron:** Nuxt is the design reference only. Next.js is built for websites with a server; a local desktop app doesn't need one, so Vite is simpler.

## Later
- Team sync (cloud database), app code delivery (packages + pull requests), native mobile, Figma MCP write route, signed installers.
