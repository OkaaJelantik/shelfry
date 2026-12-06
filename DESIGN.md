---
version: alpha
name: Shelfry — Modern Minimalist
description: "Grayscale-first interface for inspecting and changing the filesystem state that agentic coding harnesses read from. Four colors, two weights, one accent-free hierarchy."
colors:
  charcoal: "#36454f"
  charcoal-deep: "#243039"
  charcoal-soft: "#4a5b66"
  slate: "#5f6f7d"
  slate-soft: "#6b7d8d"
  light-gray: "#d3d3d3"
  light-gray-soft: "#eaeaea"
  light-gray-faint: "#f5f5f5"
  white: "#ffffff"
typography:
  headline-display:
    fontFamily: DejaVu Sans
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: DejaVu Sans
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.005em
  headline-md:
    fontFamily: DejaVu Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.4
  body-lg:
    fontFamily: DejaVu Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: DejaVu Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: DejaVu Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  label-lg:
    fontFamily: DejaVu Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.06em
  label-md:
    fontFamily: DejaVu Sans
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.08em
  label-sm:
    fontFamily: DejaVu Sans
    fontSize: 10px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.1em
  code:
    fontFamily: DejaVu Sans Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
  sm: 2px
  md: 4px
  lg: 6px
  full: 9999px
spacing:
  base: 8px
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  xxxl: 48px
  sidebar: 216px
  row-height: 36px
  gutter: 16px
components:
  app-shell:
    backgroundColor: "{colors.white}"
    textColor: "{colors.charcoal}"
  sidebar:
    backgroundColor: "{colors.light-gray-faint}"
    textColor: "{colors.charcoal}"
    width: "{spacing.sidebar}"
  sidebar-item:
    backgroundColor: "{colors.light-gray-faint}"
    textColor: "{colors.slate}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "{spacing.row-height}"
  sidebar-item-active:
    backgroundColor: "{colors.light-gray-soft}"
    textColor: "{colors.charcoal}"
  page-header:
    backgroundColor: "{colors.white}"
    textColor: "{colors.charcoal}"
    typography: "{typography.headline-display}"
    padding: "{spacing.xl}"
  button-primary:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.white}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "32px"
  button-primary-hover:
    backgroundColor: "{colors.charcoal-deep}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "32px"
  button-secondary-hover:
    backgroundColor: "{colors.light-gray-faint}"
    textColor: "{colors.charcoal}"
  button-ghost:
    backgroundColor: "{colors.white}"
    textColor: "{colors.slate}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
    height: "32px"
  button-ghost-hover:
    backgroundColor: "{colors.light-gray-faint}"
    textColor: "{colors.charcoal}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "32px"
  list-row:
    backgroundColor: "{colors.white}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body-md}"
    padding: "{spacing.md}"
    height: "{spacing.row-height}"
  list-row-hover:
    backgroundColor: "{colors.light-gray-faint}"
    textColor: "{colors.charcoal}"
  list-row-selected:
    backgroundColor: "{colors.light-gray-soft}"
    textColor: "{colors.charcoal}"
  list-row-inactive:
    backgroundColor: "{colors.white}"
    textColor: "{colors.slate-soft}"
  chip:
    backgroundColor: "{colors.light-gray-faint}"
    textColor: "{colors.slate}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
    height: "18px"
  tooltip:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
---

# Shelfry — Modern Minimalist

## Overview

Shelfry is a desktop tool for one narrow, technical job: showing a developer what their agents can see, and changing it without breaking anything. The interface should read like an instrument panel, not a product page.

The audience is a working engineer who already knows what a symlink is and does not want to be congratulated for installing a Skill. That shapes three things:

- **The screen is mostly list.** A Workspace has Skills; a Library has Library Items. Both are lists of rows with state. The design exists to make state legible at a glance and to make the one action per row obvious.
- **State is carried by position and typography, never by hue.** Almost every meaningful value in this product is an enumeration — Mode, Enabled, observed status — not a quantity. Hue would imply urgency that does not exist, and it would compete with the one place hue is allowed to mean something: the security flag.
- **Restraint is the aesthetic.** Four colors, two weights, no gradients, no shadows on flat content. The density is desktop-grade (compact rows, small type), because the user is scanning for exceptions, not reading an article.

