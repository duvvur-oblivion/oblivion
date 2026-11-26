# Oblivion migration log

What changed in the Figma file and the code, in order. Newest at the bottom.
Rule: build the new beside the old, verify, and only then remove the old.

## Phase 0 · Audit and mapping (17–19 Nov 2026)

- Read-only audit, token fix 1 (applied), dependency audit v2 (122 pages, 36,388 instances, 0 unresolved).
- Icon mapping: `docs/MIGRATION_MAPPING.md` (52 old icons → Iconsax).
- Git checkpoint branch: `checkpoint/2026-11-19-before-independence`.

## Phase 1 · New foundations (plugin v10.0, 19 Nov 2026)

Plugin → Audit tab → **Phase 1 · New Oblivion foundations** (Preview, then Apply).
Adds, never deletes. Running it again only fixes what differs.

| Added | Count | Notes |
| --- | --- | --- |
| Oblivion 1 · Primitives | 109 | `palette/<hue>/<lightness>`, `dimension/*`, `font-size/*`, `line-height/*`, `font-weight/*`, `opacity/*`, `duration/*`, `font-family/*`. Hidden from publishing, no scopes. |
| Oblivion 2 · Theme (Light, Dark) | 73 | `color/surface`, `text`, `icon`, `border`, `accent`, `action/<hierarchy>/<part>/<state>`, `feedback/<intent>/<part>`, `focus`, `overlay`, `selection`, `shadow`. |
| Oblivion 3 · Scale | 91 | `space/inset`, `space/gap`, `size/*`, `radius/*` (2, 4, 8, 12, 16, 16, 24, 999), `border-width/*`, `opacity/*`, `motion/duration/*`, `breakpoint/*`, `typography/<role>/<size>/*`. |
| Oblivion 4 · Layout (Compact, Medium, Expanded) | 3 | `space/layout/gutter`, `section`, `page-margin`. |
| Text styles `Oblivion/<Role>/<Size>` | 12 | Bound to the typography tokens. Code style falls back to Roboto Mono if JetBrains Mono is not installed. |
| Effect styles `Oblivion/Elevation/*` | 3 | Raised, Floating, Overlay; colour bound to `color/shadow`. |

Every token has scopes, a `var(--ob-…)` code name and a description.
"Export new tokens (JSON)" writes `oblivion.tokens.json` (W3C design tokens format).

Visible change: none yet. Components still use the old tokens until Phase 2 rebinds them.
Old collections stay untouched until Phase 5 cleanup.

## Next

- v11 icon swap (from MIGRATION_MAPPING.md), preview first.
- Phase 2: rebuild components on the new tokens, bottom-up.

### Phase 1 verified (19 Nov 2026)

- Applied in Figma; the exported `oblivion.tokens.json` matches the spec exactly (276 tokens: 109 / 73 / 91 / 3).
- New package `packages/tokens`: `build.mjs` turns the export into `dist/tokens.css` (`--ob-*`, Light/Dark, responsive layout) and `dist/tokens.ts`. No dependencies. Tested in a browser.
- The app still uses `--ui-*`; switching it to `--ob-*` is Phase 4.

## Phase 1b · Icon swap (plugin v11.0, 19 Nov 2026)

Plugin → Audit tab → **Phase 1b · Icon swap**. Preview first, then Apply.

- Uses `docs/MIGRATION_MAPPING.md` (built into the plugin as `V11_MAP`). Style: linear. Where a name exists twice in Icon 2, the first set with only a "Style" property wins.
- Apply saves a version ("Before Oblivion icon swap") first, then on every page: swaps icons placed in components and frames (keeps colour token and size), moves icon-swap property defaults to the new icon, and updates instances that override a property with an old icon. Instances that just inherit a default are left alone; they follow the component.
- `squircle` is left as is (no replacement, docs only).
- After Apply, the plugin runs the preview again as a check. Target: 0 old icons left.
- Nothing is deleted. The old icon page stays until cleanup (Phase 5).

### Icon swap run 1 (v11.0, 19 Nov 2026, 17:33)

- Preview: 9,662 icons, 77 swap defaults, 1,883 overrides. Applied: 0 problems.
- Finding: on 15 component pages (Button, Input, Select, Badge, Switch, Alert, Avatar, Banner, Breadcrumb, Checkbox, ChatMessage, PageCard, Separator, Toast, FOUNDATIONS), swapping the first icon bound to an icon-swap property made Figma swap all the others through the shared default (7,198 icons). Those were not resized or recoloured by v11.0, so they may show the icon set's own colour and 24px size.
- Fix: v11.1 records every icon's colour and size before swapping, then restores them on all icons, including the ones Figma swaps itself. Added "Check icon colours" (read-only) to measure it.
- Plan: run the colour check. If icons lost their colour: restore the version "Before Oblivion icon swap", press Start over, Preview, Apply with v11.1.

