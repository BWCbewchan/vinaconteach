# 🧪 Demo Page Guide - Testing Components

> **Hướng dẫn sử dụng trang /demo để test và showcase components**

---

## 📍 Truy cập Demo Page

### Development
```bash
# Start dev server
npm run dev

# Mở browser
http://localhost:3000/demo
```

### Production/Staging
```
https://your-domain.com/demo
```

---

## 🎯 Mục đích của /demo Page

### 1. 🧪 Testing Ground
- Test components mới trước khi đưa vào production
- Verify tất cả variants, sizes, states
- Check responsive design
- Validate dark mode
- Debug layout issues

### 2. 📖 Component Showcase
- Living documentation cho developers
- Visual catalog của tất cả components
- Reference khi cần sử dụng component
- Training material cho team mới

### 3. 🎨 Style Guide
- Enforce design system consistency
- Preview design tokens effect
- Verify brand colors
- Check typography scale

### 4. 🐛 Debugging Tool
- Isolate component behavior
- Test edge cases
- Reproduce bugs
- Verify fixes

---

## 📋 Cấu trúc Demo Page hiện tại

**File:** `app/demo/page.tsx` (1058 lines)

```tsx
export default function ComponentsDemo() {
  // State management for interactive components
  const [showToast, setShowToast] = useState(false);
  const [showModal, setShowModal] = useState(false);
  // ... more states

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <header>
          <h1>Component Library</h1>
          <p>All components in one place</p>
        </header>

        {/* Component Sections */}
        <section id="buttons">...</section>
        <section id="cards">...</section>
        <section id="inputs">...</section>
        {/* ... 20+ sections */}
        
      </div>
    </div>
  );
}
```

### Components đã có trong Demo:
1. ✅ Button (variants, sizes, states)
2. ✅ Card (regular, stat cards)
3. ✅ Input (text, password, search)
4. ✅ Badge (status colors)
5. ✅ Alert (success, warning, error)
6. ✅ Avatar (sizes, colors)
7. ✅ Checkbox
8. ✅ Radio Group
9. ✅ Switch
10. ✅ Dropdown & Select
11. ✅ Modal
12. ✅ Toast
13. ✅ Tooltip
14. ✅ Tabs
15. ✅ Accordion
16. ✅ Table
17. ✅ Pagination
18. ✅ Progress (linear & circular)
19. ✅ Skeleton
20. ✅ Divider
21. ✅ Textarea

---

## ➕ Thêm Component mới vào Demo

### Template để thêm section mới:

```tsx
{/* ========== [ComponentName] Section ========== */}
<Card className="p-6">
  {/* Section Header */}
  <div className="mb-6">
    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
      [ComponentName] Component
    </h2>
    <p className="text-sm text-slate-600 dark:text-slate-400">
      Brief description of what this component does
    </p>
  </div>

  <div className="space-y-8">
    
    {/* 1. Default/Basic Usage */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600 dark:text-slate-400">
        Default
      </h3>
      <[ComponentName]>
        Default content
      </[ComponentName]>
    </div>

    {/* 2. Variants */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600 dark:text-slate-400">
        Variants
      </h3>
      <div className="flex gap-3 flex-wrap">
        <[ComponentName] variant="primary">Primary</[ComponentName]>
        <[ComponentName] variant="secondary">Secondary</[ComponentName]>
        <[ComponentName] variant="outline">Outline</[ComponentName]>
        <[ComponentName] variant="ghost">Ghost</[ComponentName]>
      </div>
    </div>

    {/* 3. Sizes */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600 dark:text-slate-400">
        Sizes
      </h3>
      <div className="flex gap-3 items-center flex-wrap">
        <[ComponentName] size="sm">Small</[ComponentName]>
        <[ComponentName] size="md">Medium</[ComponentName]>
        <[ComponentName] size="lg">Large</[ComponentName]>
      </div>
    </div>

    {/* 4. States */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600 dark:text-slate-400">
        States
      </h3>
      <div className="flex gap-3 flex-wrap">
        <[ComponentName]>Normal</[ComponentName]>
        <[ComponentName] disabled>Disabled</[ComponentName]>
        <[ComponentName] loading>Loading</[ComponentName]>
        <[ComponentName] error>Error</[ComponentName]>
      </div>
    </div>

    {/* 5. With Icons (if applicable) */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600 dark:text-slate-400">
        With Icons
      </h3>
      <div className="flex gap-3 flex-wrap">
        <[ComponentName] leftIcon={<Icon />}>
          Left Icon
        </[ComponentName]>
        <[ComponentName] rightIcon={<Icon />}>
          Right Icon
        </[ComponentName]>
      </div>
    </div>

    {/* 6. Dark Mode Preview */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600 dark:text-slate-400">
        Dark Mode
      </h3>
      <div className="dark bg-slate-900 p-6 rounded-lg">
        <[ComponentName]>Dark Mode Test</[ComponentName]>
      </div>
    </div>

    {/* 7. Edge Cases (if needed) */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600 dark:text-slate-400">
        Edge Cases
      </h3>
      <div className="space-y-3">
        <[ComponentName]>Very long text content that should wrap properly or truncate depending on the design requirements and specifications</[ComponentName]>
        <[ComponentName]>{/* Empty */}</[ComponentName]>
        <[ComponentName]>🎉 With emoji</[ComponentName]>
      </div>
    </div>

    {/* 8. Real-world Examples */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600 dark:text-slate-400">
        Real-world Usage
      </h3>
      <div className="space-y-3">
        {/* Show component in actual use case context */}
        <div className="p-4 border rounded-lg">
          <p className="text-sm mb-2">Example: User profile action</p>
          <[ComponentName] variant="primary" onClick={() => alert('Action')}>
            Save Profile
          </[ComponentName]>
        </div>
      </div>
    </div>

  </div>
</Card>
```

