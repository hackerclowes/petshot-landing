

# Add Privacy Policy and Terms Pages

## Overview
Add two legal pages (Privacy Policy and Terms of Service) with placeholder content, and link them from the footer of the landing page.

---

## New Pages

### Privacy Policy (`src/pages/Privacy.tsx`)
A clean text page with:
- Consistent header with logo (links back to home)
- Placeholder privacy policy content covering standard sections:
  - Information We Collect
  - How We Use Your Information
  - Data Sharing
  - Cookies
  - Your Rights
  - Contact Information
- Footer matching the landing page style

### Terms of Service (`src/pages/Terms.tsx`)
A clean text page with:
- Same header/footer structure as Privacy
- Placeholder terms content covering:
  - Acceptance of Terms
  - Use of Service
  - User Content
  - Intellectual Property
  - Limitation of Liability
  - Changes to Terms
  - Contact Information

---

## Shared Component

### Legal Page Layout (`src/components/LegalPageLayout.tsx`)
A reusable wrapper component for both pages:
- Simple header with logo linking to home
- Centered content area with max-width for readability
- Consistent typography using the existing design system
- Subtle footer with navigation back to home

---

## Footer Update

### Update `src/pages/Index.tsx`
Modify the footer section (lines 170-181) to include legal links on the right side:
- Keep existing text on the left
- Add "Privacy" and "Terms" links on the right
- Use `Link` from react-router-dom for navigation
- Style links with muted text color, hover to foreground

---

## Routing Update

### Update `src/App.tsx`
Add two new routes:
- `/privacy` → Privacy page
- `/terms` → Terms page

---

## Technical Details

**Files to create:**
- `src/pages/Privacy.tsx`
- `src/pages/Terms.tsx`
- `src/components/LegalPageLayout.tsx`

**Files to modify:**
- `src/App.tsx` - Add new routes
- `src/pages/Index.tsx` - Add footer links

**Design consistency:**
- Use existing color scheme (background, foreground, muted-foreground)
- Match typography (font-display for headings, Inter for body)
- Include grain overlay for visual consistency
- Scrollable pages (unlike the landing page) since legal content is long

