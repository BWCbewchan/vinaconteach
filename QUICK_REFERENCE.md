# 🚀 Quick Reference - Developer Cheat Sheet

> **Tham khảo nhanh cho developer khi code components**

---

## 📋 Pre-Development

```bash
□ Read: STANDARDS.md
□ Read: tieuchuan.txt (design system)
□ Read: WORKFLOW.md
□ Check: Component chưa tồn tại
```

---

## 🎨 Design Tokens (Copy-Paste Ready)

### Colors
```tsx
// Brand
bg-primary              // #1152D4
bg-primary-hover        // #0E44B0 
bg-accent               // #00A8E8

// Status
bg-status-success       // #27AE60
bg-status-warning       // #F2C94C
bg-status-danger        // #EB5757
bg-status-draft         // #64748B

// System Labels
bg-label-lms            // #27AE60
bg-label-crm            // #F2994A
bg-label-landing        // #9B51E0

// Neutrals
bg-slate-50             // Light background
bg-slate-900            // Dark background
text-slate-900          // Dark text
text-slate-600          // Muted text
border-slate-200        // Light border
```

### Spacing (4px base)
```tsx
p-1  → 4px     px-3 → 12px    gap-6  → 24px
p-2  → 8px     px-4 → 16px    gap-8  → 32px
p-4  → 16px    px-6 → 24px    gap-12 → 48px
```

### Shadows
```tsx
shadow-sm    // Subtle
shadow-md    // Cards
shadow-lg    // Modals
shadow-xl    // Dropdowns
```

### Border Radius
```tsx
rounded      // 4px
rounded-lg   // 8px
rounded-xl   // 12px
rounded-2xl  // 16px
rounded-full // Circle
```

---

## 🧩 Component Template

```tsx
"use client";

import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

export interface MyComponentProps {
  variant?: 'default' | 'primary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const MyComponent = forwardRef<HTMLDivElement, MyComponentProps>(
  ({ variant = 'default', size = 'md', disabled, className, children }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          // Base
          "inline-flex items-center transition-all duration-200",
          
          // Variants
          variant === 'primary' && "bg-primary text-white",
          variant === 'outline' && "border-2 border-primary",
          
          // Sizes
          size === 'sm' && "text-sm px-3 py-1.5",
          size === 'md' && "text-base px-4 py-2",
          
          // States
          disabled && "opacity-50 cursor-not-allowed",
          
          // Dark mode
          "dark:border-slate-700",
          
          className
        )}
      >
        {children}
      </div>
    );
  }
);

MyComponent.displayName = 'MyComponent';
```

---

## 🧪 Add to Demo (Template)

```tsx
// In app/demo/page.tsx

{/* Import */}
import { MyComponent } from '@/app/components/MyComponent';

{/* Add section */}
<Card className="p-6">
  <h2 className="text-2xl font-bold mb-6">MyComponent</h2>
  
  <div className="space-y-8">
    {/* Variants */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600">Variants</h3>
      <div className="flex gap-3 flex-wrap">
        <MyComponent variant="primary">Primary</MyComponent>
        <MyComponent variant="outline">Outline</MyComponent>
      </div>
    </div>
    
    {/* Dark Mode */}
    <div className="dark bg-slate-900 p-6 rounded-lg">
      <MyComponent>Dark Mode</MyComponent>
    </div>
  </div>
</Card>
```

---

## ✅ Testing Checklist (Quick)

```bash
□ Visual: Looks good on /demo
□ Variants: All working
□ Sizes: sm/md/lg correct
□ States: hover/active/disabled
□ Dark: Toggle works
□ Mobile: 375px responsive
□ Browser: Chrome/Firefox/Safari
□ Console: No errors
□ Type: npm run type-check ✓
□ Lint: npm run lint ✓
□ Build: npm run build ✓
```

---

## 🎯 Common Patterns

### Button with Icon
```tsx
<Button className="flex items-center gap-2">
  <Icon className="w-4 h-4" />
  Text
</Button>
```

### Loading State
```tsx
{loading ? (
  <div className="flex items-center gap-2">
    <Spinner className="w-4 h-4" />
    Loading...
  </div>
) : (
  content
)}
```

