# FURNISHARE --- Design Guidelines

## 1. Design objective

Create a premium, modern, trustworthy marketplace for F&B furniture and
commercial equipment rental. Communicate operational reliability and
product quality while remaining approachable for small and medium F&B
businesses.

## 2. Brand identity

**Brand:** FURNISHARE\
**Concept:** integrated rental and productive reuse of furniture and
equipment for F&B spaces.

### Locked palette

  -----------------------------------------------------------------------
  Token                   HEX                     Usage
  ----------------------- ----------------------- -----------------------
  Electric Orange         `#FF7900`               Primary CTA, active
                                                  states, key highlights

  Obsidian Black          `#17191B`               Primary text,
                                                  navigation, dark
                                                  sections

  Soft White              `#F1EEE7`               Main background and
                                                  soft surfaces
  -----------------------------------------------------------------------

Supporting neutrals may be introduced for borders, muted text, and
surface contrast, but must not replace the locked brand colors. Document
additions in design tokens.

### Color rules

-   Soft White is the primary canvas.
-   Obsidian Black provides strong typography and selected dark
    sections.
-   Electric Orange is used strategically, not as a universal
    background.
-   Maintain accessible contrast.

## 3. Visual language

Premium, contemporary, minimalist, functional. Use editorial hierarchy,
generous but purposeful whitespace, clean alignment, consistent grids,
high-quality product photography, and restrained motion. Avoid excessive
gradients, glassmorphism, noisy textures, and generic AI landing-page
patterns.

## 4. Typography

Use Inter or a comparable modern sans-serif with reliable web support.

  Style              Desktop guidance     Weight
  ---------------- ------------------ ----------
  Display / Hero            48--64 px   600--700
  H1                        40--48 px   600--700
  H2                        30--36 px   600--700
  H3                        22--26 px        600
  Body large                    18 px   400--500
  Body                          16 px        400
  Caption                   12--14 px   400--500
  Button                    14--16 px        600

Use consistent line-height and scale headings responsively.

## 5. Layout and spacing

-   Centered responsive container; suggested max width 1200--1280 px.
-   Use a 12-column desktop grid where appropriate.
-   4 px spacing base: `4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px`.
-   Maintain consistent section spacing and horizontal gutters.
-   Product grids use consistent image ratios and card heights.

## 6. Responsive breakpoints

Suggested: mobile below 640 px; tablet 640--1023 px; desktop 1024 px and
above; wide desktop 1280 px and above. - Compact accessible mobile
navigation. - Responsive product grid. - Filters become
drawer/collapsible on mobile. - Forms become single-column on narrow
screens. - Prevent horizontal overflow.

## 7. Component guidelines

### Buttons

Create primary, secondary, tertiary, and destructive variants. Primary
uses Electric Orange with accessible contrasting text. Include hover,
focus-visible, active, disabled, and loading states. Use semantic links
for navigation.

### Forms

Use persistent labels, required/optional indicators, inline validation,
keyboard focus, and clear loading/success/error feedback. Explain what
happens after submission.

### Product cards

Show image, name, category, rental price and billing period (only if
confirmed), condition and availability (only if verified), and a clear
detail action.

### Navigation

Primary navigation: Beranda, Sewa, Titip Barang, Cara Kerja. Sewa opens
the full catalog. Business Needs Selection on the homepage opens a
recommended/filtered catalog.

### Product imagery

Use consistent aspect ratios, neutral backgrounds, clear product
framing, and relevant product images. Do not substitute unrelated
lifestyle photos for product imagery. Mark placeholders/demo images.

### Icons and motion

Use one consistent icon family and stroke weight. Use short, subtle
transitions; respect reduced-motion preferences. Avoid distracting
parallax or scroll hijacking.

## 8. Accessibility

Use semantic HTML, keyboard operability, accessible labels, meaningful
alt text, visible focus indicators, adequate contrast, scalable text,
and status messaging that does not rely on color alone.

## 9. Page-specific direction

-   **Homepage:** value proposition, Explore Products and List Your
    Assets CTAs, Business Needs Selection, categories, selected
    products, process, trust information.
