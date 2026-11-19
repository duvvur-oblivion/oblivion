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

## Milestone log
- **M0 Foundation (done):** desktop app shell, shared rules, GitHub.
- **M1 Register (built, testing):** Figma plugin reads variables, modes, styles and components (read-only) and sends them to the app over a local-only bridge (port 4770). The app saves each system as a file and shows Tokens + Components.
- **Week 1 plan (6–12 Nov):** de-brand ODS → brand foundations → token architecture → re-skin components → app theming → component playground UI → review & lock. Code resumes in Week 2.
- **Clean-up tool (built):** plugin tab that replaces Nuxt with Oblivion everywhere in the file; logos swapped one by one after review.
- **De-brand v3:** real "Oblivion Logo" component (page "◎ Oblivion Brand") swapped into every Nuxt logo instance, main components first; header version badge → v1.0.0; Nuxt hyperlinks and click actions removed even when the visible text doesn't say Nuxt; overview cards render each component's own instance in Oblivion colours (no generic artwork).
- **Plugin v5 (page by page):** themes first (Oblivion primitives, Nuxt Slate/Gray/Green ramps remapped, semantic --ui-* Light + Dark aliased to primitives, alpha variants), then one page per request: background #050505, page → Dark mode, text/links/badges, names, logos, overview cards, images, and every unbound colour bound to the matching --ui-* token. Progress saved in the file (resumable).
- **Accessible theme (WCAG AA, checked):** Light primary #15803D (5.0:1), Dark primary #5BE36B (11.9:1), body text 15.1 / 13.3, muted 6.7 / 6.3, dimmed 5.1 / 5.3, input borders 3.4 / 3.4.
- **Typography (confirmed):** Urbanist for headings (24px+), Inter for body. Font-family variable → Inter, new font-family/heading → Urbanist; text styles re-linked; weights kept (DM Sans "9pt Regular" → Regular etc.); monospace/symbol fonts untouched.
- **Radius:** base --ui-radius 6px; rounded-xs 4, sm 6, md 8, lg 10, xl 12, 2xl 16, 3xl 24; calc(--ui-radius × n) recomputed.
- **Home dashboard (built):** greeting, Ask Oblivion (coming soon), totals, design systems list, live preview in the previewed system's own tokens, activity, milestones; real data only.
- **App themed by its own DS (M2 start):** the app reads the registered "Oblivion…" design system: --ui-* colours (Light + Dark, aliases resolved), font-family (Inter) + heading (Urbanist), --ui-radius. Light/Dark switch in the sidebar (remembered). Falls back to the same built-in values if nothing is registered.

## 2026-11-15 · Home redesigned around a "System map"
- Old Home looked like a generic admin template. New Home uses the pitch style: framed cards with corner brackets, a dot-grid canvas and glowing green wires.
- The map shows the real flow: Figma library → Register → Oblivion core → design systems → Figma sync / App code (dimmed, coming soon).
- Live preview starts in the app's current mode. Milestones are shown as a glowing timeline.

## 2026-11-15 · Home follows the approved dashboard image
- The System map version was replaced. Layout now matches the first dashboard image: sidebar (Ask Oblivion, Workspace, Library, Organisation, Figma sync card), top bar (search with Cmd+K, theme toggle, bell, settings, avatar), hero with Ask box and 3 stat cards, Recent changes table, highlight banner, Live preview, Design systems list.
- Colours stay Oblivion DS green (the reference used blue before the brand was set).
- Every number is real: nothing is invented. Unbuilt features (AI, approvals, versions, settings, notifications) are shown as "Coming soon".
- Team was left out because the app is single-user.

## 2026-11-17 · Audit results and token decisions
- Full read-only audit of the recovered file: 165 components, 15,142 variants, 623 variables. Components use tokens for 99.95% of colours, 99.5% of radii, 97% of spacing.
- Weak spots: token meaning (descriptions, code names, scopes), emoji property names, 243 leftover Tailwind colours, secondary still Nuxt blue.
- Decided: --ui-secondary becomes neutral grey (Light neutral/700, Dark neutral/250) so green stays the only accent.
- Decided: --ui-success gets its own green (Light emerald/700 #047857, Dark emerald/400 #34D399).
- Transparent roles cannot alias with opacity in Figma, so the plugin recomputes them from their role.
- Plugin: new Audit tab (read-only) and Fix 1 (tokens) with preview before apply.

## 2026-11-18 · Independence initiative started
- Goal: Oblivion becomes a fully independent design system (tokens, components, icons, avatars, code, docs). Plan: "Oblivion independence: audit, architecture and migration plan" (Claude Doc).
- Do NOT run plugin Fix 2: it aligns names with the original framework.
- Added a read-only Dependency audit (icons, avatars, component graph, swap properties, docs pages) to the plugin Audit tab.
- Code scan: no framework packages installed; inherited parts are the --ui-* CSS names (~290 uses), theme.ts lookups, plugin logic and DESIGN.md wording.
- Waiting on: dependency report, 7 decisions, the new icon set.

## 2026-11-19 · Decisions and audit fix
- New icon set pasted on page "icon 2" (old Lucide set stays until migration).
- Avatars: real photos (hand-picked Unsplash/Pexels, credited in CREDITS.md) inside the Oblivion avatar component; Untitled UI avatars ruled out (their terms forbid use in another UI kit); Generated.photos ruled out.
- Code: React + TypeScript + plain CSS on --ob-* variables, written to be readable by any person or agent.
- Component renames approved.
- Radius: multiples of 4, plus 2px where needed; control radius 8px (was 9).
- Dependency audit rebuilt (v9.2): instant start, icon pages first, no deep instance walking, small lookup batches, saves progress per page, pauses every 8 pages for a file reload to free memory.

## 2026-11-19 · Dependency audit, icon mapping, Button model
- Dependency audit complete: 122 pages, 36,388 instances, 0 unresolved. 52 of 1,571 old icons used, 9,698 times. Avatar used 5,255 times.
- New icon set identified as Iconsax (999 icons x 6 styles). Default style linear, bold for selected. Licence: Community kit allowed with visible credit + link to iconsax.io; code ships only the icons in use.
- Decided: empty slots -> shapes; close -> close-circle; 5 brand logos without a match are dropped; Button = Bold model (288 variants).
- Full mapping: docs/MIGRATION_MAPPING.md.
- Work saved on git branch checkpoint/2026-11-19-before-independence (push from Terminal).

## 19 Nov 2026 · Phase 1 foundations built (plugin v10.0)

- New tokens live in 4 new collections next to the old ones: Primitives (hidden), Theme (Light/Dark), Scale, Layout (Compact/Medium/Expanded).
- Primitive colours are named by lightness (`palette/green/53` = #15803D), so the name says how light it is.
- Control radius goes from 9 to 8 (multiples of 4, with 2 for fine details).
- Transparent colours (accent subtle, scrim, selection, shadow, feedback subtle/border) are stored as colours with alpha, because a Figma alias cannot add opacity.
- Fix 2 is retired and marked "do not run" in the plugin.
