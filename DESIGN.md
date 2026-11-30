---
name: Guilherme Filho
description: Personal site of a platform and infrastructure engineer; a person, not a dashboard.
colors:
  night-ground: "#0B111C"
  night-surface: "#111A29"
  night-surface-raised: "#16213A"
  night-hairline: "#1E2A3D"
  night-rule: "#2B3A54"
  night-ink: "#E9EEF6"
  night-text: "#A9B5C8"
  night-muted: "#8391A8"
  ice-accent: "#9DC1F4"
  ice-accent-soft: "rgba(157,193,244,.11)"
  day-ground: "#F3F5F8"
  day-surface: "#FFFFFF"
  day-surface-raised: "#E7ECF3"
  day-hairline: "#DCE2EA"
  day-rule: "#C2CBD8"
  day-ink: "#0E1626"
  day-text: "#3A4558"
  day-muted: "#566275"
  cobalt-accent: "#1E4DB7"
  cobalt-accent-soft: "rgba(30,77,183,.08)"
typography:
  display:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.4rem + 2.4vw, 3.375rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
    fontFeature: "\"tnum\""
  lead:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  row-title:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 650
    lineHeight: 1.4
  body:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.72
  body-sm:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Hanken Grotesk, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.14em"
rounded:
  hairline: "2px"
  chip: "0.25rem"
  control: "0.375rem"
  round: "50%"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "8": "2rem"
  "10": "2.5rem"
  "14": "3.5rem"
  gutter: "clamp(1.25rem, 5vw, 6rem)"
  section: "clamp(5rem, 12vh, 8rem)"
components:
  button-primary:
    backgroundColor: "{colors.ice-accent}"
    textColor: "{colors.night-ground}"
    rounded: "{rounded.control}"
    padding: "0 1.125rem"
    height: "2.75rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.control}"
    padding: "0 1.125rem"
    height: "2.75rem"
  button-secondary-hover:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.night-ink}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.night-text}"
    rounded: "{rounded.control}"
    size: "2.75rem"
  icon-button-hover:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.night-ink}"
  chip:
    backgroundColor: "{colors.ice-accent-soft}"
    textColor: "{colors.ice-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0.1875rem 0.625rem"
  row:
    backgroundColor: "transparent"
    textColor: "{colors.night-text}"
    rounded: "{rounded.control}"
    padding: "1.5rem"
  row-hover:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.ice-accent}"
  avatar:
    rounded: "{rounded.round}"
    size: "4rem"
---

# Design System: Guilherme Filho

## Overview

**Creative North Star: "The Engineer's Notebook, Open on the Desk"**

The site reads like a person talking, not a product being sold. On wide screens a fixed identity column holds who he is and how to reach him (photo, name, role, one-sentence tagline, a section index and the email button); beside it a reading column carries the story in first-person prose. Numbers appear inside sentences that explain them, then once more in the single short facts list at the end of About. Everything else is rows separated by hairlines.

The ground is a near-black blue at night and a cool paper grey by day, with one pale accent used for links, the current section and the primary action. There is one typeface, Hanken Grotesk, at a handful of weights. Surfaces stay flat and borderless at rest; the only lift is a list row being pointed at, which takes a faint surface while its siblings step back. Nothing glows, nothing is a pill, nothing is a gradient.

Dark is the default. The page follows the operating system when it states a preference, and the theme switch overrides it; the choice is stored locally and applied before the first paint, so neither theme ever flashes. The whole page is sized in rem so a 4K monitor at 100% gets a proportionally larger page rather than a narrow strip in the middle of the screen.

**Key Characteristics:**
- Two columns on wide screens (five-twelfths identity, seven-twelfths reading); one column below 1024px.
- One typeface, one accent, hairline rules, no boxes at rest.
- Rows, not cards: case studies, articles, toolbox, homelab and results are all ruled rows.
- Sober motion: short colour and background fades, one easing curve, all removed under reduced motion.
- Dark by default, light on request, both at WCAG 2.2 AA.

## Colors

A cool, low-chroma blue-grey neutral ramp in each theme, with a single accent: pale ice blue at night, deep cobalt by day.

### Primary
- **Ice Accent** (dark theme): link underlines, the current item in the section index on hover, row titles on hover, the primary button fill, list markers, step numbers, the last stop on the request path, text selection and the focus ring.
- **Cobalt Accent** (light theme): the same roles in the light theme. It is a different hue weight, not a tint, so it holds contrast on paper grey.
- **Ice / Cobalt Accent Soft**: the background of tech chips only, at 11% (dark) and 8% (light) opacity of the accent.

### Neutral
- **Night Ground / Day Ground**: the page background; also the browser bar colour in each theme.
- **Night Surface / Day Surface**: a pointed-at row, a hovered icon button or secondary button. Never used at rest.
- **Night Surface Raised / Day Surface Raised**: inline code and the avatar placeholder.
- **Night Hairline / Day Hairline**: row separators, the top rule of the facts list, the colophon and footer rules.
- **Night Rule / Day Rule**: slightly stronger lines: the request path line and its dots, the avatar ring, secondary button borders, the contact email underline at rest, the scrollbar thumb.
- **Night Ink / Day Ink**: headings, names, bold words, toolbox values, link text.
- **Night Text / Day Text**: running prose.
- **Night Muted / Day Muted**: dates, intros, captions, toolbox keys, index links at rest. It is the lowest-contrast colour allowed for text (at least 4.5:1 on the ground).