-   **Catalog:** search, filters, sorting, clear cards and pricing.
-   **Product detail:** specifications, dimensions, condition,
    availability, and rental action.
-   **Titip Barang:** explain Titip Sewa and Titip Jual; clarify that
    submission is not acceptance and inspection/agreement are required.
-   **Rental request:** clarify submission is a request, not paid
    checkout; payment follows delivery inspection and approval.
-   **Admin:** show status, next action, owner/renter details,
    inspection, confirmation, and transaction history.

## 10. Design QA checklist

-   [ ] Locked colors consistently applied.
-   [ ] Typography and spacing consistent.
-   [ ] Product image ratios consistent.
-   [ ] Interactive states designed.
-   [ ] Mobile navigation and forms usable.
-   [ ] Contrast and keyboard focus adequate.
-   [ ] No fabricated testimonials, ratings, inventory, or claims.
-   [ ] No dead buttons or placeholder links.
-   [ ] Demo content clearly marked.

## 11. Implemented design tokens (authoritative: `src/app/globals.css`)

| Token | Value | Use |
|---|---|---|
| `orange` | `#FF7900` | CTA fill (with **obsidian** text; white on orange fails contrast), active underline |
| `orange-ink` | `#A64800` | Orange used as TEXT on light surfaces (>=5:1) |
| `orange-tint` | `#FFE6D1` | Notices, icon wells |
| `obsidian` / `obsidian-2` | `#17191B` / `#24272A` | Text, dark sections |
| `soft` / `paper` / `sand` | `#F1EEE7` / `#FAF8F3` / `#E6E1D4` | Canvas, raised surface, image wells |
| `line` / `muted` | `#D6D0C1` / `#5B5F62` | Borders, secondary text (>=5.5:1) |
| `ok` `warn` `danger` (+ `-tint`) | see CSS | Status; always paired with text/icon |

- **Font:** Inter (via `next/font`), headings 650 weight, tight tracking. Scale: hero 40/52/60, H2 30/36, H3 19–22, body 16, caption 12–14.
- **Spacing:** 4px base; sections 64px mobile / 96px desktop; container 1240px, gutters 20/32px.
- **Radius:** 6 / 10 (controls) / 16 (cards) / 24. **Shadows:** `card` (resting), `lift` (hover/sticky).
- **Breakpoints:** Tailwind defaults (640 / 768 / 1024 / 1280). Catalog filters become a bottom-sheet drawer below 1024px.
- **Buttons:** `.btn-primary|secondary|outline|ghost|danger`, min height 48px (40px small), states: hover, `:focus-visible` (3px obsidian outline; orange on dark), active, disabled, loading (spinner).
- **Forms:** persistent labels, required/optional markers, inline `role="alert"` errors, focus moves to the first invalid field.
- **Imagery:** consistent 4:3 wells; current visuals are line-art illustrations with a "Demo · ilustrasi" badge. Replace with verified product photos only.
- **Motion:** 160–420ms transitions; `prefers-reduced-motion` disables them.
- **Accessibility:** skip link, landmarks, `aria-current`, `aria-live` for results/status, keyboard-operable menu and drawer (Esc closes menu), status never colour-only.

## 12. Dark theme (current default)

**Premium style update:** pill buttons with circular arrow, floating pill header, large rounded hero surface (`.hero-surface`) with a soft orange glow, 24px cards with inner highlight and soft shadow, ambient section glows (`.glow-section`), oversized headlines. Glow focus moves to bottom-right on mobile to keep text readable.

Requested by the project owner: the site uses a dark ambience. Brand colours are unchanged; Obsidian `#17191B` family is the canvas, Soft White `#F1EEE7` is the text colour, Electric Orange remains the CTA.
For continuity the token names were kept, so in `globals.css`: `obsidian` = foreground ink (`#F1EEE7`), `soft` = canvas (`#131517`), `deep` = deepest sections (`#0B0C0D`), `paper`/`sand`/`line` = raised surfaces and borders. Orange text uses `orange-ink` (`#FF9A45`). Buttons on orange use fixed `#17191B` text. Product illustrations stay on light wells so they read like studio shots. The light theme is the earlier palette in §11 and can be restored by reverting the token block.
