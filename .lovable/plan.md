
# Image Optimization: Convert to WebP

## Overview
Convert all 10 example images from JPEG/PNG to WebP format for faster loading times. WebP typically provides 25-35% smaller file sizes compared to JPEG while maintaining the same visual quality.

## Current Images (10 total)
| File | Current Format |
|------|---------------|
| dog-toy-squirrel-before | .jpeg |
| dog-toy-squirrel-after | .jpeg |
| cat-scratcher-before | .jpeg |
| cat-scratcher-after | .jpeg |
| pet-food-before | .jpeg |
| pet-food-after | .jpeg |
| accessories-before | .jpeg |
| accessories-after | .jpeg |
| furniture-before | .jpeg |
| furniture-after | .png |

## Implementation Steps

### 1. Convert Images to WebP
Create optimized WebP versions of all images:
- `dog-toy-squirrel-before.webp`
- `dog-toy-squirrel-after.webp`
- `cat-scratcher-before.webp`
- `cat-scratcher-after.webp`
- `pet-food-before.webp`
- `pet-food-after.webp`
- `accessories-before.webp`
- `accessories-after.webp`
- `furniture-before.webp`
- `furniture-after.webp`

### 2. Update Import Statements
**`src/pages/Index.tsx`** - Update all image imports:
```tsx
import dogToySquirrelBefore from "@/assets/examples/dog-toy-squirrel-before.webp";
import dogToySquirrelAfter from "@/assets/examples/dog-toy-squirrel-after.webp";
// ... and so on for all 10 images
```

**`src/components/ExamplesModal.tsx`** - Same updates:
```tsx
import dogToySquirrelBefore from "@/assets/examples/dog-toy-squirrel-before.webp";
import dogToySquirrelAfter from "@/assets/examples/dog-toy-squirrel-after.webp";
// ... and so on for all 10 images
```

### 3. Clean Up Old Files
Remove the original JPEG/PNG files to keep the repo clean:
- Delete all `.jpeg` files from `src/assets/examples/`
- Delete the `.png` file from `src/assets/examples/`

## Expected Benefits
- **Smaller file sizes**: WebP is typically 25-35% smaller than JPEG
- **Faster page loads**: Less data to transfer = quicker rendering
- **Same quality**: Visually lossless conversion
- **Wide browser support**: WebP is supported in all modern browsers

## Technical Notes
- Vite handles WebP imports the same way as JPEG/PNG - no config changes needed
- The `<img>` tags in the components don't need any changes since they use the imported asset paths
