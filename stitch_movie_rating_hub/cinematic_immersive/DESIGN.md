---
name: Cinematic Immersive
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e9bcb6'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#af8782'
  outline-variant: '#5e3f3b'
  surface-tint: '#ffb4aa'
  primary: '#ffb4aa'
  on-primary: '#690003'
  primary-container: '#e50914'
  on-primary-container: '#fff7f6'
  inverse-primary: '#c0000c'
  secondary: '#fff9ef'
  on-secondary: '#3a3000'
  secondary-container: '#ffdb3c'
  on-secondary-container: '#725f00'
  tertiary: '#a7c8ff'
  on-tertiary: '#003061'
  tertiary-container: '#0072d7'
  on-tertiary-container: '#f8f9ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4aa'
  on-primary-fixed: '#410001'
  on-primary-fixed-variant: '#930007'
  secondary-fixed: '#ffe16d'
  secondary-fixed-dim: '#e9c400'
  on-secondary-fixed: '#221b00'
  on-secondary-fixed-variant: '#544600'
  tertiary-fixed: '#d5e3ff'
  tertiary-fixed-dim: '#a7c8ff'
  on-tertiary-fixed: '#001b3c'
  on-tertiary-fixed-variant: '#004689'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style
The design system is engineered to evoke the atmosphere of a high-end, modern cinema. It prioritizes content immersion, treating movie posters and trailers as the focal point of the interface. The aesthetic is a fusion of **Minimalism** and **Glassmorphism**, using deep, light-absorbing backgrounds to make vibrant imagery and critical calls-to-action pop. 

The target audience consists of cinephiles and casual viewers who appreciate a premium, curated experience. Every interaction should feel intentional and high-fidelity, utilizing subtle transitions and depth to guide the user's eye toward ratings and editorial content.

## Colors
The palette is anchored in a "True Dark" philosophy. The primary background uses a deep charcoal to minimize eye strain and maximize the contrast of movie artwork.

- **Primary (Cinema Red):** Reserved for high-priority actions like "Watch Trailer" or "Rate Now." It signifies energy and the classic theater curtain.
- **Secondary (Gold):** Exclusively utilized for rating systems, accolades, and premium badges to denote quality and value.
- **Neutrals:** A range of deep greys is used to create a hierarchy of surfaces, ensuring that the interface feels layered rather than flat.

## Typography
This design system employs a dual-font strategy to balance impact with legibility. 

**Montserrat** is used for headlines and display text, providing a geometric, modern, and bold presence that mirrors film titling. **Inter** is used for all functional body text, synopses, and metadata, ensuring maximum readability even at small sizes on mobile devices. Tight letter spacing is applied to display styles to create a "theatrical poster" feel, while labels use increased letter spacing and uppercase styling for clear categorization.

## Layout & Spacing
The layout follows a **fluid grid** model with a maximum content width of 1440px to ensure cinematic visuals don't become overly stretched on ultra-wide monitors. 

- **Desktop:** A 12-column grid with 24px gutters.
- **Mobile:** A 4-column grid with 16px margins.
- **Vertical Rhythm:** A strict 8px base unit governs all padding and margins. Use larger "xl" spacing between distinct movie categories (e.g., "Trending" vs "Recommended") to provide a clean, uncluttered browsing experience.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Tonal Layers** rather than heavy drop shadows. 

1.  **Base Layer:** The deepest charcoal (#121212) for the main application background.
2.  **Surface Layer:** A slightly lighter grey (#1E1E1E) for cards and navigation bars.
3.  **Glass Layer:** Semi-transparent overlays (background-blur: 12px) used for movie detail modals and navigation headers that scroll over content.
4.  **Interactive States:** Elements should subtly "lift" using a very soft, large-radius ambient shadow (0px 10px 30px rgba(0,0,0,0.5)) when hovered, creating a tactile feel.

## Shapes
The design system utilizes **Rounded** geometry (8px / 0.5rem base) to soften the dark aesthetic and make the application feel approachable and premium.

- **Movie Posters/Cards:** Must always use `rounded-lg` (16px) to frame the artwork cleanly.
- **Buttons:** Use `rounded-xl` (24px) or full pill-shapes for primary actions to distinguish them from the rectangular content blocks.
- **Input Fields:** Use the base 8px roundedness to maintain a structured, professional appearance.

## Components

### Cards
Movie cards are the primary vessel for content. They feature a vertical aspect ratio (2:3) with a subtle inner stroke (1px, white, 10% opacity) to define edges against the dark background. Titles and ratings should be placed on a gradient scrim at the bottom of the image for maximum visibility.

### Star Ratings
Utilize the Secondary Gold (#FFD700). Stars are displayed in a row of five, with a "filled" state for the score and an "outline" state for the remaining points. Always include the numerical score in Inter Bold next to the stars.

### Buttons
- **Primary:** Solid Cinema Red (#E50914) with white text. High-contrast and bold.
- **Secondary:** Ghost style with a white border and transparent background.
- **Icon Buttons:** Circular with a background-blur effect when placed over imagery.

### Input Fields
Dark-themed inputs with a 1px border (#333333). On focus, the border transitions to Cinema Red. Placeholders should be a muted grey to maintain the dark aesthetic.

### Chips & Tags
Small, rounded-pill elements used for genres (e.g., "Action", "Sci-Fi"). Use a subtle grey fill (#2A2A2A) with white text to keep them secondary to the main content.