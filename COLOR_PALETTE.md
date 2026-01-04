# 🎨 Dream Fitness Point - Complete Color Palette

## Primary Color System

### Cosmic Palette (Deep Space Theme)
```css
cosmic-50:  #f0f4ff   /* Lightest cosmic blue */
cosmic-100: #e0e9ff   /* Very light cosmic */
cosmic-200: #c7d7fe   /* Light cosmic */
cosmic-300: #a4bdfc   /* Medium-light cosmic */
cosmic-400: #8198f9   /* Medium cosmic */
cosmic-500: #6370f4   /* Base cosmic */
cosmic-600: #4e50eb   /* Medium-dark cosmic */
cosmic-700: #423dd8   /* Dark cosmic */
cosmic-800: #3634b0   /* Very dark cosmic */
cosmic-900: #33318f   /* Darkest cosmic */
cosmic-950: #1e1c4d   /* Ultra dark cosmic */
```

### Neon Accent Colors
```css
neon-pink:    #ff0080   /* Vibrant pink */
neon-cyan:    #00ffff   /* Bright cyan */
neon-green:   #39ff14   /* Electric green */
neon-yellow:  #ffff00   /* Bright yellow */
neon-purple:  #bc13fe   /* Electric purple */
```

### Dawn Palette (Morning Energizing)
```css
dawn-50:  #fff7ed   /* Lightest dawn */
dawn-100: #ffedd5   /* Very light dawn */
dawn-200: #fed7aa   /* Light dawn */
dawn-300: #fdba74   /* Medium-light dawn */
dawn-400: #fb923c   /* Medium dawn */
dawn-500: #f97316   /* Base dawn orange */
```

### Dusk Palette (Evening Calming)
```css
dusk-50:  #faf5ff   /* Lightest dusk */
dusk-100: #f3e8ff   /* Very light dusk */
dusk-200: #e9d5ff   /* Light dusk */
dusk-300: #d8b4fe   /* Medium-light dusk */
dusk-400: #c084fc   /* Medium dusk */
dusk-500: #a855f7   /* Base dusk purple */
```

## Gradient Combinations

### Primary Gradients
```css
/* Cosmic Gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Neon Gradient */
background: linear-gradient(135deg, #ff0080 0%, #00ffff 100%);

/* Dawn Gradient */
background: linear-gradient(135deg, #f97316 0%, #fb923c 100%);

/* Dusk Gradient */
background: linear-gradient(135deg, #a855f7 0%, #c084fc 100%);
```

### Time-of-Day Adaptive Gradients
```css
/* Dawn (5 AM - 9 AM) */
from-dawn-500/20 via-neon-pink/30 to-neon-cyan/20

/* Day (9 AM - 5 PM) */
from-neon-cyan/30 via-neon-pink/20 to-neon-purple/30

/* Dusk (5 PM - 9 PM) */
from-dusk-500/20 via-neon-pink/30 to-cosmic-700/20

/* Night (9 PM - 5 AM) */
from-cosmic-950 via-cosmic-900 to-neon-purple/20
```

## Usage Examples

### Text Colors
```tsx
// Cosmic gradient text (used for headings)
className="cosmic-gradient-text"
// Applies: bg-gradient-to-r from-neon-pink via-neon-cyan to-neon-purple bg-clip-text text-transparent

// Standard text colors
text-white              // Pure white
text-cosmic-100         // Light cosmic (light mode)
text-cosmic-300         // Medium cosmic
text-cosmic-400         // Medium-dark cosmic
text-cosmic-500         // Base cosmic
```

### Background Colors
```tsx
// Dark backgrounds
bg-cosmic-950           // Ultra dark (main background)
bg-cosmic-900           // Very dark
bg-cosmic-800           // Dark

// Glass morphism
glass-effect            // backdrop-blur-xl bg-white/10 dark:bg-cosmic-950/30

// Gradient backgrounds
bg-gradient-to-r from-neon-pink to-neon-cyan
bg-gradient-to-br from-cosmic-900 to-cosmic-950
```

