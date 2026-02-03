

# Rebrand: xShot.ai Pets Logo Concepts

## Brand Context

**Main brand:** xShot.ai (product photography AI platform)
**Sub-brand:** pets.xshot.ai (pet product vertical)

The logo needs to:
1. Clearly show the xShot.ai parent brand
2. Indicate this is the "pets" vertical
3. Feel premium, modern, and aligned with the warm cream/sage green palette

---

## Logo Concept Options

### Option A: Badge Style
The main "xShot" wordmark with a small "pets" badge/flag attached.

```
┌─────────────────────────────┐
│  [X]  xShot   ┌─────┐       │
│               │pets │       │
│               └─────┘       │
└─────────────────────────────┘
```

- "xShot" in bold display font (Fraunces)
- Small rounded badge with "pets" in lowercase
- Badge uses the sage green accent color
- Optional paw print icon in the [X] mark

---

### Option B: Stacked with Icon
Logo icon (stylized X with paw print) + stacked text.

```
┌─────────────────────────────┐
│     🐾                      │
│    ╲ ╱                      │
│     X     xShot.ai          │
│           pets              │
└─────────────────────────────┘
```

- "X" mark incorporates a subtle paw print
- "xShot.ai" as main text
- "pets" in smaller, muted text below
- Works well as app icon too

---

### Option C: Inline with Divider
Single line with visual separator.

```
┌─────────────────────────────┐
│  xShot  │  🐾 pets          │
└─────────────────────────────┘
```

- "xShot" in display font
- Subtle vertical divider
- Paw emoji + "pets" in lighter weight
- Clean and compact

---

### Option D: Superscript Flag (Recommended)
Modern SaaS style with elevated sub-brand indicator.

```
┌─────────────────────────────┐
│                    ╭─────╮  │
│  xShot            │ pets │  │
│       .ai          ╰─────╯  │
└─────────────────────────────┘
```

- "xShot" as the hero wordmark
- ".ai" in monospace (JetBrains Mono) for tech feel
- Floating "pets" pill/flag in sage green (like a notification badge)
- Optional tiny paw icon inside the pill

---

## Technical Implementation

### Files to Update

| File | Changes |
|------|---------|
| `src/components/TopBar.tsx` | Replace logo component with new xShot branding |
| `index.html` | Update title, meta tags, and OG info |

### TopBar Logo Structure (Option D)

```tsx
<Link to="/" className="flex items-center gap-1.5 group">
  {/* Main wordmark */}
  <span className="font-display text-xl font-semibold tracking-tight text-foreground">
    xShot
  </span>
  <span className="font-mono text-sm text-muted-foreground">.ai</span>
  
  {/* Pets badge */}
  <span className="ml-1 px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
    🐾 pets
  </span>
</Link>
```

### Meta Updates

```html
<title>xShot.ai Pets — Transform Product Photos into Campaign-Ready Visuals</title>
<meta name="author" content="xShot.ai" />
<meta property="og:title" content="xShot.ai Pets — AI Photo Studio for Pet Brands" />
```

---

## Visual Preview

The logo would look like:

**xShot**.ai `🐾 pets`

Where:
- "xShot" is in Fraunces (bold, dark)
- ".ai" is in JetBrains Mono (muted)
- The "pets" badge floats to the right in a sage green pill with the paw icon

---

## Questions

Which logo concept appeals to you?

- **A**: Badge attached to wordmark
- **B**: Stacked with paw-X icon
- **C**: Inline with divider
- **D**: Superscript floating pill (recommended)

Or would you like a different direction entirely?

