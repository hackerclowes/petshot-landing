

# Pricing Modal Redesign - Critical Evaluation & Improvements

## Strategic Analysis

### Current Problems

1. **Generic tier names** - "Starter" and "Pro" don't communicate use case or value
2. **Subscription feels like an afterthought** - buried toggle doesn't convey the massive value proposition
3. **$19/month subscription is too cheap** - doesn't feel "premium" and the 70% discount math seems too good to be true
4. **Visual hierarchy is flat** - all tiers look equally important
5. **Trial is too generous** - 3 exports + unlimited generations = no urgency to convert

### Target User Psychology (Meta Ad Clicker)

- Impulse-driven, short attention span
- Wants to see if this works for THEIR product
- Skeptical but curious
- Will leave if confused by pricing
- Responds to clear value framing ("this is for someone like me")

---

## Revised Pricing Strategy

### New Tier Structure with Use-Case Naming

| Tier | New Name | Use Case | Duration | Generations | 4K Exports | Base Price | Subscriber Price |
|------|----------|----------|----------|-------------|------------|------------|------------------|
| Trial | Free Trial | Test the magic | - | 10 | 2 | $0 | $0 |
| Single | Single Product | One product shoot | 3 days | Unlimited | 15 | $39 | $19 |
| Portfolio | Product Line | Multiple products | 7 days | Unlimited | 50 | $99 | $49 |
| Brand | Full Brand | Complete rebrand | 30 days | Unlimited | 200 | $249 | $99 |

### Subscription: $99/month

**Why $99 instead of $19:**
- Feels like a "real" commitment (psychological value anchor)
- 50% discount is believable and still compelling
- Attracts serious users, not tire-kickers
- Better unit economics for recurring revenue
- Positions as "professional tool" not "cheap hack"

**Value proposition**: "Brands doing regular shoots save 50%+ on every pack"

---

## Revised Visual Hierarchy

### Layout Flow (Top to Bottom)

```text
+----------------------------------------------------------+
|  Choose Your Pack                                   [X]  |
+----------------------------------------------------------+
|                                                          |
|  STEP 1: Start with a free trial                         |
|  +----------------------------------------------------+  |
|  |  [Sparkle] Test the Magic                          |  |
|  |  10 generations · 2 high-res exports · No card     |  |
|  |                               [Start Free Trial →] |  |
|  +----------------------------------------------------+  |
|                                                          |
|  STEP 2: Choose a pack for your project                  |
|                                                          |
|  +---------------+ +---------------+ +---------------+   |
|  | SINGLE        | | PRODUCT LINE  | | FULL BRAND    |   |
|  | PRODUCT       | | ★ Popular     | |               |   |
|  |               | |               | |               |   |
|  | "One hero     | | "Refresh your | | "Complete     |   |
|  |  product"     | |  catalog"     | |  rebrand"     |   |
|  |               | |               | |               |   |
|  | 3 days        | | 7 days        | | 30 days       |   |
|  | 15 exports    | | 50 exports    | | 200 exports   |   |
|  |               | |               | |               |   |
|  |    $39        | |     $99       | |    $249       |   |
|  |  [$19 sub]    | |   [$49 sub]   | |   [$99 sub]   |   |
|  |               | |               | |               |   |
|  | [Get Started] | | [Get Started] | | [Get Started] |   |
|  +---------------+ +---------------+ +---------------+   |
|                                                          |
|  +----------------------------------------------------+  |
|  |  [ ] MEMBER PRICING - Save 50%+ on all packs       |  |
|  |      $99/month · Cancel anytime · Instant savings  |  |
|  |                                                    |  |
|  |  "Perfect for agencies and brands with ongoing     |  |
|  |   product photography needs"                       |  |
|  +----------------------------------------------------+  |
|                                                          |
+----------------------------------------------------------+
```

### Key Visual Changes

1. **Trial is separated and prominent** - Clear first step, no confusion
2. **Use-case subtitles** - Immediately communicates "who is this for"
3. **Subscription toggle moved to bottom** - Feels like "unlocking a secret deal" after you see full prices
4. **Simpler feature comparison** - Just duration + exports (the differentiators)
5. **Consistent CTA** - All buttons say "Get Started" (reduces decision friction)

---

## Technical Implementation

### Files to Modify

| File | Changes |
|------|---------|
| `src/components/PricingModal.tsx` | Complete restructure of layout and data |

### Updated Data Structure

```tsx
const trialTier = {
  id: "trial",
  name: "Test the Magic",
  tagline: "See what AI can do for your products",
  generations: 10,
  exports: 2,
  cta: "Start Free Trial",
};

const paidTiers = [
  {
    id: "single",
    name: "Single Product",
    tagline: "One hero product shoot",
    duration: "3 days",
    exports: 15,
    price: 39,
    subscriberPrice: 19,
    popular: false,
  },
  {
    id: "portfolio",
    name: "Product Line",
    tagline: "Refresh your catalog",
    duration: "7 days",
    exports: 50,
    price: 99,
    subscriberPrice: 49,
    popular: true,
  },
  {
    id: "brand",
    name: "Full Brand",
    tagline: "Complete visual rebrand",
    duration: "30 days",
    exports: 200,
    price: 249,
    subscriberPrice: 99,
    popular: false,
  },
];

const subscription = {
  price: 99,
  savings: "50%+",
  tagline: "Perfect for agencies and brands with ongoing needs",
};
```

### Component Structure

```tsx
<Dialog>
  {/* Header */}
  <DialogTitle>Choose Your Pack</DialogTitle>
  
  {/* Step 1: Trial - Always visible, prominent */}
  <TrialCard />
  
  {/* Step 2: Paid tiers */}
  <SectionLabel>Choose a pack for your project</SectionLabel>
  <PaidTiersGrid tiers={paidTiers} hasSubscription={hasSubscription} />
  
  {/* Subscription toggle - Bottom position */}
  <SubscriptionToggle 
    checked={hasSubscription}
    onChange={setHasSubscription}
    price={99}
  />
</Dialog>
```

### Visual Styling Updates

- Trial card: Subtle gradient border, sparkle icon, warm background
- Paid tiers: Clean white cards, clear hierarchy with use-case taglines
- Popular tier: Ring highlight + badge
- Subscription toggle: Bottom position, expands with benefits when toggled on
- Price animation: Smooth crossfade when toggling subscription

---

## Summary

This redesign addresses:
1. **Clarity** - Use-case naming tells users exactly which tier fits them
2. **Conversion path** - Trial prominently separated as the obvious first step
3. **Subscription value** - $99/month feels premium and the 50% discount is believable
4. **Visual hierarchy** - Clear flow from trial → pack selection → subscription unlock
5. **Impulse-friendly** - Reduced cognitive load, obvious CTAs, no analysis paralysis

