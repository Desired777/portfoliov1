# Design Guidelines for Desired777 Portfolio Website

## Design Approach
Apple-inspired minimalist aesthetic with frosted-glass morphism, featuring a sleek black-and-white color scheme with **default dark mode**.

## Core Design Elements

### Color Palette
**Dark Mode (Default):**
- Background: Deep black (0 0% 8%)
- Card backgrounds: Frosted glass with 20-30% opacity
- Text primary: White (0 0% 100%)
- Text secondary: Light gray (0 0% 70%)
- Glow/Accent: Subtle white glow with soft shadows

**Light Mode:**
- Background: Pure white (0 0% 98%)
- Card backgrounds: Frosted glass with 40-50% opacity
- Text primary: Dark gray (0 0% 10%)
- Text secondary: Medium gray (0 0% 40%)
- Glow/Accent: Subtle gray glow

### Typography
- Primary font: SF Pro Display or similar Apple-style system font
- Headings: Bold, clean spacing
- Body text: Casual, easy-to-read tone
- Maintain consistent hierarchy throughout

### Layout & Spacing
- Use Tailwind spacing units: 4, 8, 12, 16, 20, 24 for consistent rhythm
- Full-width sections with centered content containers
- Max-width: 1200px for content areas
- Generous padding between sections (py-16 to py-24)

## Component Specifications

### Navigation Bar
- Fixed position at top, floating with rounded corners (rounded-full or rounded-3xl)
- Frosted-glass backdrop with subtle glow outline
- Links: About, Skills, Experience, Projects, Contact
- Dark/light mode toggle with smooth transition animation
- Smooth hover states with subtle scale/glow effects
- Full-width but appears floating with margin

### Hero Section - Name Display
- Centered "Desired777" text with typing animation
- Animation plays once on page load
- Large, bold typography with subtle glow effect
- Minimal, focused presentation

### About Section
- Single frosted-glass card with rounded corners (rounded-2xl)
- Subtle glow outline
- Entrance animation (fade-in + slide-up)
- Text: "Hi! I'm Desired777 — I make games using LUA and help develop fun projects. I also love UI and web development, making clean and smooth designs."
- Clean internal spacing with balanced padding

### Skills Section
- Horizontal layout of frosted-glass cards
- Cards display: React, Vite, Lua, HTML, CSS, JS
- Include Apple-style emojis or minimal icons for each skill
- Rounded corners on all cards
- Hover animations: subtle glow increase and scale (1.05)
- Responsive grid layout (2-3 columns on mobile, 6 on desktop)

### Experience Section - Timeline
- Vertical timeline format with scroll-down progression
- Chronological order (oldest to newest):
  1. **Lua Scripting (2022–Present)** — Making scripts for fun and learning new stuff
  2. **Crunchy Orc – Employee (2023–2024)** — Helped make games and learned teamwork
  3. **Co-Founder of Axiom Interactive (2025–Present)** — Working on Roblox games, scripts, and web stuff
- Each entry: frosted-glass card with rounded corners and glowing outlines
- Smooth scroll-triggered entrance animations
- Timeline connector line between cards
- Casual, conversational tone in descriptions

### Projects Section
- Frosted-glass cards in grid layout (1-2 columns)
- Projects to display:
  1. **Axiom Interactive** — New Roblox development studio, making fun and immersive games
  2. **This Portfolio Website** — Built by me with clean design, smooth animations, and glassy effects
- Subtle glow on hover
- Rounded corners on all cards
- Simple, casual descriptions

### Contact Section
- Single frosted-glass card with rounded corners
- Glow outline effect
- Animated focus states on input fields (glow intensifies)
- Web3Forms integration (exact code provided in requirements)
- Form fields: Name, Email, Message (textarea)
- Submit button with hover animation
- Clean spacing and alignment

### Footer
- Minimal centered text: "Made with ❤️"
- Frosted-glass styling with subtle glow
- Rounded corners
- Hover animation (subtle glow or scale)
- No profile picture

## Animation Guidelines
- All animations: smooth, subtle, Apple-inspired
- Typing animation for name (plays once on load)
- Entrance animations: fade-in + slide-up pattern
- Scroll-triggered animations for timeline
- Hover states: scale (1.02-1.05) + glow increase
- Mode toggle: smooth 300ms transition
- Button interactions: subtle press effect + glow
- Smooth scrolling between sections

## Responsive Design
- Mobile: Single column, stacked layout
- Tablet: 2-column grids where appropriate
- Desktop: Full multi-column layouts
- Optimized for Apple, Android, Windows, Mac devices
- Touch-friendly tap targets on mobile
- Maintain frosted-glass effects across all breakpoints

## Visual Effects
- Frosted-glass: backdrop-blur with semi-transparent backgrounds
- Glow outlines: Soft box-shadow in white/gray
- Rounded corners: Consistent border-radius (12-24px range)
- Subtle gradients allowed for depth
- Smooth transitions on all interactive elements (300ms ease)

## Images
No hero image required. This is a text-focused, minimalist portfolio with emphasis on typography and glassmorphism effects rather than imagery.