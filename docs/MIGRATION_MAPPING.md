# Migration mapping

Living document. Every old → new mapping for the Oblivion independence migration.
**Icon migration: applied and verified 19 Nov 2026 (0 old references, 0 colour losses).**

Status values: **Decided** (you chose), **Exact** (same icon), **Close** (same meaning, different drawing: check visually), **Needs you** (decision), **No match** (not in the new set).

## Icons: Lucide (page "〰️ Icon") → Iconsax (page "Icon 2")

Source: dependency audit of 19 Nov 2026 (122 pages, 36,388 instances checked, 0 unresolved).

- Old library: 1,571 icons, of which **52 are used**, **9,698 times** in total.
- New library: 999 icons in 6 styles each (linear, outline, bold, bulk, broken, twotone); 85 names appear twice.
- Default style for Oblivion: **linear** (1.5px stroke, outlined). **bold** for selected / active states.
- Match summary: Exact: 6, Close: 31, Needs you: 10, No match: 5.

Uses are split as *inside components / on docs and example pages*. "Swap defaults" counts instance-swap properties whose default is this icon.

| Old icon | New icon (proposed) | Uses | In components / on pages | Swap defaults | Main places | Match | Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `rocket` | `shapes` | 3,416 | 3,416 / 0 | 18 | ButtonError (480), ButtonWarning (480), ButtonInfo (480), ButtonSuccess (480) | Decided | Empty-slot placeholder (decided 19 Nov) |
| `search` | `search-normal` | 2,180 | 2,180 / 0 | 15 | InputOutline (315), InputSoft (315), InputGhost (315), InputSubtle (315) | Close | Same meaning |
| `chevron-down` | `arrow-down` | 1,021 | 1,021 / 0 | 8 | SelectOutline (180), SelectSoft (180), SelectSubtle (180), SelectGhost (180) | Close | Iconsax arrow-down is a chevron; check visually |
| `arrow-right` | `Line arrow-right` | 629 | 563 / 66 | 2 | Badge (560), frame: FooterColumns - Structure (3), frame: PricingPlan - Structure (3), frame: Slideover - Structure (3) | Close | Line arrow; check visually |
| `circle-check` | `tick-circle` | 297 | 297 / 0 | 1 | PricingPlan (240), Toast (56), ColumnValue (1) | Close | Same meaning |
| `house` | `home` | 263 | 263 / 0 | 6 | Stepper_Item (175), Separator (60), Breadcrumb  (24), NavigationMenu(DropdownItem) (4) | Close | Two "home" sets exist in Icon 2; the plugin will use the first |
| `book-open` | `book` | 249 | 249 / 0 | 6 | NavigationMenuItem (108), TreeLink (60), ContentNavigationLink (56), ContentNavigationItem (18) | Close | Closed book instead of open; check |
| `user` | `user` | 221 | 221 / 0 | 4 | Tab (150), DropdownMenuItem (60), ChatMessage (10), AuthForm (1) | Exact |  |
| `chevrons-left-right-ellipsis` | `more` | 151 | 0 / 151 | 0 | frame: PricingPlan - Structure (8), frame: PageSection - Structure (7), frame: FooterColumns - Structure (6), frame: AuthForm - Structure (4) | Close | Docs pages only |
| `chevrons-down-up` | `arrow-2` | 150 | 0 / 150 | 0 | frame: PricingPlan - Structure (8), frame: PageSection - Structure (7), frame: FooterColumns - Structure (6), frame: AuthForm - Structure (4) | Needs you | Docs pages only; no collapse icon in the set |
| `check` | `check` | 149 | 149 / 0 | 3 | Switch (70), Checkbox (30), InputMenuItem (20), SelectMenuItem (20) | Exact |  |
| `terminal` | `code` | 112 | 112 / 0 | 1 | Alert (112) | Needs you | No terminal icon; code or command |
| `align-start-vertical` | `align-left` | 106 | 0 / 106 | 0 | frame: PricingPlan - Structure (8), frame: PageSection - Structure (7), frame: FooterColumns - Structure (5), frame: AuthForm - Structure (4) | Close | Docs pages only |
| `align-horizontal-space-around` | `align-horizontally` | 102 | 0 / 102 | 0 | frame: PricingPlan - Structure (8), frame: PageSection - Structure (7), frame: FooterColumns - Structure (5), frame: AuthForm - Structure (4) | Close | Docs pages only |
| `chevron-right` | `arrow-right` | 85 | 85 / 0 | 2 | DropdownMenuItem (60), Breadcrumb  (25) | Close | Iconsax chevron |
| `arrow-down` | `Line arrow-down` | 77 | 0 / 77 | 0 | frame: PageSection - Structure (5), frame: PricingPlan - Structure (5), frame: AuthForm - Structure (4), frame: ContentToc - Structure (4) | Close | Docs pages only |
| `arrow-up-right` | `export` | 71 | 71 / 0 | 0 | NavigationMenuItem (28), ContentNavigationLink (16), Callout (14), ProseCard (4) | Needs you | Used for external links; no diagonal arrow in the set |
| `x` | `close-circle` | 70 | 70 / 0 | 1 | Switch (70) | Decided | No plain X in Iconsax (decided 19 Nov) |
| `square-square` | `3square` | 53 | 0 / 53 | 0 | frame: Slideover - Structure (3), frame: BlogPost - Structure (2), frame: CommandPalette - Structure (2), frame: ContentSurround - Structure (2) | Needs you | Docs pages only |
| `image` | `gallery` | 45 | 45 / 0 | 1 | Avatar (45) | Close | Same meaning |
| `circle-user` | `profile-circle` | 40 | 40 / 0 | 2 | InputMenuItem (20), SelectMenuItem (20) | Close | Same meaning |
| `squircle` | `(none)` | 36 | 0 / 36 | 0 | frame: CommandPalette - Structure (2), frame: Tabs - Structure (2), frame: Accordion - Structure (1), frame: Alert - Structure (1) | Needs you | Docs pages only; a shape demo, can be drawn without an icon |
| `chevron-up` | `arrow-up` | 31 | 31 / 0 | 0 | NavigationMenuItem (15), ContentNavigationItem (12), ContentToc (2), ContentNavigationLink (2) | Close | Iconsax chevron |
| `construction` | `information` | 28 | 28 / 0 | 1 | Banner (28) | Needs you | No "under construction" icon |
| `simple-icons/github` | `global` | 12 | 12 / 0 | 0 | PageLogos (12) | Decided | Brand logo dropped; generic icon in examples (decided 19 Nov) |
| `info` | `info-circle` | 11 | 11 / 0 | 2 | Collapsible_panel (4), PageAccordionItem (4), Callout (3) | Close | Same meaning |
| `square-play` | `video-square` | 9 | 9 / 0 | 0 | Callout (9) | Close |  |
| `align-start-horizontal` | `align-top` | 9 | 0 / 9 | 0 | frame: Slideover - Structure (2), frame: Alert - Structure (1), frame: Carousel - Structure (1), frame: FormField - Structure (1) | Close | Docs pages only |
| `file-plus` | `document-upload` | 9 | 9 / 0 | 1 | CommandPaletteItem (9) | Needs you | No "new file" icon; document-upload or note-add |
| `align-center-horizontal` | `align-horizontally` | 8 | 0 / 8 | 0 | frame: Pagination - Structure (2), frame: Banner - Structure (1), frame: FormField - Structure (1), frame: InputNumber - Structure (1) | Close | Docs pages only |
| `triangle-alert` | `danger` | 6 | 6 / 0 | 0 | Callout (6) | Close | Warning triangle |
| `align-horizontal-justify-start` | `align-left` | 6 | 0 / 6 | 0 | frame: NavigationMenu - Structure (2), frame: Breadcrumb - Structure (1), frame: CommandPalette - Structure (1), frame: DropdownMenu - Structure (1) | Close | Docs pages only |
| `file-pen` | `document-text` | 6 | 6 / 0 | 2 | FooterColumnsLink (3), PageLinksItem (3) | Needs you | Or edit-2 |
| `align-horizontal-space-between` | `align-horizontally` | 4 | 0 / 4 | 0 | frame: Accordion - Structure (1), frame: FooterColumns - Structure (1), frame: Header - Structure (1), frame: PageAccordion - Structure (1) | Close | Docs pages only |
| `lightbulb` | `lamp-on` | 3 | 3 / 0 | 0 | Callout (3) | Close | Same meaning |
| `hash` | `hashtag` | 3 | 3 / 0 | 0 | prose (3) | Close | Same meaning |
| `align-center-vertical` | `align-vertically` | 3 | 0 / 3 | 0 | frame: Badge - Structure (1), frame: Keyboard Key - Structure (1), frame: PinInput - Structure (1) | Close | Docs pages only |
| `align-vertical-justify-start` | `align-top` | 3 | 0 / 3 | 0 | frame: Popover - Structure (1), frame: Stepper - Structure (1), frame: Toast - Structure (1) | Close | Docs pages only |
| `vscode-icons:file-type-pnpm` | `global` | 3 | 3 / 0 | 1 | CodeGroupTabsItem (3) | Decided | Brand logo dropped; generic icon in examples (decided 19 Nov) |
| `arrow-left` | `Line arrow-left` | 3 | 3 / 0 | 0 | ContentSurroundItem (3) | Close |  |
| `wand-sparkles` | `magicpen` | 2 | 0 / 2 | 0 | frame: Group 1 (1), frame: Thumbnail (1) | Close | Same idea (AI / magic) |
| `simple-icons/discord` | `global` | 2 | 2 / 0 | 0 | PageLogos (2) | Decided | Brand logo dropped; generic icon in examples (decided 19 Nov) |
| `simple-icons/x` | `global` | 2 | 2 / 0 | 0 | PageLogos (2) | Decided | Brand logo dropped; generic icon in examples (decided 19 Nov) |
| `simple-icons/instagram` | `instagram` | 2 | 2 / 0 | 0 | PageLogos (2) | Exact | Brand logo |
| `simple-icons/linkedin` | `global` | 2 | 2 / 0 | 0 | PageLogos (2) | Decided | Brand logo dropped; generic icon in examples (decided 19 Nov) |
| `simple-icons:facebook` | `facebook` | 2 | 2 / 0 | 0 | PageLogos (2) | Exact | Brand logo |
| `component` | `component` | 1 | 0 / 1 | 0 | frame: Group 1 (1) | Exact |  |
| `app-window-mac` | `monitor` | 1 | 0 / 1 | 0 | frame: Thumbnail (1) | Close |  |
| `align-horizontal-justify-end` | `align-right` | 1 | 0 / 1 | 0 | frame: Header - Structure (1) | Close | Docs pages only |
| `align-horizontal-justify-center` | `align-horizontally` | 1 | 0 / 1 | 0 | frame: Select - Structure (1) | Close | Docs pages only |
| `database` | `data` | 1 | 1 / 0 | 0 | Table (1) | Close | Same meaning |
| `minus` | `minus` | 1 | 1 / 0 | 0 | ColumnValue (1) | Exact |  |

## Tokens, components, properties, code

To be filled phase by phase (see the independence plan).