---

## 🎨 Styling Guidelines for Demo

### Section Layout
```tsx
// Outer container
<Card className="p-6">
  
  // Section header
  <div className="mb-6">
    <h2 className="text-2xl font-bold mb-2">Title</h2>
    <p className="text-sm text-slate-600">Description</p>
  </div>

  // Content area
  <div className="space-y-8">
    {/* Subsections spaced by 8 units */}
  </div>
  
</Card>
```

### Subsection Layout
```tsx
<div>
  {/* Subsection label */}
  <h3 className="text-sm font-semibold mb-3 text-slate-600 dark:text-slate-400">
    Variants
  </h3>
  
  {/* Components grid/flex */}
  <div className="flex gap-3 flex-wrap">
    {/* Components here */}
  </div>
</div>
```

### Dark Mode Testing Box
```tsx
<div className="dark bg-slate-900 p-6 rounded-lg border border-slate-700">
  <h3 className="text-sm font-semibold mb-3 text-white">
    Dark Mode Preview
  </h3>
  {/* Component to test */}
</div>
```

### Grid Layout (for multiple items)
```tsx
// 2 columns on desktop, 1 on mobile
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <ComponentExample />
  <ComponentExample />
</div>

// 3 columns responsive
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  <ComponentExample />
</div>
```

---

## 🧪 Testing Workflow trên Demo Page

### 1. Visual Inspection
```markdown
□ Open http://localhost:3000/demo
□ Scroll đến component section
□ Check mỗi variant hiển thị đúng
□ Verify colors match design system
□ Check spacing/alignment
□ Look for visual bugs
```

### 2. Interaction Testing
```markdown
□ Hover over interactive elements
□ Click buttons/links
□ Type in inputs
□ Toggle switches
□ Open/close modals
□ Navigate tabs
□ Test keyboard navigation (Tab, Enter, Escape)
```

### 3. Responsive Testing
```markdown
□ Resize browser từ 1920px xuống 375px
□ Check breakpoints:
  - 375px (mobile small)
  - 640px (tablet portrait)
  - 1024px (desktop)
  - 1440px (desktop large)
□ No horizontal scrolling
□ Text readable at all sizes
□ Buttons/tap targets đủ lớn
```

### 4. Dark Mode Testing
```markdown
□ Toggle dark mode (system settings hoặc button)
□ Verify colors invert properly
□ Check text contrast
□ Verify borders visible
□ Check shadows/glows
```

### 5. Browser Compatibility
```markdown
□ Chrome DevTools device emulation
□ Firefox responsive design mode
□ Safari (if on Mac)
□ Edge
□ Actual mobile device (nếu có)
```

### 6. Performance Check
```markdown
□ Open DevTools → Network tab
□ Hard refresh (Ctrl+Shift+R)
□ Check load times
□ Open DevTools → Performance tab
□ Record interaction
□ Verify 60fps animations
□ Open Console → Check for errors/warnings
```

### 7. Accessibility Audit
```markdown
□ DevTools → Lighthouse → Accessibility
□ Aim for score ≥ 90
□ Fix any warnings
□ Test keyboard navigation
□ Test screen reader (optional but recommended)
```

---

## 🔍 Debugging Tips

### Component không hiển thị?
```tsx
// 1. Check import
import { MyComponent } from '@/app/components/MyComponent'; // ✅

// 2. Check component is actually used
<MyComponent /> // Có trong JSX chưa?

// 3. Check console errors
// Open DevTools → Console

// 4. Check TypeScript errors
// Terminal sẽ show errors
```

### Styling không đúng?
```tsx
// 1. Inspect element (Right-click → Inspect)
// 2. Check computed styles
// 3. Verify Tailwind classes compiled
// 4. Check dark mode classes active

// 5. Force rebuild CSS
// Restart dev server: Ctrl+C, then npm run dev
```

### Dark mode không work?
```tsx
// 1. Check .dark class exists on parent
<div className="dark"> {/* Need this */}
  <MyComponent />
</div>

// 2. Check dark: variants in component
className="bg-white dark:bg-slate-900" // Need both

// 3. Check system dark mode in Tailwind config
// next.config.ts should have darkMode: 'class'
```

### Responsive không đúng?
```tsx
// 1. Check breakpoint syntax
className="text-sm md:text-base lg:text-lg" // ✅
className="md text-base" // ❌ Wrong

// 2. Mobile-first approach
className="px-4 md:px-6 lg:px-8" // ✅ Build up from mobile
className="lg:px-8 md:px-6 px-4" // ❌ Order matters

// 3. Use DevTools responsive mode
// Chrome → DevTools → Toggle device toolbar (Ctrl+Shift+M)
```

