# Design System Document: Authority in Health

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Curator"**

This design system is built to transform complex health data and authoritative guidelines into a premium, editorial digital experience. Moving beyond the "standard" institutional feel, "The Digital Curator" leverages sophisticated layering, expansive white space, and a high-contrast typographic hierarchy to command respect and ensure clarity.

The experience is defined by **Intentional Asymmetry**. Rather than adhering to a rigid, repetitive grid, we use offset containers and varying content widths to guide the eye through narrative data. This system rejects the "box-on-box" template look in favor of a layered, physical depth that feels like a curated white-paper brought to life.

---

## 2. Colors
Our palette is rooted in the authoritative WHO Blue and Navy, accented by a vibrant spectrum of secondary colors used for data visualization and categorical distinction.

### The "No-Line" Rule
To maintain a premium, editorial feel, **1px solid borders are strictly prohibited** for sectioning or container definition. Boundaries must be established through:
- **Tonal Shifts:** Transitioning from `surface` (#f9f9fa) to `surface-container-low` (#f3f4f5).
- **Negative Space:** Using the Spacing Scale to create "breathing room" that implies containment.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Hierarchy is achieved by nesting surface tokens:
- **Base Layer:** `surface` (#f9f9fa)
- **Primary Content Blocks:** `surface-container-low` (#f3f4f5)
- **Interactive Cards/Elements:** `surface-container-lowest` (#ffffff) to provide a soft "lift."
- **In-Page Overlays:** `surface-container-high` (#e7e8e9)

### The "Glass & Gradient" Rule
For "floating" components (navigation bars, tooltips, or feature modals), utilize **Glassmorphism**. Apply a semi-transparent `surface` color with a `backdrop-blur` of 12px–20px. 

Main CTAs and Hero backgrounds should utilize a **Signature Texture**: a subtle linear gradient from `primary` (#006492) to `primary_container` (#009ade) at a 135-degree angle. This adds "visual soul" and depth that static hex codes cannot provide.

---

## 3. Typography
The system uses a pairing of **Manrope** for impact and **Inter** for utility.

| Level | Token | Font | Size | Weight | Intent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Manrope | 3.5rem | 800 | Hero editorial headlines. |
| **Headline**| `headline-md`| Manrope | 1.75rem | 700 | Section entry points. |
| **Title**   | `title-lg`   | Inter | 1.375rem | 600 | Card titles & sub-headers. |
| **Body**    | `body-lg`    | Inter | 1rem | 400 | Long-form reporting & copy. |
| **Label**   | `label-md`   | Inter | 0.75rem | 500 | Metadata & technical data tags. |

**Hierarchy Note:** Use wide tracking (0.05rem) on `label-sm` for an "archival" feel in data tables. Headlines should use tight tracking (-0.02rem) to feel authoritative and dense.

---

## 4. Elevation & Depth
Depth is created through **Tonal Layering** rather than structural lines.

- **The Layering Principle:** A card using `surface-container-lowest` (#ffffff) sitting on a `surface-container-low` (#f3f4f5) background creates a natural lift. This is the preferred method of elevation.
- **Ambient Shadows:** For elements that truly float (e.g., Modals), use extra-diffused shadows.
    - *Shadow Token:* `0px 12px 32px rgba(25, 28, 29, 0.06)` (A tinted version of `on-surface`).
- **The "Ghost Border" Fallback:** If accessibility requires a border, use the `outline_variant` token at **20% opacity**. Never use 100% opaque borders.

---

## 5. Components

### Buttons
- **Primary:** `primary` background, `on-primary` text. Use a `xl` (0.75rem) roundedness. Apply a subtle 2px bottom inner-shadow to give a tactile, "pressed" feel.
- **Tertiary (Ghost):** No background or border. Use `primary` text with a subtle underline that appears on hover.

### Cards & Lists
- **Rule:** Forbid divider lines. 
- **Execution:** Use `6` (2rem) from the Spacing Scale to separate list items. Use background color shifts (`surface-container-high`) for hover states.
- **Data Cards:** Should use `surface-container-low` with a 24pt padding to emphasize the content as a "curated" piece of data.

### Input Fields
- **Style:** Underlined style with a 2px `primary` bottom border only on focus. The default state should rely on a subtle `surface-variant` background fill and `md` roundedness on top corners.

### Chips (Data Tags)
- Use `secondary_container` for categorization.
- **Emergency Tags:** Use `error` (#ba1a1a) text on an `error_container` (#ffdad6) background.

### Signature Component: The "Editorial Pull-Quote"
A custom component for health directives. A wide-margin, left-aligned container using `primary_fixed` background with a `tertiary` (#a63b00) left-accent bar (4px width).

---

## 6. Do's and Don'ts

### Do
- **Do** use `tertiary` (Orange tones) for data highlights within a Blue-dominant layout to create visual tension.
- **Do** use the `20` (7rem) spacing token for major section breaks to allow the "Editorial" feel to breathe.
- **Do** nest a `surface-container-highest` element inside a `surface-container-low` element to show "contained data."

### Don't
- **Don't** use standard 1px black or grey borders to separate sections.
- **Don't** use sharp corners (`none`). The `xl` (0.75rem) roundedness is the standard for cards to soften the authoritative tone.
- **Don't** use pure black (#000000) for text. Always use `on_surface` (#191c1d) to maintain a soft, premium contrast.
- **Don't** use `WHO Emergency Red` for anything other than critical health alerts or destructive actions.