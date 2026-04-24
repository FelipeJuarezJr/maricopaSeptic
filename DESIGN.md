---
name: Industrial Authority
colors:
  surface: '#faf8ff'
  surface-dim: '#dad9df'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f9'
  surface-container: '#eeedf3'
  surface-container-high: '#e8e7ed'
  surface-container-highest: '#e3e2e8'
  on-surface: '#1a1b20'
  on-surface-variant: '#444650'
  inverse-surface: '#2f3035'
  inverse-on-surface: '#f1f0f6'
  outline: '#747781'
  outline-variant: '#c4c6d2'
  surface-tint: '#3f5d9c'
  primary: '#21417f'
  on-primary: '#ffffff'
  primary-container: '#3b5998'
  on-primary-container: '#c2d2ff'
  inverse-primary: '#afc6ff'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e4e2e2'
  on-secondary-container: '#646464'
  tertiary: '#5e3c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#7d5100'
  on-tertiary-container: '#ffc97f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#afc6ff'
  on-primary-fixed: '#001944'
  on-primary-fixed-variant: '#254583'
  secondary-fixed: '#e4e2e2'
  secondary-fixed-dim: '#c8c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#ffddb4'
  tertiary-fixed-dim: '#f8bc68'
  on-tertiary-fixed: '#291800'
  on-tertiary-fixed-variant: '#633f00'
  background: '#faf8ff'
  on-background: '#1a1b20'
  surface-variant: '#e3e2e8'
typography:
  h1:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.01em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin: 32px
  stack-sm: 16px
  stack-md: 32px
  stack-lg: 64px
---

## Brand & Style

The brand personality for this design system is built on the pillars of **structural integrity, mechanical precision, and uncompromising reliability**. It is designed for a target audience of general contractors, municipal inspectors, and property owners who prioritize expertise over aesthetics. 

The design style utilizes a **High-Contrast / Bold** framework with elements of **Corporate Modernism**. It avoids unnecessary ornamentation in favor of a utilitarian layout that mirrors the blueprints and heavy machinery used in the field. The visual language conveys that the services provided are permanent, high-quality, and meet the highest safety standards. Every UI element should feel "heavy" and grounded, evoking the physical weight of septic tanks and excavation equipment.

## Colors

The palette is engineered to balance corporate trust with construction-site urgency. 

- **Slate Blue (#3B5998)**: Used for primary navigation, headers, and key branding elements to establish authority and professional calm.
- **Heavy Construction Gray (#4A4A4A)**: Applied to secondary elements, icons, and body text to provide a neutral, industrial backbone that avoids the "softness" of lighter grays.
- **Vivid Safety Orange (#FF8C00)**: Reserved strictly for "High-Action" triggers, emergency contact buttons, and safety alerts. Its high visibility ensures users know exactly where to click for critical tasks.
- **Clean White (#FFFFFF)**: Provides high-contrast readability against the heavy industrial tones, ensuring the UI feels clean and modern rather than cluttered.

## Typography

This design system utilizes **Inter** for its systematic, geometric precision and exceptional legibility at all scales. 

Headlines are set with **Extra Bold (800)** weights and tight letter-spacing to mimic the impact of industrial signage and architectural stencils. Body copy is optimized for clarity with a generous line height (1.6) to ensure technical specifications are easily digestible. The use of **Uppercase Labels** for metadata and section headers reinforces the authoritative, checklist-oriented nature of the construction industry.

## Layout & Spacing

The layout follows a **Fixed Grid** model to maintain a sense of stability and rigid structure. A 12-column grid is used for desktop views, with elements typically spanning 4, 6, or 12 columns to maintain a powerful, wide-set appearance.

The spacing rhythm is strictly based on an **8px base unit**. This mathematical precision ensures that components line up perfectly, mirroring the accuracy required in engineering and excavation. Padding inside components is generous to prevent the "rugged" aesthetic from feeling cramped or unrefined.

## Elevation & Depth

To maintain a "rugged" and "grounded" feel, this design system avoids soft, ethereal shadows. Instead, it uses **Bold Borders** and **Tonal Layers** to create depth.

- **Structural Outlines**: Components like cards and input fields use a 2px solid border in Construction Gray (#4A4A4A).
- **Hard Shadows**: When elevation is required (e.g., on a hovered button), use a "block shadow" technique—a 4px offset shadow with 0 blur and 100% opacity in Slate Blue or Gray, creating a physical, 3D-extruded effect.
- **Surface Tiers**: Use a light gray background (#F4F4F4) for section containers to distinguish them from the pure white background of the primary content area.

## Shapes

The shape language is primarily **Sharp**, with a subtle **0.25rem (4px) rounding** on interactive components. This "Soft" rounding (Level 1) is enough to modernize the interface and provide a hint of "refined quality" without losing the aggressive, durable feel of the construction industry. Large-scale structural elements like sections or hero containers should maintain 0px (Sharp) corners to emphasize the permanence of the contractor's work.

## Components

### Buttons
- **Primary Action**: Safety Orange (#FF8C00) background with White text. Bold weight, uppercase. 2px dark orange bottom border for a tactile "click" feel.
- **Secondary Action**: Slate Blue (#3B5998) background with White text.
- **Ghost Action**: Transparent background with a 2px Construction Gray border.

### Inputs & Forms
- Inputs must have a 2px border in Construction Gray.
- Labels are always positioned above the field in **label-caps** typography.
- Focus states should use a thick 3px Slate Blue border to indicate active engagement.

### Cards
- Cards utilize a 1px border (#D1D1D1) and 0px border radius.
- Headers within cards should have a subtle gray background fill to separate them from the card body.

### Chips & Status Indicators
- Status indicators (e.g., "In Progress," "Completed") use high-contrast badges with solid color fills.
- Use square corners for status badges to maintain the industrial aesthetic.

### Additional Components
- **Data Tables**: Heavy horizontal dividers (2px) and bolded header rows for project logs and equipment lists.
- **Progress Steppers**: Vertical steppers that resemble a job-site checklist, using the Safety Orange for active steps.
- **Iconography**: Thick-stroke, monoline icons representing tools, safety gear, and plumbing fixtures.