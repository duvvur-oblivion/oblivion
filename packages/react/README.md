# @oblivion/react

All 89 Oblivion components (every component set in the Figma file; "Foundations (building blocks)" are the tokens and internal parts, so they have no component of their own).

```tsx
import '@oblivion/tokens/oblivion.css';
import '@oblivion/react/styles.css';
import {Button, Dialog, Table} from '@oblivion/react';
```

- Same API as Figma: `intent` (primary, secondary, neutral, success, info, warning, danger), `appearance` (filled, outlined, subtle, soft, ghost, link), `size` (xs–xl).
- Every colour, space, radius, motion and type value is a token. Theme, brand and density switch with `data-theme`, `data-brand`, `data-density` on `<html>`.
- Keyboard and screen-reader support: focus rings on every control, arrow keys in Tabs, menus, Combobox, Command palette and Calendar; Dialog/sheets use native `<dialog>` (focus trap, Esc).

| File | Components |
|---|---|
| `actions.tsx` | Button, ButtonGroup, Link, KeyboardKey, Divider |
| `display.tsx` | Badge, Avatar, AvatarGroup, StatusDot, Skeleton, ProgressBar, Card, Panel |
| `forms.tsx` | FormField, TextField, TextArea, NumberField, Select, Checkbox, RadioGroup, Switch, Slider |
| `feedback.tsx` | Alert, Banner, Toast, ToastRegion, Tooltip |
| `overlays.tsx` | Dialog, SideSheet, BottomSheet, Popover, DropdownMenu, CommandPalette, SearchDialog, SearchButton, DocsSearch, DocsSearchButton |
| `navigation.tsx` | Tabs, Breadcrumb, Pagination, PreviousAndNextLinks, Stepper, Collapsible, Accordion, Toolbar, NavigationMenu, TopBar, Header, Sidebar, DocsNavigation, TableOfContents, PageAnchors, ThemeSwitcher, LanguageSelect |
| `data.tsx` | Table, Calendar, Combobox, TagField, Tree, Timeline, CodeField, ColorPicker, Carousel, Identity, ChatMessage, ChatThread, ChatComposer, AssistantPanel |
| `pages.tsx` | PageHeader, PageColumns, PageAside, PageGrid, PageCard, PageFeature, PageLinks, HeroSection, FeatureSection, CallToActionSection, LogoStrip, FAQ, PricingPlan, PricingPlans, PricingTable, BlogPost, BlogPosts, ChangelogVersion, ChangelogVersions, Footer, FooterColumns, SignInForm, ErrorPage |

`preview/` renders every component (Dark + Green by default; switch the attributes to see Light, Blue, Purple, Compact).
