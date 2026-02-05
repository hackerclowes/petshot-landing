
# Update Legal Pages Logo for Consistency

## Current Issue
The logo is inconsistent between pages:
- **Homepage (TopBar)**: `xShot.ai 🐾 pets` - text-based with a pill badge
- **Privacy & Terms (LegalPageLayout)**: `PetVision` - with a colored box icon

## Solution
Update the `LegalPageLayout.tsx` header to match the `TopBar.tsx` logo style exactly.

## Changes Required

### File: `src/components/LegalPageLayout.tsx`

**Current logo code (lines 15-22):**
```tsx
<Link to="/" className="flex items-center gap-2 w-fit">
  <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
    <div className="w-4 h-4 rounded bg-primary" />
  </div>
  <span className="font-display text-lg font-medium tracking-tight">
    PetVision
  </span>
</Link>
```

**Updated logo code:**
```tsx
<Link to="/" className="flex items-center gap-1.5 w-fit">
  <span className="text-base font-medium tracking-tight text-muted-foreground">
    xShot<span className="text-muted-foreground/60">.ai</span>
  </span>
  <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
    🐾 pets
  </span>
</Link>
```

## Result
Both the homepage and legal pages will display the same "xShot.ai 🐾 pets" logo, ensuring brand consistency across the entire site.