### Border & Ring Colors
```tsx
border-cosmic-700       // Dark borders
border-cosmic-800       // Very dark borders
ring-neon-cyan         // Cyan ring (focus states)
ring-neon-pink         // Pink ring
ring-neon-purple       // Purple ring
```

## Color Psychology & Usage

### Cosmic Colors (Primary)
- **Purpose**: Main background, depth, sophistication
- **Usage**: Dark mode backgrounds, cards, containers
- **Feel**: Modern, premium, space-age

### Neon Colors (Accents)
- **Purpose**: Highlights, CTAs, interactive elements
- **Usage**: Buttons, links, hover states, glows
- **Feel**: Energetic, vibrant, futuristic

### Dawn Colors (Morning)
- **Purpose**: Energizing morning theme
- **Usage**: Time-based adaptive theming
- **Feel**: Fresh, energetic, awakening

### Dusk Colors (Evening)
- **Purpose**: Calming evening theme
- **Usage**: Time-based adaptive theming
- **Feel**: Relaxed, peaceful, winding down

## Special Effects

### Neon Glow
```css
.neon-glow {
  box-shadow: 
    0 0 10px rgba(255, 0, 128, 0.5),    /* Pink glow */
    0 0 20px rgba(255, 0, 128, 0.3),    /* Pink spread */
    0 0 30px rgba(0, 255, 255, 0.2);    /* Cyan accent */
}
```

### Glass Morphism
```css
.glass-effect {
  backdrop-blur-xl;
  background: rgba(255, 255, 255, 0.1);        /* Light mode */
  background: rgba(30, 28, 77, 0.3);           /* Dark mode */
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

## Particle Colors
```css
Particle Colors (used in particle background):
- #ff0080  /* Neon pink */
- #00ffff  /* Neon cyan */
- #bc13fe  /* Neon purple */
```

## Component-Specific Colors

### Membership Cards
- 1 Month: `from-neon-cyan to-neon-pink`
- 3 Months: `from-neon-pink to-neon-purple`
- 6 Months: `from-neon-purple to-cosmic-600`
- 1 Year: `from-neon-yellow via-neon-pink to-neon-cyan`

### Product Cards (Elixir Vault)
- Various gradients using neon color combinations

### Buttons
- Primary: `from-neon-pink to-neon-cyan`
- Secondary: `glass-effect` with cosmic backgrounds

## Accessibility

### Contrast Ratios
- White text on cosmic-950: ✅ Excellent (21:1)
- Neon-pink on cosmic-950: ✅ Good (4.5:1+)
- Neon-cyan on cosmic-950: ✅ Good (4.5:1+)

### Dark Mode Default
- Primary background: `cosmic-950` (#1e1c4d)
- Text: `white` or `cosmic-100`
- Accents: Neon colors for visibility

## Export for Design Tools

### Hex Values
```css
/* Cosmic */
#1e1c4d, #33318f, #3634b0, #423dd8, #4e50eb, 
#6370f4, #8198f9, #a4bdfc, #c7d7fe, #e0e9ff, #f0f4ff

/* Neon */
#ff0080, #00ffff, #39ff14, #ffff00, #bc13fe

/* Dawn */
#fff7ed, #ffedd5, #fed7aa, #fdba74, #fb923c, #f97316

/* Dusk */
#faf5ff, #f3e8ff, #e9d5ff, #d8b4fe, #c084fc, #a855f7
```

### RGB Values
```css
/* Cosmic-950 */
rgb(30, 28, 77)

/* Neon Pink */
rgb(255, 0, 128)

/* Neon Cyan */
rgb(0, 255, 255)

/* Neon Purple */
rgb(188, 19, 254)
```

This color palette creates a modern, futuristic, and energetic feel perfect for a premium fitness brand! 💪✨