### Named Rules
**The One Accent Rule.** Each theme has exactly one accent. It marks what can be acted on or where you are; it is never a fill for decoration.

**The Lines Are Not Text Rule.** Hairline and Rule colours are for strokes only. No text is ever set in them.

**The Theme Pair Rule.** Every token exists in both themes and changes together; the light theme is applied by the OS preference or by the explicit choice, and the dark values are the default when neither applies.

## Typography

**Display Font:** Hanken Grotesk (with Segoe UI, Roboto, Helvetica, Arial, sans-serif)
**Body Font:** Hanken Grotesk (same stack)
**Label/Mono Font:** inline code uses the system monospace stack (ui-monospace, SFMono-Regular, Menlo, Consolas); there is no second brand face.

**Character:** One grotesque, self-hosted as a single variable file (weights 100 to 900), doing all the work through weight and size. Headings are tight and bold; prose is open and long-leaded.

### Hierarchy
- **Display** (700, fluid 2.25 to 3.375rem, 1.02, -0.035em): the name in the identity column. One per page.
- **Headline** (700, fluid 2 to 3rem, 1.08, -0.03em): the case-study title and the 404 heading.
- **Title** (700, 1.5rem, 1.2, -0.02em): section headings inside a case study.
- **Figure** (700, 1.375rem, tabular numerals): the values in the About facts list; result values in case studies use the same voice at 1.125rem.
- **Lead** (400, 1.1875rem, 1.55): the role line (at 550), the case-study lead, and the contact closing sentence.
- **Row title** (650, 1.0625rem, 1.4): case-study and article titles in rows, homelab keys, sub-headings.
- **Body** (400, 1.0625rem, 1.72, max 66ch): reading prose. Base text elsewhere is 1rem at 1.65.
- **Body small** (400, 0.9375rem, 1.6, max 62ch): row summaries, toolbox rows, intros.
- **Caption** (400, 0.875rem to 0.8125rem): location line, facts descriptions, notes, colophon, footer.
- **Label** (700, 0.75rem, 0.14em, uppercase): the section index links and, at 0.8125rem, the sticky section titles on narrow screens and the closing heading of a case study. Row dates use the same small caps at 650 weight and 0.08em.

### Named Rules
**The One Face Rule.** Hanken Grotesk is the only typeface. Hierarchy comes from weight (400, 550, 600, 650, 700) and size, never from a second family.

**The Numbers In Sentences Rule.** A number is first told inside a sentence that gives it context. Tabular figures are used wherever numbers line up (facts, results, dates, step counters).

## Layout

The home page is a centred grid of at most 80rem with a fluid side gutter (1.25rem to 6rem) and two columns in a 5:7 ratio with a fluid gap (3rem to 7rem). The identity column is sticky and full viewport height, with the email button, GitHub, LinkedIn and the theme switch pinned to its bottom. The reading column opens directly on the About prose; its section headings are visually hidden on wide screens because the index names the sections. Sections are separated by generous space (5rem to 8rem), not by rules.

Case studies and the 404 page use one reading column of 52rem under a sticky top bar (avatar and name on the left, theme switch and email button on the right). Results are ruled rows of three columns (what, value, meaning); outcomes sit in a two-column ruled grid; steps are a numbered ruled list.

Responsive behaviour:
- Below 1024px: one column, identity block on top, the index hidden, and each section title becomes a sticky translucent strip while its section scrolls.
- Below 640px: facts become label/value rows, definition rows stack, list rows lose their hover surface and gain a top rule instead, the request path turns vertical, and the top-bar email button shows only its icon.
- Under 520px of height (landscape phones, 200% zoom): nothing is pinned.
- Large screens: the root size steps to 112.5% from 1800px, 125% from 2400px and 137.5% from 3200px. Because every size is in rem, the whole page scales together.

### Named Rules
**The Rem Everywhere Rule.** Type, spacing, controls and containers are in rem so the large-screen root steps scale everything at once. Only strokes (1px rules, 2px focus outline) are in pixels.

**The Same-Origin Rule.** The site ships under a strict same-origin content security policy: no inline style attributes, no inline scripts, no third-party fonts or requests. Every style lives in the one stylesheet; every behaviour in the two small script files.

## Elevation & Depth

Flat by default. Depth comes from tonal steps (ground, surface, raised surface) and hairlines, not from shadows. A single soft, two-layer ambient shadow exists and appears only together with the surface colour on a list row that is hovered or focused; it is darker and denser in the dark theme, almost invisible in the light one. Sticky bars use the ground colour at 88% with a 10px backdrop blur so text passing beneath stays legible.

