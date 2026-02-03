

# Pricing Model Simplification - Critical Evaluation

## Problems with Current Model

### 1. Time-Based Access Creates Anxiety
- "3 days access" makes users think: "What if I don't finish in time?"
- Creates pressure that can prevent purchase (especially for busy business owners)
- Feels punitive rather than generous

### 2. Too Many Variables
Current model has 4 variables per tier:
- Duration
- Exports
- Price
- Subscriber price

This is cognitive overload for impulse buyers from Meta ads.

### 3. Subscription Value is Unclear
"50% off packs" requires mental math. Users have to:
1. See the pack price
2. Toggle subscription
3. Calculate if monthly fee is worth it
4. Decide

Too many steps for an impulse decision.

---

## Proposed Simplified Model

### Core Philosophy
**Subscription = Unlimited Access + Monthly Exports**
**Packs = Extra Exports (Never Expire)**

### New Structure

| Option | What You Get | Price |
|--------|--------------|-------|
| **Free Trial** | 10 generations, 2 exports | $0 (card required) |
| **Subscription** | Unlimited generations + 100 exports/month | $99/month |
| **Export Packs** (never expire) | | |
| - Starter | 25 exports | $49 |
| - Pro | 75 exports | $99 |
| - Studio | 200 exports | $199 |

### Why This Works Better

1. **One subscription tier** - No complexity
2. **Exports never expire** - No time pressure, easy to understand
3. **Clear value prop**: Subscribe = unlimited access with generous monthly allowance
4. **Packs for flexibility**: Non-subscribers or subscribers who need extra

---

## Revised Visual Hierarchy

```text
+----------------------------------------------------------+
|  Get Started                                        [X]  |
+----------------------------------------------------------+
|                                                          |
|  TRY FREE                                                |
|  +----------------------------------------------------+  |
|  |  [Sparkle] Test the Magic                          |  |
|  |  10 generations · 2 exports · Card required        |  |
|  |                               [Start Free Trial →] |  |
|  +----------------------------------------------------+  |
|                                                          |
|  SUBSCRIBE FOR UNLIMITED ACCESS                          |
|  +----------------------------------------------------+  |
|  |  $99/month              [Subscribe Now →]          |  |
|  |                                                    |  |
|  |  ✓ Unlimited generations                           |  |
|  |  ✓ 100 exports per month                           |  |
|  |  ✓ Priority support                                |  |
|  |  ✓ Cancel anytime                                  |  |
|  +----------------------------------------------------+  |
|                                                          |
|  OR BUY EXPORT PACKS (never expire)                      |
|                                                          |
|  +---------------+ +---------------+ +---------------+   |
|  | STARTER       | | PRO           | | STUDIO        |   |
|  | 25 exports    | | 75 exports    | | 200 exports   |   |
|  |               | | ★ Best value  | |               |   |
|  |    $49        | |     $99       | |    $199       |   |
|  |               | |               | |               |   |
|  | [Start Free]  | | [Start Free]  | | [Start Free]  |   |
|  +---------------+ +---------------+ +---------------+   |
|                                                          |
+----------------------------------------------------------+
```

---

## Key Changes

### 1. Subscription is Primary
- Moved UP in visual hierarchy (not a toggle at bottom)
- Clear, prominent section with benefits listed
- $99/month with 100 exports is excellent value (vs $99 for 75 one-time)

### 2. Export Packs are Secondary
- Positioned as "OR" alternative for those who don't want monthly
- Simplified to just export counts - no duration
- "Never expire" is the key selling point

### 3. Removed Time Limits
- No more "3 days", "7 days", "30 days"
- Exports are yours forever once purchased
- Reduces anxiety, increases perceived value

### 4. Removed Toggle Complexity
- No more switching between subscriber/non-subscriber views
- Both options visible at once
- User self-selects based on their needs

---

## Technical Changes

### File: `src/components/PricingModal.tsx`

**Data Structure Updates:**
```tsx
const subscription = {
  price: 99,
  exportsPerMonth: 100,
  features: [
    "Unlimited generations",
    "100 exports per month",
    "Priority support",
    "Cancel anytime"
  ]
};

const exportPacks = [
  { id: "starter", name: "Starter", exports: 25, price: 49 },
  { id: "pro", name: "Pro", exports: 75, price: 99, bestValue: true },
  { id: "studio", name: "Studio", exports: 200, price: 199 },
];
```

**Layout Changes:**
1. Remove the toggle/switch entirely
2. Add subscription section between trial and packs
3. Change "Step 2" header to "Subscribe for Unlimited Access"
4. Add "Or Buy Export Packs" section below
5. Add "Never expire" badge to pack cards

**Visual Updates:**
- Subscription card: Primary border, gradient background, prominent CTA
- Export packs: Secondary styling, smaller cards
- Remove duration/clock icons, simplify to just export count

---

## Pricing Psychology

### Why $99/month works:
- **100 exports/month** at $99 = $0.99/export
- **75 one-time exports** at $99 = $1.32/export
- Subscription is clearly better value for regular users
- Round number, professional price point

### Why packs still matter:
- One-off users don't want commitment
- Agencies may need burst capacity beyond 100/month
- "Never expire" removes purchase anxiety

---

## Summary

This redesign:
1. **Simplifies decision** - Subscribe OR buy packs (not both)
2. **Removes time pressure** - Exports never expire
3. **Elevates subscription** - Clear best value for regular users
4. **Reduces cognitive load** - Fewer numbers, clearer hierarchy
5. **Matches impulse behavior** - Quick scan, obvious choice

