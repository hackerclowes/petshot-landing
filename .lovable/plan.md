

# PetVision Rebrand: Soft, Pet-Friendly Design Refresh

## Overview

Transform the current dark/techy aesthetic into a warm, soft, pet-friendly design inspired by leading D2C pet brands like Wild One, Ollie, and Sundays for Dogs. This includes a new color palette, layout refinements for 3:4 aspect ratio images, and an Examples gallery modal.

---

## 1. Color Palette Refresh

Replace the current dark tech aesthetic with a warm, inviting palette that evokes healthy, happy pets.

**New Color System:**

| Role | Current | New | Description |
|------|---------|-----|-------------|
| Background | `#09090B` (near black) | `#FFFBF7` | Warm cream/off-white |
| Surface/Cards | `#161618` (dark grey) | `#FFFFFF` | Clean white with soft shadow |
| Border | `rgba(255,255,255,0.08)` | `#F0EBE3` | Warm sand/taupe |
| Primary | `#E86A33` (burnt orange) | `#5B8C6A` | Sage green (healthy, natural) |
| Secondary | `#F5A623` (amber) | `#E8A87C` | Warm terracotta/peach |
| Accent | Same as secondary | `#7EB8C9` | Soft sky blue |
| Text Primary | `#FAFAFA` | `#2D2926` | Warm charcoal |
| Text Secondary | `#A1A1AA` | `#6B6560` | Warm grey |
| Text Muted | `#52525B` | `#9C9590` | Light warm grey |
| Success | `#4ADE80` | `#6AAF8B` | Soft green |

**Visual Treatment Changes:**
- Remove grain texture overlay (too techy)
- Cards: White background with subtle warm shadow (`0 4px 20px rgba(45,41,38,0.06)`)
- Borders: Solid warm sand color instead of transparent white
- Primary button: Solid sage green with subtle hover darkening
- No glows - clean, editorial shadows only

---

## 2. Layout Refinements

### Aspect Ratio Change
- Change slider from `4:3` to `3:4` (portrait orientation matches your images)
- This naturally makes the right column narrower and more balanced

### Padding & Structure
- Add consistent container max-width (`max-w-7xl`)
- Equal horizontal padding (`px-8 lg:px-16`)
- Adjust column split to `50/50` or `48/52` for better balance
- Ensure right column doesn't feel cut off

### Component Spacing
- Reduce gap between category tabs and slider
- Tighten style selector to align with slider width
- Add more vertical breathing room in footer

---

## 3. Examples Gallery Modal

Create a new modal component that opens when clicking "Examples" in the nav or "See it in action" button.

**Modal Structure:**
```text
+--------------------------------------------------+
|  Examples                               [X Close] |
+--------------------------------------------------+
|  [Filter pills: All | Dog | Cat | Food | ...]    |
+--------------------------------------------------+
|  +----------+  +----------+  +----------+        |
|  | Before   |  | Before   |  | Before   |        |
|  | After    |  | After    |  | After    |        |
|  | Caption  |  | Caption  |  | Caption  |        |
|  +----------+  +----------+  +----------+        |
|                                                  |
|  +----------+  +----------+  +----------+        |
|  | ...      |  | ...      |  | ...      |        |
|  +----------+  +----------+  +----------+        |
+--------------------------------------------------+
```

**Features:**
- Full-screen overlay with scrollable grid
- Each card shows stacked before/after (not slider) for quick scanning
- Category filter pills at top
- Click any card to see full before/after slider in expanded view
- Uses existing Dialog component from shadcn/ui
- Placeholder structure ready for real image uploads

---

## Technical Changes

### File: `src/index.css`

Update CSS variables in `:root`:
```css
:root {
  --background: 30 33% 99%;        /* #FFFBF7 warm cream */
  --foreground: 20 10% 16%;        /* #2D2926 warm charcoal */
  --card: 0 0% 100%;               /* white */
  --card-foreground: 20 10% 16%;
  --primary: 145 22% 46%;          /* #5B8C6A sage green */
  --primary-foreground: 0 0% 100%;
  --secondary: 24 63% 69%;         /* #E8A87C terracotta */
  --secondary-foreground: 20 10% 16%;
  --muted: 30 10% 85%;
  --muted-foreground: 20 6% 45%;
  --border: 30 20% 92%;            /* #F0EBE3 warm sand */
  --ring: 145 22% 46%;
}
```

Update utility classes:
- `.surface-card`: White background, warm shadow
- `.btn-primary-gradient`: Replace with solid sage green
- Remove grain overlay or make it invisible

### File: `tailwind.config.ts`

No structural changes needed - colors flow through CSS variables.

### File: `src/components/BeforeAfterSlider.tsx`

1. Change aspect ratio from `aspect-[4/3]` to `aspect-[3/4]`
2. Update placeholder backgrounds to use new warm colors
3. Adjust internal layout for portrait orientation

### File: `src/pages/Index.tsx`

1. Add container max-width and centered layout
2. Adjust column proportions for 3:4 slider
3. Add state for examples modal (`isExamplesOpen`)
4. Wire "Examples" nav link and "See it in action" button to open modal
5. Add `<ExamplesModal>` component

### New File: `src/components/ExamplesModal.tsx`

Create gallery modal with:
- Filter tabs (All, Dog Products, Cat Products, etc.)
- Grid of example cards (3-column on desktop, 2 on tablet, 1 on mobile)
- Each card shows before/after stacked with caption
- Click to expand into full slider view
- Placeholder structure for uploading real images later

### File: `src/components/TopBar.tsx`

1. Update logo container styling for light theme
2. Wire "Examples" link to open modal (pass callback prop)
3. Adjust button styling for sage green primary

### File: `src/components/CategoryTabs.tsx`

Update active state styling from orange to sage green.

### File: `src/components/StyleSelector.tsx`

Update border colors and active state for new palette.

### File: `src/components/SocialProof.tsx`

Update card backgrounds and text colors for light theme.

### File: `src/components/ObjectionBusters.tsx`

Update checkmark color to new success green.

---

## Summary of Changes

| File | Action |
|------|--------|
| `src/index.css` | Update all color variables, utility classes |
| `src/pages/Index.tsx` | Layout refinements, modal state, wire CTA |
| `src/components/ExamplesModal.tsx` | Create new gallery modal component |
| `src/components/BeforeAfterSlider.tsx` | Change to 3:4 aspect, update colors |
| `src/components/TopBar.tsx` | Light theme styling, Examples callback |
| `src/components/CategoryTabs.tsx` | Update active state colors |
| `src/components/StyleSelector.tsx` | Update border/active colors |
| `src/components/SocialProof.tsx` | Light theme styling |
| `src/components/ObjectionBusters.tsx` | Update checkmark color |

---

## Visual Result

The page will feel like a premium D2C pet brand website:
- Light, airy cream background
- Sage green as the confident primary color
- Warm terracotta accents
- Clean white cards with soft shadows
- Portrait-oriented before/after slider
- Balanced, structured layout with equal margins
- Professional but approachable - like the brands pet owners trust