### Shadow Vocabulary
- **Row lift** (`box-shadow: 0 1px 2px rgba(0,0,0,.35), 0 8px 24px rgba(0,0,0,.25)` dark; `0 1px 2px rgba(14,22,38,.06), 0 8px 24px rgba(14,22,38,.08)` light): pointed-at or focused rows in Work, Articles and the case-study "next" link. Nowhere else.

### Named Rules
**The No Boxes At Rest Rule.** Nothing has a background panel or shadow until it is pointed at. If a block needs separation at rest, it gets a hairline.

**The No Glow Rule.** No coloured shadows, outer glows, luminous rims or gradients. The one gradient in the stylesheet only draws a 1px rule.

## Shapes

Small, quiet corners. Controls and hover rows use a 0.375rem radius; tech chips and inline code use 0.25rem; the focus outline is softened to 2px. The only full circles are the avatar (with a 1px ring in the Rule colour) and the 7px stops on the request path. Lines are 1px everywhere. There are no pill shapes: nothing gets a radius large enough to round its ends.

## Components

### Buttons
Plain and confident; one filled action per view.
- **Shape:** gently rounded (0.375rem), 2.75rem tall, 1.125rem side padding, 650 weight at 0.9375rem, optional 1rem leading icon.
- **Primary:** accent fill with ground-coloured text. Used for "Email me" in the identity column and the top bar, "View the code" in a case study, and the 404 return link. Hover brightens it slightly (8%); press nudges it down 1px.
- **Secondary:** transparent with a 1px Rule-colour border and ink text; hover takes the surface colour and a muted border.
- **Icon button:** 2.75rem square, transparent, text colour; hover takes the surface colour and ink. Used for GitHub, LinkedIn and the theme switch, which shows the icon of the theme it will switch to.

### Chips
- **Style:** accent text on the soft accent tint, 0.25rem corners, label size (0.75rem, 650), no border, text only.
- **State:** static. Chips name the technologies of a case study or a project row; they are not filters and not links.

### Rows
The signature container: rows instead of cards.
- **Corner Style:** 0.375rem, visible only on hover.
- **Background:** transparent at rest; surface colour plus the row-lift shadow on hover or keyboard focus. The whole row is one link (the title's hit area covers it); the title turns accent and its arrow nudges up and right.
- **Sibling dimming:** on devices with a pointer, hovering one row fades its siblings to 55% opacity.
- **Layout:** a 7rem date column (small caps, tabular) beside the body (title, summary, secondary links, chips). 1.5rem padding, pulled out by the same amount so text aligns with the column.

### Definition rows
Toolbox and Homelab are definition lists drawn as ruled rows: an 11rem key column and a value column, hairline above and below each row. Toolbox keys are muted and values are ink; Homelab keys are ink and values are prose.

### Facts list
The only short-facts list on the site, kept at the end of About on the owner's request: two columns (at most 36rem wide) under a hairline, each a figure (1.375rem, 700, tabular) over a one-line caption. It is not a pattern to repeat elsewhere; case-study results use plain ruled rows.

### Navigation
- **Section index (home, wide screens):** small uppercase labels, each preceded by a 2rem line. The section being read turns ink and its line grows to 4rem, set by a scroll position check; a click holds the chosen item briefly.
- **Top bar (case studies, 404):** sticky, translucent ground with blur, hairline below; avatar and name as the home link, theme switch, primary email button.
- **Back link:** a muted "All projects" link with a reversed arrow above the case-study title.

### Request path
The homelab path is an ordered list drawn on one shared line: four stops, each a 7px circle sitting on the line, the last one filled with the accent to mark where the page is served. It turns vertical on phones.

### Contact
A single closing sentence at lead size, then the email address as a large link (fluid 1.25 to 1.875rem, 650) underlined in the Rule colour, which turns accent on hover while the trailing arrow slides right.

## Do's and Don'ts

### Do:
- **Do** keep dark as the default and define every new colour in both themes.
- **Do** set everything in Hanken Grotesk and size it in rem, so the 1800/2400/3200px root steps scale it.
- **Do** separate content with 1px hairlines and space, and reserve the surface colour and row-lift shadow for hover and focus.
- **Do** put numbers inside sentences first, with tabular figures where they line up.
- **Do** use the accent only for links, current position, focus, selection and the one primary action.
- **Do** keep text at or above the Muted colour's contrast (4.5:1) in both themes, focus visible as a 2px accent outline, and targets at least 2.75rem for controls.
- **Do** keep every style in the stylesheet and every behaviour in the script files, so the strict same-origin policy holds.

### Don't:
- **Don't** add glows, coloured shadows, luminous rims or decorative gradients.
- **Don't** use pill shapes; corners stop at 0.375rem except the avatar and path dots.
- **Don't** put icons inside chips or other compact labels; chips are text only.
- **Don't** add another short-facts list or stat strip; the one in About is the only one, and results elsewhere are plain rows.
- **Don't** wrap content in boxed cards or panels at rest.
- **Don't** add a second typeface or load fonts from a third party.
- **Don't** use inline style attributes or inline scripts.