Target devices range from a 1280×800 laptop to a 2560-wide display. The layout is a fixed sidebar plus a fluid main pane; it never becomes a grid of cards.

## Colors

A four-step grayscale, used strictly in service of hierarchy. There is no accent color in the chrome — the only chromatic event in the entire interface is a security finding.

- **Charcoal (#36454f):** Primary. All headline and body text on light surfaces, and the fill of the single primary button per view. It is dark enough to carry long text without the harshness of pure black.
- **Slate Gray (#5f6f7d):** Secondary. Metadata, secondary labels, counts, disabled row text, and the icon stroke of inactive navigation. Everything a user can skim but not act on. It is darkened from the theme's nominal `#708090` because that value lands at 4.05:1 on white and fails AA for text; the nominal gray survives as **Slate Soft (#6b7d8d)**, used only for strokes and for text that is deliberately inactive.
- **Light Gray (#d3d3d3):** Structural. Dividers, table rules, input borders at rest, and the fill of a selected row's background when paired with its soft variant.
- **White (#ffffff):** Surface. The main pane, row backgrounds, dialogs, and the popover layer.

Two derived steps exist for states that would otherwise need a new hue: **Charcoal Deep (#243039)** for the pressed primary button, and **Charcoal Soft (#4a5b66)** for hover lifts on dark fills. **Slate Soft** carries strokes and deliberately-inactive text; the two light-gray tints carry hover and selection.

Security findings are the one exception to the grayscale rule: a flagged Library Item is marked with a neutral but distinct badge treatment — a filled charcoal chip with white text and an exclamation glyph — so it reads as *attention*, not as *error*. Nothing in this product is allowed to look like a red alert; the worst thing that happens is a Skill is asked to be disabled and does not fully comply, and that is reported, not alarmed over.

## Typography

Two weights of **DejaVu Sans**: Bold for anything that is a title, a label, or a column header; Regular for anything that is read. **DejaVu Sans Mono** appears only for paths, Skill names in a scan row, and CLI output — the three places where character-level precision matters and where a user may select text to copy.

DebuVu Sans is a system-installed default on Linux and is used here deliberately: it is metrically sturdy at small sizes, its Bold is genuinely bold, and it costs nothing to load. There is no web font, no loading state, no fallback flash.

Levels:

- **headline-display (28px Bold):** The page title. One per page, ever.
- **headline-lg (20px Bold):** Section headings and dialog titles.
- **headline-md (16px Bold):** The name of a selected Library Item or a Workspace in the detail header.
- **body-lg (15px):** Long-form readable content — a Skill's )document, a description.
- **body-md (13px):** The default UI size. Rows, buttons, inputs, navigation.
- **body-sm (12px):** Helper text and secondary explanation.
- **label-lg / label-md / label-sm:** Uppercase-set labels for section eyebrows, column headers, and chips. Letter spacing increases as size decreases.
- **code (12px Mono):** File paths, status strings, CLI output.

The jump from body-lg to body-md is intentional: readable prose and dense UI are different jobs and should not look the same.

## Layout

A **fixed sidebar + fluid main pane** shell.

- Sidebar is 216px, fixed, on `light-gray-faint`, never collapses into a hamburger. Three items: Library, Workspaces, Settings. It is a resource switcher, not a feature tour.
- Main pane is white, full-bleed, with a page header (title + primary action, 24px padding) and then content.
- Content is a single vertical list in a 1200px max-width column, left-aligned. Detail views split 60/40 with a 16px gutter when the window exceeds 1100px, and stack otherwise.
- Spacing scale is 8px base with a 4px half-step and a 2px hairline step: 2, 4, 8, 12, 16, 24, 32, 48. Rows are 36px tall — the density a developer expects from a file manager, not a marketing site.

There is no card grid and no masonry. A grid implies the items are interchangeable; these lists are ordered and their order carries meaning (recently changed first within a Workspace).

## Elevation & Depth

**Flat by default. Depth appears only where an element is genuinely floating above the page.**

- The main pane and rows have no shadow. Hierarchy comes from a 1px `light-gray` rule and from charcoal-versus-slate text.
- Dialogs, the Import sheet, and the tooltip are the only elevated surfaces: white (or charcoal for the tooltip), with a 1px charcoal-tinted border and a single soft drop shadow (`0 4px 16px rgba(54,69,79,0.12)`). No blur radius over 16px; no layered shadow stacks.
- The sidebar is *not* elevated. It is adjacent, separated by a 1px rule, and its slightly tinted background is enough.
- A selected row is a tonal step, not a lifted card: `light-gray-soft` fill, no border change, no shadow.

This is a deliberate limit. In a tool where a wrong click changes files on disk, an interface that keeps shifting its depth plane is a reliability problem disguised as polish.

## Shapes

**Architectural sharpness with one concession.** Everything rectangular uses a 4px radius: rows, inputs, buttons, dialogs, the import sheet. Chips and badges use 2px. Nothing uses 6px except the sidebar's active-item indicator, which is a filled rectangle rather than a border.

Pills (9999px) appear in exactly one place: the Enabled toggle knob, where a circular indicator is the only shape that reads unambiguously as *switch*.

No shape is used decoratively. A border-radius is a signal that a surface is an input or an action; it is never applied to a heading, a divider, or an icon container.

## Components

**Buttons.** Three variants, one primary per view. Primary is charcoal fill with white text; secondary is a white fill with a 1px light-gray border and charcoal text; ghost is text-only slate that turns charcoal on hover and takes a faint background. All are 32px tall with 12px horizontal padding and 13px body text. Destructive actions (Remove from library, Forget Workspace) use the *primary* shape with charcoal fill and an explicit consequence label — never a red variant, and never an icon-only control.

**Lists.** The dominant component. A row is 36px: a leading state glyph (8×8px square, charcoal for enabled, outlined for disabled, hollow for missing), the Skill name in mono, a Mode tag in `label-md`, an evidence/source string in body-sm slate, and trailing row actions revealed on hover. Row hover is `light-gray-faint`; selection is `light-gray-soft`. Rows are separated by a 1px `light-gray` rule, never by gaps.

**Toggles.** A 32×18px rounded-full track with a 14px knob. Enabled is charcoal fill, disabled is `light-gray`. The toggle is the only pill in the system.

**Chips.** 18px tall, 2px radius, `label-sm` uppercase, faint background, slate text. Used for Mode (`LINKED` / `COPIED`) and for observed status (`EXTERNAL`, `MISSING`, `DISABLED`, `DRIFTED`).

**Input fields.** 32px tall, white fill, 1px `light-gray` border, 4px radius, 13px text, slate placeholder. Focus is a 1px charcoal border plus a 2px charcoal-soft outer ring at 20% — never a blue glow. Error state is a 1px charcoal border with body-sm slate message beneath; the message does the explaining, not the color.

**Tooltips.** Charcoal fill, white 12px text, 8px padding, 2px radius, 120ms fade, 400ms delay. Used only to explain an icon and never to carry information that is unavailable elsewhere.

**Navigation.** Sidebar items are 36px rows with 12px padding, 13px body text, slate at rest and charcoal when active, with a filled `light-gray-soft` background for the active item. No icons-only mode, no nested navigation.

## Do's and Don'ts

- Do let typography and spacing carry hierarchy. If a view needs color to be understood, the layout is wrong.
- Do keep one primary button visible per view. More than one means the view has no clear next step.
- Don't introduce a fifth color, a gradient, or a colored status badge. Greys do the work here.
- Don't use red for anything except a literal CLI error string rendered as code. Security flags are attention markers, not alarms.
- Do maintain WCAG AA contrast. Charcoal on white is 9.9:1 and on `light-gray-soft` is 8.2:1. Slate on white is 5.2:1 and on `light-gray-faint` is 4.8:1 — both pass. Never set slate on `light-gray` (2.7:1); that pairing fails and should become charcoal.
- Don't use `slate-soft` for text a user needs to read. At 4.25:1 on white it falls just under AA, so it is reserved for strokes and for rows that are deliberately inactive.
- Don't stack shadows. One shadow, one elevation level, and only on surfaces that actually float.
- Do use DejaVu Sans Mono for anything a user might copy: a path, a Skill name, a status string.
- Don't animate anything except a 120ms fade on tooltips and a 150ms height transition on the import sheet.
- Do keep rows at 36px. A developer scanning 60 Skills needs density; generous 48px rows turn a scan into a scroll.
- Don't build a card grid, a hero section, or an empty state with illustration. Empty states are one line of body-md slate text and one action.
