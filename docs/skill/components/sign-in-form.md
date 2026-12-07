---
component: Sign-in form
figma_page: "❖ Sign-in form"
component_sets: ["Sign-in form"]
variants_total: 1
source: read-only export of "Oblivion Design System V1" (plugin v24, 27 Nov 2026), updated for the relink and final fixes of 27 Nov 2026 (plugins v26–v28)
tags: "[F] read from Figma · [T] from a token description · [P] approved convention · [!] known issue"
---

# Sign-in form

A ready-made authentication form (sign in, register, reset password). **[P]**

> Figma description: *A customizable Form to create login, register or password reset forms.* **[F]**

## When to use

- Authentication screens. **[P]**

From the usage notes already in Figma **[F]**:
- Authenticate to access protected content or features
- Create new accounts or register for your service
- Sign in with social media or third-party providers
- Reset passwords or recover account access

## When not to use

- General forms (compose Form field + inputs instead). **[P]**
## Properties

1 variant(s). **[F]**

| Property | Type | Values | Default |
|---|---|---|---|
| `Icon` | instance swap | component swap | user / Style=Linear |
| `Title` | text | text | Login |
| `Show description` | boolean | true / false | True |
| `Description` | text | text | Enter your credentials to access your account. |
| `Show providers` | boolean | true / false | True |
| `Show separator` | boolean | true / false | True |
| `Show terms` | boolean | true / false | True |
| `Terms` | text | text |  By signing in, you agree to our Terms of Service. |
| `Show icon` | boolean | true / false | True |

## Anatomy (default variant)

- **Container** (component, 384x628): vertical auto layout
  - **Header** (frame): vertical auto layout
    - **user** (instance): → user / Style=Linear; props: shown by:Show icon,swap:Icon
    - **Title + description** (frame): vertical auto layout
      - **Login** (text): props: text:Title; style Oblivion/Heading/Small
      - **Enter your credentials to access your account.** (text): props: shown by:Show description,text:Description; style Oblivion/Body/Large
  - **Providers** (frame): vertical auto layout; props: shown by:Show providers
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Subtle, Size=Medium, State=Default, Slot=Icon, Square=False
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Subtle, Size=Medium, State=Default, Slot=Icon, Square=False
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Subtle, Size=Medium, State=Default, Slot=Icon, Square=False; hidden by default
    - **Button / Neutral** (instance): horizontal auto layout; → Button / Neutral / Appearance=Subtle, Size=Medium, State=Default, Slot=Icon, Square=False; hidden by default
  - **Divider** (instance): horizontal auto layout; → Divider / Intent=Neutral, Size=Extra small, Orientation=Horizontal, Separator=Solid, Slot=Text; props: shown by:Show separator
  - **Fields** (frame): vertical auto layout
    - **Form field** (instance): vertical auto layout; → Form field / Size=Medium, Input=Input, Orientation=Vertical, Error=False
    - **Form field** (instance): vertical auto layout; → Form field / Size=Medium, Input=Input, Orientation=Vertical, Error=False
    - **Form field** (instance): vertical auto layout; → Form field / Size=Medium, Input=Input, Orientation=Vertical, Error=False; hidden by default
    - **Checkbox** (instance): horizontal auto layout; → Checkbox / Intent=Neutral, Size=Medium, State=Default
  - **Footer** (frame): vertical auto layout
    - **Button / Primary** (instance): horizontal auto layout; → Button / Primary / Appearance=Filled, Size=Medium, State=Default, Slot=Icon, Square=False
    - **By signing in, you agree to our Terms of Service.** (text): props: shown by:Show terms,text:Terms; style Oblivion/Label/Large

## Tokens used

| Token | Kind | Where in the component |
|---|---|---|
| `color/accent/default` | oblivion | Button / Primary: fill |
| `color/border/default` | oblivion | container: border |
| `color/border/strong` | oblivion | Button / Neutral: border |
| `color/surface/canvas` | oblivion | container: fill |
| `color/surface/sunken` | oblivion | Button / Neutral: fill |
| `color/text/primary` | oblivion | Login: text colour |
| `color/text/tertiary` | oblivion | Enter your credentials to access your account.: text colour; By signing in, you agree to our Terms of Service.: text colour |
| `dimension/20` | oblivion | Fields: gap; Footer: gap |
| `radius/card` | oblivion | container: corner radius |
| `radius/control` | oblivion | Button / Neutral: corner radius; Button / Primary: corner radius |
| `space/gap/extra-large` | oblivion | container: gap |
| `space/gap/extra-small` | oblivion | Form field: gap; Title + description: gap |
| `space/gap/medium` | oblivion | Providers: gap; Divider: gap |
| `space/gap/small` | oblivion | Button / Neutral: gap; Header: gap; Checkbox: gap; Button / Primary: gap |
| `space/inset/extra-large` | oblivion | container: padding left; container: padding top; container: padding right; container: padding bottom |
| `space/inset/medium` | oblivion | Button / Neutral: padding left; Button / Neutral: padding right; Button / Primary: padding left; Button / Primary: padding right |
| `space/inset/small` | oblivion | Button / Neutral: padding top; Button / Neutral: padding bottom; Button / Primary: padding top; Button / Primary: padding bottom |
| `typography/body/large/font-family` | oblivion | Enter your credentials to access your account.: font family |
| `typography/body/large/font-size` | oblivion | Enter your credentials to access your account.: font size |
| `typography/body/large/font-weight` | oblivion | Enter your credentials to access your account.: font weight |
| `typography/body/large/line-height` | oblivion | Enter your credentials to access your account.: line height |
| `typography/heading/small/font-family` | oblivion | Login: font family |
| `typography/heading/small/font-size` | oblivion | Login: font size |
| `typography/heading/small/font-weight` | oblivion | Login: font weight |
| `typography/heading/small/line-height` | oblivion | Login: line height |
| `typography/label/large/font-family` | oblivion | By signing in, you agree to our Terms of Service.: font family |
| `typography/label/large/font-size` | oblivion | By signing in, you agree to our Terms of Service.: font size |
| `typography/label/large/font-weight` | oblivion | By signing in, you agree to our Terms of Service.: font weight |
| `typography/label/large/line-height` | oblivion | By signing in, you agree to our Terms of Service.: line height |

Text styles: `Oblivion/Heading/Small`, `Oblivion/Body/Large`, `Oblivion/Label/Large` **[F]**

Built from: Button (3×), Form field (2×), user (1×), Divider (1×), Checkbox (1×) **[F]**

## Known issues

- None found. Every colour, spacing, radius and text value is linked to an Oblivion token or style. **[F]**

## Where it is used


## Agent checklist

- Place an instance of this component; never rebuild it from frames, shapes or text.
- Change it only through the properties above (and icon/avatar swaps). Never override colours, spacing, radius, text styles or effects.
- Never detach. If a needed variant or property does not exist, stop and report it (see "Missing component workflow" in `Oblivion.md`).
- Choose values by meaning (Intent, Appearance, Size) using the rules in `Oblivion.md`, not by look.

## Figma and code

- Figma: [Sign-in form](https://www.figma.com/design/5j9wNybiUzBshJdO0mO4E0/Oblivion-Design-System-V1?node-id=4034-46022)
- Code: `import {SignInForm} from '@oblivion/react';` ([source](https://github.com/duvvur-oblivion/oblivion/blob/main/packages/react/src/components/pages.tsx))
