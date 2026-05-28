# Design System Specification: Editorial Warmth & Collaborative Joy

## 1. Overview & Creative North Star
### The Creative North Star: "The Digital Keepsake"
This design system moves away from the sterile, modular grid of typical SaaS platforms and toward the tactile, intentional feel of a high-end stationery boutique. The goal is to make every digital interaction feel as significant as a physical card. 

We break the "template" look through **Intentional Asymmetry** and **Tonal Depth**. By layering soft, organic shapes over a sophisticated editorial layout, we create a space that feels curated rather than generated. We prioritize "breathing room" (generous whitespace) and "soft-touch" surfaces to evoke the premium feel of heavy-stock paper and vellum.

---

## 2. Colors & Surface Philosophy
The palette is rooted in warmth. We avoid "digital black" and "pure white" in favor of creamy, organic tones that feel easy on the eyes and emotionally resonant.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to define sections or containers. 
- Separation must be achieved through **Background Color Shifts**. For example, a `surface-container-low` section should sit directly against a `surface` background.
- This creates a seamless, modern "wash" of color rather than a boxed-in, rigid interface.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of fine papers. Use the surface tiers to define importance:
- **Base Layer:** `surface` (#fbf9f5) for the main canvas.
- **Secondary Sections:** `surface-container-low` (#f5f3ef) for sidebars or secondary content.
- **Interactive Elements:** `surface-container-highest` (#e4e2de) for active card zones or high-focus editors.

### The "Glass & Gradient" Rule
To add visual "soul," use **Glassmorphism** for floating toolbars and navigation:
- Apply `surface` at 80% opacity with a `backdrop-blur` of 12px.
- **Signature Gradients:** Use a subtle linear gradient (Top-Left to Bottom-Right) from `primary` (#71585b) to `primary_container` (#f8d7da) for Hero CTAs to give them a soft, glowing "lit from within" quality.

---

## 3. Typography: The Editorial Voice
Our typography pairing is a conversation between modern utility and timeless elegance.

*   **Display & Headlines (Noto Serif):** Used for emotional impact and brand storytelling. High-contrast and elegant, it mirrors the "Hallmark" serif tradition but with a modern, digital-first crispness.
*   **UI & Body (Plus Jakarta Sans):** A friendly, contemporary sans-serif that ensures high readability and a "trustworthy" tech feel.

**Typography Hierarchy:**
- **Display-LG (3.5rem):** Reserved for hero titles and celebratory milestones.
- **Headline-MD (1.75rem):** For page headers and section titles.
- **Body-MD (0.875rem):** The workhorse for all user-generated content and collaborative comments.
- **Label-SM (0.6875rem):** All-caps with 0.05rem letter-spacing for metadata and subtle UI hints.

---

## 4. Elevation & Depth
In this system, depth is felt, not seen. We replace traditional structural lines with **Tonal Layering**.

*   **Layering Principle:** Place a `surface_container_lowest` card on a `surface_container_low` background to create a "Natural Lift."
*   **Ambient Shadows:** For floating modals or "active" cards, use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(113, 88, 91, 0.06);`. Note the use of the `primary` color tint in the shadow rather than grey.
*   **The "Ghost Border" Fallback:** If a boundary is strictly required for accessibility, use `outline_variant` (#d2c3c4) at **15% opacity**. Never use a 100% opaque border.

---

## 5. Components
All components should utilize the **Roundedness Scale** (Default: `1rem`) to maintain the "Warm & Friendly" vibe.

### Buttons
- **Primary:** Gradient fill (`primary` to `primary_container`), `on_primary` text. Rounding: `full`.
- **Secondary:** `secondary_container` background with `on_secondary_container` text. No border.
- **Tertiary:** Text-only in `primary`, with a soft `surface_variant` hover state.

### Input Fields
- **Styling:** Use `surface_container_low` as the fill. 
- **Active State:** Transition to `surface_container_lowest` with a 1px "Ghost Border" in `primary` (20% opacity).
- **Forbid:** Hard black outlines or square corners.

### Cards & Collaborative Lists
- **Rule:** Forbid divider lines.
- **Separation:** Use `spacing.6` (2rem) of vertical whitespace to separate items.
- **Context:** Use `tertiary_container` (#cee0ff) for collaborative "User Presence" indicators (e.g., "Sarah is editing...") to keep the vibe joyful.

### The "Vellum" Tooltip
- Tooltips should use the Glassmorphism rule (Blur + 80% `surface_container_highest`) to feel like an overlay rather than a pop-up.

---

## 6. Do's and Don'ts

### Do:
- **Use Intentional Asymmetry:** In hero sections, offset images from text blocks to create a custom, high-end editorial feel.
- **Embrace Whitespace:** Use `spacing.16` (5.5rem) or `spacing.20` (7rem) between major sections to let the design breathe.
- **Soft Transitions:** Ensure all hover states use a minimum 300ms ease-in-out transition.

### Don't:
- **Don't use 1px Dividers:** They make the app look like a generic dashboard. Use color shifts.
- **Don't use Pure Grey:** Always use the tinted neutrals (`surface_variant`, `outline`) to keep the "Warm" brand promise.
- **Don't Over-shadow:** If more than three elements on a screen have shadows, the layout is too busy. Lean back on tonal layering.
- **Don't use default "Blue" for links:** Use `tertiary` (#476083) for a sophisticated, deep-navy authority.