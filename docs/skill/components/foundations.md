---
component: Foundations (building blocks)
figma_page: "FOUNDATIONS"
source: read-only export of "Oblivion Design System V1" (plugin v25, 27 Nov 2026)
---

# Foundations: building blocks

The FOUNDATIONS page holds the **parts that other components are built from**: list items, menu items, tabs, table cells, calendar days, tree items, pricing table cells and similar. **[F]**

## Rules

- **Do not place these parts on their own in a screen.** Place the parent component (Dropdown menu, Tabs, Table, Calendar, Tree…) and change the parts through its properties or slots. **[P]**
- Only use a part directly when the parent component's file says so (e.g. adding rows to a Table or items to a menu inside the parent). **[P]**
- Never edit, detach or restyle a part; changes belong in the main component, made by a human. **[P]**

## Parts

| Part | Variants | Properties | Description |
|---|---|---|---|
| _structural-component-Header | 1 | — | _structural-component-Header (Oblivion). Uses Oblivion tokens only. Code: <_structuralComponentHeader /> |
| Page links item | 3 | External, Show leading icon, Leading icon, Label, State | Page links item (Oblivion). Properties: State (Default, Hover, Active); External; Show leading icon; Leading icon; Label. Uses Oblivion tokens only. Code: <Page |
| Page anchors item | 3 | Leading icon, External, Label, State | Page anchors item (Oblivion). Properties: State (Default, Hover, Active); Leading icon; External; Label. Uses Oblivion tokens only. Code: <PageAnchorsItem /> |
| Page accordion item | 4 | Leading icon, Show leading icon, Label, Trailing icon, Description, State | Page accordion item (Oblivion). Properties: State (Closed, Disabled, Focused, Open); Leading icon; Show leading icon; Label; Trailing icon; Description. Uses Ob |
| Footer columns link | 3 | External, Show leading icon, Leading icon, Label, State | Footer columns link (Oblivion). Properties: State (Default, Hover, Active); External; Show leading icon; Leading icon; Label. Uses Oblivion tokens only. Code: < |
| Content toc item | 4 | Intent, Show children | Content toc item (Oblivion). Properties: Intent (Neutral, Accent); Show children (True, False). Uses Oblivion tokens only. Code: <ContentTocItem /> |
| Content toc link | 6 | Label, State, Highlight intent | Content toc link (Oblivion). Properties: State (Active, Default, Hover); Highlight intent (Neutral, Accent); Label. Uses Oblivion tokens only. Code: <ContentToc |
| Content surround item | 6 | Title, Description, Align, State | Content surround item (Oblivion). Properties: Align (Left, Right); State (Default, Focused, Hover); Title; Description. Uses Oblivion tokens only. Code: <Conten |
| Content navigation items | 4 | Active, Highlight intent | Content navigation items (Oblivion). Properties: Active (True, False); Highlight intent (Neutral, Accent). Uses Oblivion tokens only. Code: <ContentNavigationIt |
| Content navigation item | 18 | Leading icon, Show leading icon, Label, Show badge, Show trailing icon, Active, State, Highlight intent, Appearance | Content navigation item (Oblivion). Properties: Active (True, False); State (Default, Focused, Hover); Highlight intent (Neutral, Accent); Appearance (Link, Pil |
| Content navigation link | 56 | Show leading icon, Show badge, Show trailing icon, Label, Leading icon, Intent, Appearance, State, Active, Highlight, External | Content navigation link (Oblivion). Properties: Intent (Neutral, Accent); Appearance (Link, Pill); State (Default, Hover, Disabled, Focused); Active (False, Tru |
| Tab | 300 | Show badge, Label, Show avatar, Show icon, Icon, Intent, Appearance, Size, State, Leading content | Tab (Oblivion). Properties: Intent (Neutral, Accent); Appearance (Pill, Link (Horizontal), Link (Vertical)); Size (Extra small, Small, Medium, Large, Extra larg |
| Table head item | 3 | Text, Appearance | Table head item (Oblivion). Properties: Appearance (Text, Sortable, Checkbox); Text. Uses Oblivion tokens only. Code: <TableHeadItem /> |
| Table body item | 5 | Text, Text 2, Show avatar, Appearance | Table body item (Oblivion). Properties: Appearance (Badge, Checkbox, User, Text, Dropdown Menu); Text; Text 2; Show avatar. Uses Oblivion tokens only. Code: <Ta |
| Stepper_Item | 350 | Icon, Text, Size, Intent, Appearance, State | Stepper_Item (Oblivion). Properties: Size (Extra small, Small, Medium, Large, Extra large); Intent (Accent, Neutral, Secondary, Success, Info, Warning…); Appear |
| Slider indicator | 30 | Intent, Size, State | Slider indicator (Oblivion). Properties: Intent (Neutral, Accent, Danger); Size (Extra small, Small, Medium, Large, Extra large); State (Default, Focused). Uses |
| Select menu item | 80 | Label, Icon, Size, State, Leading content | Select menu item (Oblivion). Properties: Size (Extra small, Small, Medium, Large, Extra large); State (Default, Selected, Hover, Disabled); Leading content (Ava |
| NavigationMenu(ChildList) | 1 | — | NavigationMenu(ChildList) (Oblivion). Uses Oblivion tokens only. Code: <NavigationMenuChildList /> |
| NavigationMenu(DropdownItem) | 4 | Icon, Show icon, Title, Description, Show description, State | NavigationMenu(DropdownItem) (Oblivion). Properties: State (Active, Default, Focused, Hover); Icon; Show icon; Title; Description; Show description. Uses Oblivi |
| Navigation menu item | 108 | Show leading icon, Show badge, Show trailing icon, Label, Leading icon, Show children, Intent, Orientation, Appearance, State, Active, Highlight, External | Navigation menu item (Oblivion). Properties: Intent (Neutral, Accent); Orientation (Horizontal, Vertical); Appearance (Link, Pill); State (Default, Hover, Disab |
| Input menu item | 80 | Label, Icon, Size, State, Leading content | Input menu item (Oblivion). Properties: Size (Extra small, Small, Medium, Large, Extra large); State (Default, Selected, Hover, Disabled); Leading content (Avat |
| Dropdown menu item | 180 | Label, Leading icon, Trailing icon, Size, State, Leading content, Trailing content | Dropdown menu item (Oblivion). Properties: Size (Extra small, Small, Medium, Large, Extra large); State (Default, Hover, Disabled, Selected); Leading content (A |
| Slot | 1 | — | Slot (Oblivion). Uses Oblivion tokens only. Code: <Slot /> |
| Command palette item | 27 | Leading icon, Trailing icon, Label, Show description, Description, State, Leading content, Trailing content | Command palette item (Oblivion). Properties: State (Default, Disabled, Hover); Leading content (Icon, Avatar, None); Trailing content (None, Icon, Keyboard key) |
| Carousel indicators | 5 | Position | Carousel indicators (Oblivion). Properties: Position (1, 2, 3, 4, 5). Uses Oblivion tokens only. Code: <CarouselIndicators /> |
| Carousel / Dot | 2 | State | Carousel / Dot (Oblivion). Properties: State (Default, Active). Uses Oblivion tokens only. Code: <Carousel /> |
| calendar-item | 120 | Show chip, Date value, Intent, Size, Appearance, State | calendar-item (Oblivion). Properties: Intent (Accent, Neutral, Secondary); Size (Extra small, Small, Medium, Large, Extra large); Appearance (Data, Data-disable |
| Collapsible_panel | 4 | Leading icon, Show leading icon, Label, Trailing icon, Description, State | Collapsible_panel (Oblivion). Properties: State (Closed, Disabled, Focused, Open); Leading icon; Show leading icon; Label; Trailing icon; Description. Uses Obli |
| Code tree items | 2 | Open | Code tree items (Oblivion). Properties: Open (True, False). Uses Oblivion tokens only. Code: <CodeTreeItems /> |
| Code tree link | 4 | Show leading icon, Show trailing icon, Label, Leading icon, Active, State | Code tree link (Oblivion). Properties: Active (False, True); State (Default, Hover); Show leading icon; Show trailing icon; Label; Leading icon. Uses Oblivion t |
| Tree link | 60 | Show leading icon, Show trailing icon, Label, Leading icon, Trailing icon, Intent, Size, Selected, State | Tree link (Oblivion). Properties: Intent (Neutral, Accent, Secondary); Size (Extra small, Small, Medium, Large, Extra large); Selected (False, True); State (Def |
| Tree item | 15 | Open, Size, Intent | Tree item (Oblivion). Properties: Size (Extra small, Small, Medium, Large, Extra large); Intent (Neutral, Accent, Secondary); Open. Uses Oblivion tokens only. C |
| Pricing table tier | 1 | Price, Title, Show billing period, Show badge, Show discount, Discount, Billing cycle, Show billing cycle, Description, Billing period, Appearance | Pricing table tier (Oblivion). Properties: Appearance (Default); Price; Title; Show billing period; Show badge; Show discount; Discount; Billing cycle; Show bil |
| Column value | 3 | Text, Value | Column value (Oblivion). Properties: Value (True, Default, Text); Text. Uses Oblivion tokens only. Code: <ColumnValue /> |
| Pricing table cell | 5 | Appearance | Pricing table cell (Oblivion). Properties: Appearance (Default, True, Text, Title, Empty). Uses Oblivion tokens only. Code: <PricingTableCell /> |
| Pricing table header | 2 | Appearance | Pricing table header (Oblivion). Properties: Appearance (Default, Empty). Uses Oblivion tokens only. Code: <PricingTableHeader /> |
| Pricing table column | 2 | Highlight | Pricing table column (Oblivion). Properties: Highlight (False, True). Uses Oblivion tokens only. Code: <PricingTableColumn /> |
| Timeline item | 20 | Show separator, Date, Title, Description, Orientation, Active, Size | Timeline item (Oblivion). Properties: Orientation (Vertical, Horizontal); Active (False, True); Size (Medium, Extra small, Small, Large, Extra large); Show sepa |
| File upload | 200 | Show actions, Label, Description, Show label, Show description, Appearance, Layout, Position, Intent, Highlight, Files, Size | File upload (Oblivion). Properties: Appearance (Area, Button); Layout (List); Position (Outside, Inside); Intent (Default, Accent, Secondary, Success, Info, War |
| File | 6 | File name, File size, Size, Appearance | File (Oblivion). Properties: Size (Extra large, Extra small, Small, Medium, Large); Appearance (List, Grid); File name; File size. Uses Oblivion tokens only. Co |
| Files | 2 | Show file top slot, Show file bottom slot, File top slot, File bottom slot, Appearance | Files (Oblivion). Properties: Appearance (List, Grid); Show file top slot; Show file bottom slot; File top slot; File bottom slot. Uses Oblivion tokens only. Co |
| Code group tabs item | 3 | Show icon, Icon, Label, State | Code group tabs item (Oblivion). Properties: State (Default, Hover, Active); Show icon; Icon; Label. Uses Oblivion tokens only. Code: <CodeGroupTabsItem /> |

Not exported: `Logo` (export error). Use the Oblivion Logo component on the `◎ Oblivion Brand` page. **[F]**