### Conditional Styling
```tsx
<div className={cn(
  "base-class",
  isActive && "active-class",
  isDisabled && "disabled-class",
  className
)}>
```

### Dark Mode
```tsx
<div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
```

### Responsive
```tsx
<div className="
  px-4 sm:px-6 lg:px-8
  text-sm sm:text-base lg:text-lg
  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
">
```

### Focus Ring
```tsx
<button className="
  outline-none 
  focus:ring-2 
  focus:ring-primary 
  focus:ring-offset-2
">
```

---

## 🚫 Common Mistakes

### ❌ DON'T
```tsx
// Inline styles
style={{ color: 'blue' }}

// No types
const Button = ({ onClick }) => {...}

// Hard-coded colors
bg-[#1152D4]

// Light mode only
bg-white text-black

// Magic numbers
px-[13px]
```

### ✅ DO
```tsx
// Tailwind classes
className="text-primary"

// Full types
const Button: React.FC<ButtonProps> = ({ onClick }) => {...}

// Design system colors
bg-primary

// Both modes
bg-white dark:bg-slate-900

// Spacing scale
px-4   // or px-3, px-6 (4px scale)
```

---

## 🔍 Debugging Quick Fixes

### Component not showing?
```bash
1. Check import path
2. Check it's used in JSX
3. Check console errors
4. Restart dev server
```

### Styles not working?
```bash
1. Inspect element (F12)
2. Check computed styles
3. Verify Tailwind compiled
4. Check dark mode class
```

### TypeScript errors?
```bash
1. npm run type-check
2. Read error message carefully
3. Check interface matches usage
4. Add explicit types
```

### Build fails?
```bash
1. Check console for error line
2. Fix TypeScript errors first
3. Remove unused imports
4. Check for syntax errors
```

---

## 📦 Quick Commands

```bash
# Dev
npm run dev                    # Start dev (http://localhost:3000)

# Check
npm run type-check             # TypeScript
npm run lint                   # ESLint

# Build
npm run build                  # Production build
npm run start                  # Start production

# Demo
open http://localhost:3000/demo    # Demo page
```

---

## 🎨 Icon Usage (lucide-react)

```tsx
import { Icon } from 'lucide-react';

// Standard sizes
<Icon className="w-4 h-4" />   // Small (16px)
<Icon className="w-5 h-5" />   // Medium (20px)
<Icon className="w-6 h-6" />   // Large (24px)

// With color
<Icon className="w-5 h-5 text-primary" />

// Common icons
import {
  Check, X, ChevronDown, ChevronRight,
  Search, Settings, User, Mail,
  Home, Menu, Plus, Trash
} from 'lucide-react';
```

---

## 📐 Accessibility Quick Reference

```tsx
// Button
<button
  aria-label="Close"
  aria-pressed={isActive}
  onClick={...}
  onKeyDown={(e) => e.key === 'Enter' && ...}
/>

// Input
<input
  aria-label="Search"
  aria-describedby="search-help"
  aria-invalid={hasError}
/>

// Modal
<dialog
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
/>

// Focus visible
className="focus:ring-2 focus:ring-primary"
```

---

## 🔥 Performance Tips

```tsx
// Memo for expensive components
const MemoizedComponent = memo(MyComponent);

// Lazy load
const HeavyComponent = lazy(() => import('./Heavy'));

// Debounce inputs
const debouncedValue = useDebounce(value, 300);

// Optimize images
<Image 
  src="..." 
  width={400} 
  height={300} 
  loading="lazy" 
/>
```

---

## 📚 URLs & Resources

```
Demo Page:        http://localhost:3000/demo
React Docs:       https://react.dev
Tailwind Docs:    https://tailwindcss.com
TypeScript:       https://typescriptlang.org/docs
Accessibility:    https://w3.org/WAI/WCAG21/quickref
```

---

## 🎯 Remember

1. ✅ Test on `/demo` FIRST
2. ✅ Follow `tieuchuan.txt` colors
3. ✅ Support dark mode
4. ✅ Mobile responsive
5. ✅ TypeScript strict
6. ✅ No console errors
7. ✅ Accessibility checked
8. ✅ Code reviewed

---

**💡 Tip:** Print this page and keep it next to your monitor!

**📅 Updated:** 13/02/2026  
**👤 For:** Vinacons Tech Developers