---

## 📊 Demo Page Best Practices

### DO ✅
- Show ALL variants của component
- Include size variations
- Demonstrate states (hover, active, disabled)
- Add dark mode preview box
- Include real-world usage examples
- Add descriptive labels (h3 headings)
- Use consistent spacing (space-y-8)
- Group related demos together
- Add edge case testing
- Include icons demonstration

### DON'T ❌
- Hide sections behind clicks (keep visible)
- Use random colors (stick to design system)
- Overcrowd one section (split if needed)
- Skip dark mode testing
- Forget mobile responsiveness
- Hard-code dimensions (use Tailwind)
- Nest section quá sâu (max 3 levels)
- Leave console errors
- Skip accessibility attributes
- Use filler/lorem ipsum (use real content)

---

## 🎯 Demo Page Maintenance

### Weekly Tasks
- [ ] Test tất cả components vẫn work
- [ ] Check for console errors
- [ ] Verify dark mode
- [ ] Test responsive trên mobile device thật
- [ ] Update component list nếu có mới

### When Adding New Component
- [ ] Add import statement
- [ ] Create section với template trên
- [ ] Show tất cả variants
- [ ] Add dark mode preview
- [ ] Test thoroughly
- [ ] Commit với message: `feat(demo): add [Component] examples`

### When Updating Component
- [ ] Update demo section tương ứng
- [ ] Verify không break existing demos
- [ ] Add new props/variants nếu có
- [ ] Test regression (components khác vẫn work)

---

## 🚀 Pro Tips

### 1. Keyboard Shortcuts
```
Ctrl + Shift + M    → Toggle device toolbar (Chrome)
Ctrl + Shift + I    → Open DevTools
Ctrl + Shift + C    → Inspect element
F12                 → Open DevTools (all browsers)
Ctrl + L            → Focus address bar
Ctrl + R            → Refresh (Ctrl + Shift + R hard refresh)
```

### 2. Quick Test States
```tsx
// Add temporary buttons to trigger states
const [isDisabled, setIsDisabled] = useState(false);
const [isLoading, setIsLoading] = useState(false);

<div className="flex gap-2 mb-4">
  <Button onClick={() => setIsDisabled(!isDisabled)} size="sm">
    Toggle Disabled
  </Button>
  <Button onClick={() => setIsLoading(!isLoading)} size="sm">
    Toggle Loading
  </Button>
</div>

<MyComponent disabled={isDisabled} loading={isLoading} />
```

### 3. Screenshot for Documentation
```markdown
1. Navigate to component section
2. Ctrl + Shift + P (Chrome)
3. Type "screenshot"
4. Select "Capture node screenshot" or "Capture full size screenshot"
5. Save to docs/ folder
```

### 4. Compare Before/After
```tsx
// Side-by-side comparison
<div className="grid grid-cols-2 gap-6">
  <div>
    <h4 className="mb-3 text-xs font-semibold text-slate-500">Before</h4>
    <OldComponent />
  </div>
  <div>
    <h4 className="mb-3 text-xs font-semibold text-slate-500">After</h4>
    <NewComponent />
  </div>
</div>
```

### 5. Performance Monitoring
```tsx
// Add to top of component
console.time('[ComponentName] render');
// ... component code
console.timeEnd('[ComponentName] render');
// Should be < 16ms for 60fps
```

---

## 📱 Mobile Testing

### iOS Safari (if có device)
```markdown
1. Connect iPhone via USB
2. Open Safari on Mac → Develop → [Your iPhone] → localhost:3000/demo
3. Or type IP address: http://192.168.1.x:3000/demo
```

### Android Chrome
```markdown
1. Enable USB debugging on Android
2. Connect via USB
3. Chrome on PC → chrome://inspect → localhost:3000/demo
4. Or use IP: http://192.168.1.x:3000/demo
```

### Responsive Emulation (Budget option)
```markdown
Chrome DevTools → Device Toolbar → Select device preset
- iPhone SE (375x667)
- iPhone 12 Pro (390x844)
- iPad Air (820x1180)
- Samsung Galaxy S20 (360x800)
```

---

## 🎓 Learning Resources

Khi làm việc với demo page, tham khảo:

- **Tailwind CSS Docs:** https://tailwindcss.com
- **React Docs:** https://react.dev
- **Accessibility Guide:** https://www.w3.org/WAI/WCAG21/quickref/
- **Design System:** `tieuchuan.txt` (project root)
- **Component Examples:** `app/components/` (existing code)

---

**✅ Checklist Summary**

Before deploying ANY component:
- [x] Works perfectly on `/demo` page
- [x] All variants tested
- [x] Dark mode verified
- [x] Mobile responsive
- [x] No console errors
- [x] Accessibility checked

**If demo fails → Fix it before deploy!**

---

**📅 Last Updated:** 13/02/2026  
**📝 Version:** 1.0.0  
**🏢 Vinacons Tech Development Team**
