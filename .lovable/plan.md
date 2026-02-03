

# AI Pet Photo Transformation Landing Page

A premium, single-screen landing page with a tech-forward aesthetic inspired by Linear and Vercel, but with warm, playful touches for the pet industry.

---

## Core Layout

**Full Viewport Experience**
- 100vh height with no scrolling
- Two-panel split: 40% left (content) / 60% right (showcase)
- Stacks vertically on tablet/mobile with adjusted sizing

---

## Left Panel Features

**Header & Messaging**
- Logo placeholder in top-left corner
- Large headline: "Transform pet product photos with AI"
- Subline describing the value proposition
- Trust line below CTA: "No signup required • 3 transformations free"

**Example Selector**
- 5 clickable dots in a horizontal row
- Active dot scales up with accent color
- Clicking changes the right panel's before/after example

**Primary CTA**
- "Upload Your Image" button with cyan glow effect
- Links to signup URL (configurable placeholder for now)
- Subtle pulse animation on idle, stronger glow on hover

---

## Right Panel Features

**Before/After Comparison Slider**
- Vertical divider with draggable circular handle
- Smooth drag interaction to reveal before vs after
- Handle has accent color glow with gentle pulse animation
- 5 different placeholder examples (colored blocks with labels)

**Auto-Cycling Showcase**
- Automatically cycles through examples every 4 seconds
- Pauses on hover
- Smooth crossfade transitions between examples
- Syncs with dot navigation on left panel

**Upload Drop Zone**
- Entire right panel acts as drag-and-drop zone visually
- On hover, overlay appears: "Or drop your image here to try"
- Links to same signup URL as the CTA button

---

## Visual Design System

**Dark Theme**
- Near-black background (#0A0A0F) with blue undertone
- Surface panels: #12121A with glassmorphism effect
- Subtle borders at 8% white opacity

**Accent Colors**
- Primary: Electric cyan (#00F0FF) for CTAs and active states
- Secondary: Violet (#8B5CF6) for supporting elements

**Typography**
- Geist/Inter for headlines at 48px (32px on mobile)
- Inter for body text at 18px
- Consistent hierarchy with proper contrast

**Ambient Effects**
- Animated dot grid in background at very low opacity
- Glassmorphism on panels with background blur
- Generous border radius: 16px panels, 12px buttons, 8px small elements

---

## Animations (Framer Motion)

**Page Load Sequence**
- Staggered fade-in from left to right
- Headline → Subline → Dots → Button → Right panel

**Interactive States**
- 150ms transitions on all hover states
- Dot selector: scale animation with opacity changes
- CTA button: ambient pulse glow, intensifies on hover
- Slider handle: gentle pulse inviting interaction

**Slider Transitions**
- 500ms ease-out crossfade between examples
- Smooth drag physics on the comparison slider

---

## Responsive Behavior

**Desktop (default)**
- Two-panel horizontal layout
- Full viewport, no scroll

**Tablet & Mobile**
- Panels stack vertically
- Left content on top, slider below
- Reduced headline size (32px)
- Maintains no-scroll experience with adjusted spacing

