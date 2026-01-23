# MARLY - Design System Specifications

## Design Philosophy

MAR LY's design system is inspired by **Supabase**, emphasizing:
1. **Dark-First**: Optimized for extended use, reduced eye strain
2. **High Contrast**: Vibrant accents on dark backgrounds
3. **Minimal Friction**: Clear hierarchy, obvious interactions
4. **Premium Feel**: Polished animations, glassmorphism effects

## Color Palette

### Primary Colors

```css
/* Neon Green - Primary Brand Color */
--primary: 142 76% 50%;           /* #00ff88 */
--primary-foreground: 0 0% 0%;    /* #000000 */

/* Deep Black - Background */
--background: 0 0% 6%;             /* #0f0f0f */
--foreground: 0 0% 98%;            /* #fafafa */

/* Dark Grey - Card Surfaces */
--card: 0 0% 11%;                  /* #1c1c1c */
--card-foreground: 0 0% 98%;       /* #fafafa */

/* Borders */
--border: 0 0% 20%;                /* #333333 */
--input: 0 0% 20%;                 /* #333333 */
```

### Semantic Colors

```css
/* Success */
--success: 142 76% 50%;            /* Same as primary */

/* Warning */
--warning: 38 92% 50%;             /* #f59e0b (Amber) */

/* Error / Destructive */
--destructive: 0 84% 60%;          /* #ef4444 (Red) */

/* Muted Elements */
--muted: 0 0% 15%;                 /* #262626 */
--muted-foreground: 0 0% 64%;      /* #a3a3a3 */

/* Secondary Actions */
--secondary: 0 0% 18%;             /* #2e2e2e */
--secondary-foreground: 0 0% 98%;  /* #fafafa */
```

### Usage Guidelines

