

# Pricing Modal Implementation Plan

## Overview

Create a pricing popup modal accessible via the "Pricing" link in TopBar. The modal will display tiered access packs with a toggle to show discounted subscription pricing.

---

## Pricing Structure Design

### Rationale for Pricing

For AI image generation services, pricing typically ranges from $0.10-$0.50 per generation. With unlimited generations but time-limited access, the value proposition shifts to "how much can you use in X days."

**Target user**: Pet brands running product shoots, likely generating 20-100+ images per session.

### Tiers

| Tier | Duration | 4K Exports | Price (No Sub) | Price (With Sub) | Savings |
|------|----------|------------|----------------|------------------|---------|
| Free Trial | 3 days | 3 | $0 | $0 | - |
| Starter | 3 days | 25 | $29 | $9 | 69% |
| Pro | 7 days | 100 | $79 | $24 | 70% |
| Studio | 30 days | 500 | $199 | $59 | 70% |

**Subscription**: $19/month - unlocks 70% off all credit packs

This structure:
- Free trial lets users test with meaningful output (3 high-res exports)
- Starter is impulse-buy territory for one-off shoots
- Pro suits regular product launches
- Studio is for agencies/larger brands with ongoing needs

---

## UI/UX Design

### Modal Layout

```text
+--------------------------------------------------+
|  Pricing                                    [X]  |
+--------------------------------------------------+
|                                                  |
|  [ ] Subscribe & save 70% on all packs           |
|      $19/month · Cancel anytime                  |
|                                                  |
|  +----------+  +----------+  +----------+        |
|  |  FREE    |  | STARTER  |  |   PRO    |        |
|  |  3 days  |  |  3 days  |  |  7 days  |        |
|  |          |  |          |  |          |        |
|  | 3 exports|  | 25 export|  |100 export|        |
|  | Unlimited|  | Unlimited|  | Unlimited|        |
|  |   gens   |  |   gens   |  |   gens   |        |
|  |          |  |          |  |          |        |
|  |   $0     |  |   $29    |  |   $79    |        |
|  |          |  |  ($9)    |  |  ($24)   |        |
|  |          |  |          |  |          |        |
|  | [Start]  |  |  [Buy]   |  |  [Buy]   |        |
|  +----------+  +----------+  +----------+        |
|                                                  |
|  +------------------------------------------+    |
|  |              STUDIO PACK                 |    |
|  |  30 days · 500 exports · $199 ($59)      |    |
|  |                   [Buy]                  |    |
|  +------------------------------------------+    |
|                                                  |
+--------------------------------------------------+
```

### Toggle Behavior

When subscription toggle is OFF:
- Show full prices
- Subscription benefits greyed out

When subscription toggle is ON:
- Show discounted prices with strikethrough on original
- Highlight savings percentage
- Subscription line shows as "active"

---

## Technical Implementation

### Files to Create/Modify

| File | Action | Description |
|------|--------|-------------|
| `src/components/PricingModal.tsx` | Create | New pricing modal component |
| `src/pages/Index.tsx` | Modify | Add state and handler for pricing modal |
| `src/components/TopBar.tsx` | Modify | Wire up Pricing link to open modal |

### Component Structure

**PricingModal.tsx**
```tsx
interface PricingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Pricing data structure
const pricingTiers = [
  {
    id: "free",
    name: "Free Trial",
    duration: "3 days",
    exports: 3,
    price: 0,
    subscriberPrice: 0,
    popular: false,
    cta: "Start Free"
  },
  {
    id: "starter",
    name: "Starter",
    duration: "3 days",
    exports: 25,
    price: 29,
    subscriberPrice: 9,
    popular: false,
    cta: "Get Started"
  },
  // ... etc
];
```

### Key Features

1. **Subscription Toggle**
   - Uses Switch component from shadcn/ui
   - Animates price changes with framer-motion
   - Persists visual state during modal session

2. **Price Cards**
   - Surface card styling matching existing design
   - Animated number transitions when toggling subscription
   - "Popular" badge on Pro tier
   - Strikethrough original price when subscription active

3. **Feature List per Tier**
   - Checkmark icon for included features
   - Consistent iconography (lucide-react)

4. **Responsive Design**
   - 3-column grid on desktop
   - Stack vertically on mobile
   - Studio pack spans full width as featured option

### State Flow

```text
Index.tsx
  └── isPricingOpen: boolean
  └── handlePricingClick()
        └── Opens PricingModal
              └── hasSubscription: boolean (toggle state)
              └── Renders tiers with conditional pricing
```

### TopBar Integration

The existing `#pricing` anchor link will be converted to a button that triggers the modal:

```tsx
<button
  onClick={onPricingClick}
  className="hidden sm:block text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
>
  Pricing
</button>
```

---

## Visual Styling

### Design Tokens Used

- Primary (sage green): CTA buttons, toggle active state, popular badge
- Card background: White surface cards
- Border: Soft cream border
- Success: Checkmark icons for features
- Muted foreground: Secondary text, descriptions

### Animations

- Modal entrance: Scale + fade (matches ExamplesModal)
- Price toggle: Smooth number crossfade
- Card hover: Subtle shadow elevation

---

## Summary

This implementation adds a complete pricing modal with:
- Free trial + 3 paid tiers
- Subscription toggle for 70% savings
- Time-based access with 4K export limits
- Responsive layout matching existing design system
- Placeholder pricing ready for real payment integration

