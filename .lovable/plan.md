
# Plan: Compress Images & Fix Logo Consistency

## Overview
This plan addresses two issues:
1. Optimize the 10 example images for faster loading using lossless compression
2. Update the Terms and Privacy pages to use the consistent xShot.ai pets logo

---

## Task 1: Lossless Image Compression

### Current State
10 images in `src/assets/examples/`:
- accessories-after.jpeg
- accessories-before.jpeg
- cat-scratcher-after.jpeg
- cat-scratcher-before.jpeg
- dog-toy-squirrel-after.jpeg
- dog-toy-squirrel-before.jpeg
- furniture-after.png
- furniture-before.jpeg
- pet-food-after.jpeg
- pet-food-before.jpeg

### Approach
Apply lossless compression to each image file. This will reduce file sizes without any visible quality loss by:
- Removing unnecessary metadata (EXIF data, color profiles)
- Optimizing encoding efficiency
- For JPEG: Using optimal Huffman tables
- For PNG: Using better compression algorithms

---

## Task 2: Fix Logo on Legal Pages

### Current State (LegalPageLayout.tsx)
The Terms and Privacy pages display an outdated logo:
- Square icon with a colored box
- Text says "PetVision"

### Target State (matching TopBar.tsx)
The xShot.ai pets branding:
- Text: "xShot" in muted foreground
- Text: ".ai" in lighter opacity (60%)
- Pill badge: "pets" with paw emoji in sage green

### Changes
Update `src/components/LegalPageLayout.tsx`:
- Replace the current logo markup in the header with the xShot.ai pets branding
- Match the exact styling from TopBar.tsx for consistency

---

## Technical Details

### LegalPageLayout.tsx Header Update

**Before:**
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

**After:**
```tsx
<Link to="/" className="flex items-center gap-1.5 w-fit group">
  <span className="text-base font-medium tracking-tight text-muted-foreground">
    xShot<span className="text-muted-foreground/60">.ai</span>
  </span>
  <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
    🐾 pets
  </span>
</Link>
```

---

## Summary of Changes

| File | Change |
|------|--------|
| `src/assets/examples/*.jpeg` (9 files) | Lossless compression |
| `src/assets/examples/*.png` (1 file) | Lossless compression |
| `src/components/LegalPageLayout.tsx` | Update logo to xShot.ai pets branding |