**DO:**
- Use `--primary` (#00ff88) for primary CTAs, active states, success indicators
- Use `--background` (#0f0f0f) for page backgrounds
- Use `--card` (#1c1c1c) for elevated surfaces
- Use `--muted-foreground` for secondary text

**DON'T:**
- Don't use pure white (#ffffff) - use `--foreground` instead
- Don't use the primary green for large surfaces (overwhelming)
- Don't use low contrast combinations (WCAG AA minimum)

## Typography

### Font Families

```css
/* System Font Stack */
font-family: 
  -apple-system, 
  BlinkMacSystemFont, 
  "Segoe UI", 
  Roboto, 
  "Helvetica Neue", 
  Arial, 
  sans-serif;

/* Monospace (for code, API keys) */
font-family: 
  ui-monospace,
  SFMono-Regular,
  "SF Mono",
  Menlo,
  Consolas,
  "Liberation Mono",
  monospace;
```

### Type Scale

```css
/* Display */
.text-display: 4.5rem;    /* 72px - Hero headings */

/* Headings */
.text-3xl: 1.875rem;      /* 30px - Page titles */
.text-2xl: 1.5rem;        /* 24px - Section titles */
.text-xl: 1.25rem;        /* 20px - Card titles */
.text-lg: 1.125rem;       /* 18px - Subsections */

/* Body */
.text-base: 1rem;         /* 16px - Body text */
.text-sm: 0.875rem;       /* 14px - Secondary text */
.text-xs: 0.75rem;        /* 12px - Captions, metadata */
```

### Font Weights

```css
.font-normal: 400;        /* Body text */
.font-medium: 500;        /* Emphasized text */
.font-semibold: 600;      /* Subheadings */
.font-bold: 700;          /* Headings */
```

## Spacing System

### Scale (Tailwind CSS)
```
0: 0px
0.5: 2px
1: 4px
2: 8px
3: 12px
4: 16px
5: 20px
6: 24px
8: 32px
10: 40px
12: 48px
16: 64px
20: 80px
24: 96px
```

### Application
- **Component Padding**: `p-4` (16px) for cards, `p-6` (24px) for modals
- **Element Spacing**: `gap-2` (8px) for tight groups, `gap-4` (16px) for sections
- **Page Margins**: `space-y-6` (24px) between major sections

## Border Radius

```css
.rounded-none: 0px;
.rounded-sm: 0.125rem;    /* 2px - Tight elements */
.rounded: 0.25rem;        /* 4px - Buttons */
.rounded-md: 0.375rem;    /* 6px - Inputs */
.rounded-lg: 0.5rem;      /* 8px - Cards */
.rounded-xl: 0.75rem;     /* 12px - Modals */
.rounded-full: 9999px;    /* Circles, pills */
```

## Shadows

```css
/* Subtle elevation */
.shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);

/* Default card shadow */
.shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1),
         0 1px 2px -1px rgb(0 0 0 / 0.1);

/* Prominent elements */
.shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1),
            0 4px 6px -4px rgb(0 0 0 / 0.1);

/* Neon glow (primary color) */
.shadow-primary: 0 0 20px rgba(0, 255, 136, 0.3);
```

## Component Patterns

### Buttons

```tsx
// Primary Button
<Button className= "bg-primary text-primary-foreground hover:bg-primary/90">
  Submit
</Button>

// Secondary Button
<Button variant="outline">
  Cancel
</Button>

// Ghost Button (Sidebar navigation)
<Button variant="ghost">
  Settings
</Button>

// Destructive Button
<Button variant="destructive">
  Delete
</Button>
```

### Cards

```tsx
// Standard Card
<Card className="border-border bg-card">
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Subtitle</CardDescription>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>

// Gradient Card (Dashboard stats)
<Card className="bg-gradient-to-br from-card to-card/50 border-border hover:border-primary/50 transition-colors">
  ...
</Card>
```

### Input Fields

```tsx
// Text Input (Dark theme)
<Input 
  type="text"
  placeholder="Enter value..."
  className="border-input bg-background text-foreground"
/>

// With Label
<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" />
</div>
```

### Chat Messages

```tsx
// User Message (Right-aligned, muted background)
<div className="flex justify-end">
  <div className="bg-secondary text-secondary-foreground rounded-lg p-3 max-w-[80%]">
    {message}
  </div>
</div>

// Assistant Message (Left-aligned, primary accent)
<div className="flex justify-start">
  <div className="bg-card border-l-4 border-l-primary rounded-lg p-3 max-w-[80%]">
    {response}
  </div>
</div>
```

## Animations

### Transitions

```css
/* Smooth color changes */
.transition-colors: transition-property: color, background-color, border-color;
transition-duration: 150ms;

/* Smooth all properties */
.transition-all: transition-property: all;
transition-duration: 150ms;

/* Button hover */
.hover\:scale-105: transform: scale(1.05);
transition: transform 150ms;
```

### Framer Motion Variants

```tsx
// Page transitions
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
}

// Wizard steps
const stepVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 }
}

// Micro-interactions (badges, tooltips)
const scaleVariants = {
  initial: { scale: 0 },
  animate: { scale: 1 }
}
```

## Effects

### Glassmorphism (Header)

```css
.glassmorphism {
  background: rgba(28, 28, 28, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(51, 51, 51, 0.5);
}
```

### Hover Effects

```css
/* Cards */
.hover\:border-primary\/50:hover {
  border-color: rgba(0, 255, 136, 0.5);
}

/* Links in sidebar */
.hover\:bg-secondary:hover {
  background-color: #2e2e2e;
}
```

## Icon Usage

### Sizing
- **sm**: 16px (h-4 w-4) - Inline with text
- **md**: 20px (h-5 w-5) - Buttons, navigation
- **lg**: 24px (h-6 w-6) - Card headers
- **xl**: 32px (h-8 w-8) - Feature highlights

### Colors
- **Primary Actions**: `text-primary`
- **Neutral**: `text-muted-foreground`
- **Success**: `text-green-500`
- **Warning**: `text-yellow-500`
- **Error**: `text-destructive`

## Accessibility

### WCAG Compliance
- **Minimum Contrast**: 4.5:1 for normal text, 3:1 for large text
- **Focus Indicators**: Visible 2px outline in `--primary`
- **Keyboard Navigation**: Tab order follows visual flow
- **Screen Readers**: Semantic HTML, ARIA labels where needed

### Interactive States

```css
/* Focus (keyboard navigation) */
.focus\:ring-2 {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

/* Disabled */
.disabled\:opacity-50 {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Loading */
.animate-spin {
  animation: spin 1s linear infinite;
}
```

## Responsive Design

### Breakpoints
```css
/* Mobile first approach */
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large displays */
```

### Grid Patterns

```tsx
// Dashboard stats (1 col → 2 cols → 3 cols)
<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
  {stats.map(...)}
</div>

// Sidebar + Content (stacked → side-by-side)
<div className="flex flex-col md:flex-row">
  <Sidebar />
  <Main />
</div>
```

## Brand Assets

### Logo
- **Primary**: Hexagon icon with "MARLY" wordmark
- **Icon Only**: For small spaces (favicon, mobile)
- **Color**: Primary green (#00ff88) on dark backgrounds

### Tone of Voice
- **Confident**: "Your AI-powered data assistant"
- **Approachable**: "Ask me anything about your data"
- **Technical**: "RAG-powered intelligence"

## Design Tokens (Tailwind Config)

```typescript
// tailwind.config.ts
export default {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        // ... (all semantic colors)
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
}
```

## Component Library

All components built using:
1. **Shadcn UI** primitives(accessibility, keyboard navigation)
2. **Radix UI** unstyled components
3. **Custom styling** via Tailwind CSS classes
4. **Framer Motion** for animations

Check `/src/components/ui/` for full component catalog.