### Icon swap run 2 (v11.1, 19 Nov 2026, 17:56)

- Restored "Before Oblivion icon swap", re-applied with v11.1. Check after apply: 0 old icons left (36 squircles kept on purpose).
- Colour check: 8,918 new icons inside components; sizes all kept; 2,282 still in the icon set's own colour: Badge 560, Button 1,670 (half of each set), PricingPlan 40, PageSection 6, PageLogos 5, ContentToc 1.
- Cause: these icons are hidden by default (e.g. a button's trailing icon). The plugin skips the inside of hidden layers to save memory, so it could not read or set their colour.
- Fix v11.2: colour reading and recolouring look inside hidden layers. Colour check counts unreadable icons separately instead of as wrong.
- Plan: restore "Before Oblivion icon swap" (the newest one), Start over, Preview, Apply with v11.2, then Check icon colours (target 0).

### Icon swap run 3 (v11.2, 19 Nov 2026, 18:20) · DONE

- Restored "Before Oblivion icon swap", Start over, Preview, Apply with v11.2.
- Applied: 9,662 icons swapped (350 of them swapped by Figma through shared defaults, then resized and recoloured by the plugin), 1,877 overrides, 0 problems.
- ❖ Button hit the 4-minute page limit at the last step; a second preview found nothing left (0 icons, 0 overrides).
- Colour check: 8,918 new icons inside components, **0** in the icon set's own colour. All sizes kept.
- Old icon page "〰️ Icon" is no longer referenced (except 36 `squircle` shapes on docs pages, kept on purpose). It stays until Phase 5 cleanup.
- Recommended: save a named version in Figma: "Icons migrated to Iconsax".

## Phase 2 · Step 1 · Icon library cleanup (plugin v12.0, 20 Nov 2026)

Plugin → Audit tab → **Phase 2 · Step 1 · Icon library**. Preview, then Apply (saves "Before Oblivion icon cleanup" first).

- Names → lowercase-with-dashes, matching code (`Line arrow-right` → `line-arrow-right`, `bitcoin-(btc)` → `bitcoin-btc`).
- Same name twice: the set the icon swap used keeps the name; an identical drawing becomes `_duplicate-<name>` (hidden from publishing, not deleted); a different drawing becomes `<name>-2`.
- Extra `Property 2` removed from 19 sets; Style values capitalised (`Style=Linear`).
- Icon colour linked to `color/icon/primary` (Light #0B0B0B, Dark #EDEDED). Icons recoloured inside components keep their own colour.
- Description on every icon (style rule, tokens, code name). Pages renamed: `❖ Icons`, `〰️ Old icons (remove in cleanup)`.
- Skipped (not single icons): Flags, Payment Icons, Snow.

### Step 1 result (20 Nov 2026)

- Icon library cleanup applied. Preview afterwards: 0 changes left across 996 icon sets (Snow, Flags, Payment Icons skipped on purpose).

## Phase 2 · Step 2 · Avatar (plugin v13.0, 20 Nov 2026)

Plugin → Audit tab → **Phase 2 · Step 2 · Avatar**: Preview, Build Avatar (saves "Before Oblivion Avatar" first), Add photos.

- New page `❖ Avatar · Oblivion`:
  - **Avatar**: Appearance (Photo, Initials, Icon, Anonymous) × Size (Extra small 20, Small 24, Medium 32, Large 40, Extra large 56) × Shape (Circle, Rounded square) = 40 variants. Booleans: Show status, Show badge, Show ring. Text: Initials, Badge count. Default: Photo · Medium · Circle.
  - **Avatar group**: Size (Small, Medium, Large), 4 avatars + count, Show count.
  - **Identity** (replaces User): Size (Small, Medium, Large); Name, Description, Show description.
- Tokens: size/avatar/*, radius/pill (circle) or radius/small|control|container (rounded square), color/accent/default (initials), color/surface/hover, color/icon/secondary, color/feedback/success|danger/fill, color/surface/canvas (cut-out rings), space/gap/*, Oblivion text styles.
- Not on tokens yet: initials and badge font sizes (8–20px, no matching type tokens); ring offset; negative overlap in Avatar group.
- Old `Avatar`, `AvatarGroup`, `User` renamed "(old)" only. Swapping instances to the new components is a later step.
- Photos: picked by hand from Unsplash/Pexels (the build machine can't reach them); credits are generated from the file names into CREDITS-avatar-photos.md.
- Update (v13.1): faces are 16 original Oblivion portrait illustrations (drawn for this system, no licence or credit needed), built into the plugin and added automatically when no photos were picked. Preview sheet: `docs/assets/avatar-portraits/portraits-preview.png`. "Add photos…" still works for real photos later.
- v13.2: the build finished, but jumping to the new page failed (Figma needs setCurrentPageAsync in this plugin mode). Fixed.

## ⏳ PENDING · do at the end of Phase 2 (decided 20 Nov 2026)

- **Avatar page replacement**: move the new Avatar, Avatar group and Identity from `❖ Avatar · Oblivion` into the original pages (`❖ Avatar`, `❖ AvatarGroup` → `❖ Avatar group`, `❖ User` → `❖ Identity`), in the old components' exact spots, matching the original documentation layout (title, description, properties, sizes, examples) rewritten for the new components. Old components move to `〰️ Old components (remove in cleanup)`. Portraits become an "Avatar photos" section on `❖ Avatar` (no white frame background). Then remove the temporary page. Needs a screenshot of the original `❖ Avatar` page first.
- Working mode from now on: two steps per round, to go faster.

## Phase 2 · Steps 3+4 · Components: renames + token switch (plugin v14.0, 20 Nov 2026)

Decisions (20 Nov): spacing rounds **up** to the 4px grid (2→4, 6→8, 10→12, 14→16); old 6px and 9px radius → 8px (`radius/control`); 10/12 → 12, 15–18 → 16, 24+ → 24, 9999 → pill.

**A · Renames** (component sets and standalone components; page names follow)
- Approved list: Input → Text field, TextArea → Text area, InputNumber → Number field, InputTags → Tag field, InputMenu → Combobox / Input, SelectMenu → Combobox / Select, PinInput → Code field, PinInputItem → `_Part / Code field / Cell`, Modal → Dialog, Slideover → Side sheet, Drawer → Bottom sheet, Chip → Status dot, Kbd → Keyboard key, Separator → Divider, Progress → Progress bar, PageHero → Hero section, PageSection → Feature section, PageCTA → Call-to-action section, PageLogos → Logo strip, PageAccordion → FAQ, Chat* → Chat thread / message / composer, ChatPalette → Assistant panel, ColorMode* → Theme switcher / …, LocalSelect → Language select, Prose*/Code*/Callout → Content blocks / …, Dashboard* → Sidebar, Panel, Toolbar, Top bar, Search dialog, Content* → Docs search, Docs navigation, Table of contents, Previous and next links; Error → Error page; AuthForm → Sign-in form.
- One-set-per-variant families: `InputOutline` → `Text field / Outlined`, `ButtonPrimary` → `Button / Primary`, `SelectGhost` → `Select / Ghost`, `InputTagsSoft` → `Tag field / Soft` (None → Plain, Outline → Outlined, Solid → Filled). Merged into single sets in the next pair (Button Bold model).
- Other CamelCase names → sentence case (BlogPost → Blog post). "(old)" components are not renamed.
- Properties: emoji removed, sentence case; toggles "Show …" (👁️ IconLeading → Show leading icon); swaps "Leading icon", "Trailing icon", "Body slot"; Color → Intent, Variant → Appearance, Device → Breakpoint, LeadingSlot → Leading content.
- Options: xs/sm/md/lg/xl → Extra small/Small/Medium/Large/Extra large; Focus → Focused; Disable → Disabled; Primary → Accent and Error → Danger (Intent); Solid → Filled, Outline → Outlined (Appearance); Span → Text; false/true → False/True. A property whose options would merge keeps its option names (listed in the report).
- Descriptions added where missing (name, properties, code name).

**B · Token switch** (all layers on component and docs pages, not inside instances)
- Colours: --ui-bg → surface/canvas, bg-muted → sunken, bg-elevated → raised, bg-accented → hover, bg-inverted → inverse; text-highlighted → text/primary, text/toned → text/secondary, text-muted → tertiary, text-dimmed → placeholder, text-inverted → inverse; border → border/default, muted → subtle, accented → strong; primary → accent/default (accent/text on text); success/info/warning/error → feedback/*/fill (…/text on text); *-tone → readable text variants; alpha 10–20% → fill-subtle (accent/subtle), 25–50% → border, 75–90% → fill (accent/hover); secondary → text/secondary.
- Spacing: padding → `space/inset/*`, gaps → `space/gap/*` (new steps 2x-large 32, 3x-large 48 added); other values → `dimension/*`. Widths/heights keep their exact size (`dimension/*`, not rounded).
- Left for later steps (reported, not changed): typography variables (font size etc.), effects, overrides inside instances, unknown variables.
- Preview (23 Nov, v14.0): 118 pages, 0 problems, 0 option clashes; 123 component + 65 page + 878 property + 13,532 option renames, 70 descriptions; 415,613 token links, 64,178 spacings rounded; 5,184 left over (≈3,900 were 32/48px spacing whose tokens are created at Apply; ≈430 large sizes; ≈470 raw palette colours on docs).
- v14.1: missing size primitives (e.g. dimension/112, 192, 384) are created automatically; the preview counts the 32/48px steps as mapped.
- Apply (23 Nov, v14.1): 0 problems; 103 component, 60 page, 694 property, 9,318 option renames; 61 descriptions; 242,897 links switched; 33,983 spacings rounded. ❖ Button and ❖ Input (now Text field) hit the 4-minute page limit. Check afterwards: all renames done; 30,306 links left (Button 20,450, Text field 9,856); 902 left for later steps.
- v14.2: a page that hits the time limit during Apply is run again straight away (up to 8 rounds); Apply is available right after a check, to finish unfinished pages.
- 26 Nov: Apply finished ❖ Button and ❖ Text field. **Check passed: all renamed, no old token links left.** 902 left for the text step.

## Phase 2 · Steps 5–7 · Leftovers, text styles, page modes (plugin v15.0, 26 Nov 2026)

Decision (26 Nov): **merge all text into the 12 Oblivion role styles** (accepting weight/size changes).
- Leftovers: raw palette colours (neutral-400, White, UIColors/…, alpha/…) → nearest `palette/*` primitive (distance shown in the report; transparency kept as paint opacity). Old font-size/line-height links removed (the style sets them). `〰️ Presets` (old palette documentation) skipped: to be replaced or removed in cleanup.
- Text: ≤13px → Body/Small or Label/Medium (500+); 14–15 → Body/Medium or Label/Large; 16–17 → Body/Large; 18–19 → Body/Large or Heading/Small; 20–22 → Heading/Small; 23–27 → Heading/Medium; 28–39 → Heading/Large; 40–54 → Display/Medium; 55+ → Display/Large; mono fonts → Code/Medium. Strikethrough kept. Applies to old-style and unstyled text; text already on Oblivion styles untouched.
- Page modes: frames/pages/instances with Light or Dark set on the old colour collection get the same mode on `Oblivion 2 · Theme` (cause of the white pages after the token switch).
- Preview (26 Nov, v15.0): 0 problems, 0 unmatched; 34,197 texts → role styles; 433 leftover colours (warning-600 is the only rough match, ≈60 apart, 12 uses); 217 Light/Dark mode fixes on 116 pages.
- v15.1: unstyled text under 10px (docs diagram labels) and SF Pro (device mockups) is kept as it is and listed as "kept".
- Check after apply (26 Nov, v15.1): modes 0, colours 0, font links 0 left. 31 texts left on SF Mono (30, 〰️ Typography) and Times (1, Structural Elements): fonts not installed on this Mac, so Figma can't restyle them. 271 kept on purpose. All pages dark again (confirmed by Praneeth).

## Phase 2 · Steps 8+9 · Avatar replacement + old text styles (plugin v16.0, 26 Nov 2026)

Brought forward from "PENDING" at Praneeth's request.
- Every old `Avatar (old)` / `AvatarGroup (old)` / `User (old)` instance → new Avatar / Avatar group / Identity. Avatar: Image → Photo (custom photo kept), Alt → Initials (letters kept), Icon → Icon; size = nearest of 20/24/32/40/56 and the instance is resized back to its old pixel size so layouts don't move; any status chip → Show status (bottom-right). Group: Small/Medium/Large by height. User → Identity: size, Name, Description, Show description kept (vertical layouts become horizontal).
- Icon-swap defaults/overrides pointing at an old avatar → the new default Avatar.
- Final step: new components go into the original pages at the old component's spot (inside its docs frame, frame grows if needed); "Avatar photos" → ❖ Avatar (no white background); ❖ User → ❖ Identity; old components → `〰️ Old components (remove in cleanup)`; the temporary page `❖ Avatar · Oblivion` is removed when empty.
- Old text styles (text-*/…, line-through/…): every layer still using one (found with Figma's style-users lookup, including inside instances and on 〰️ Presets) → Oblivion role style; a style is deleted only when nothing uses it; styles still in use (e.g. missing fonts) are kept and listed.
- The pending Avatar item above is covered by this step.
