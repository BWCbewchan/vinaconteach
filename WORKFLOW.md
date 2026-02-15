# 🔄 Workflow Phát Triển Component - Vinacons Tech

> **Quy trình chuẩn từ thiết kế đến triển khai component cho hệ thống LMS/CRM/Landing Page**

---

## 📋 Tổng quan

Tài liệu này mô tả quy trình phát triển component từ A-Z, đảm bảo chất lượng code và trải nghiệm người dùng trước khi đưa vào production.

### Nguyên tắc vàng:
> **"Không component nào được đưa vào production mà chưa qua trang /demo"**

---

## 🎯 Quy trình 6 bước

```
[1. Design] → [2. Develop] → [3. Demo Test] → [4. Review] → [5. Document] → [6. Deploy]
```

---

## 1️⃣ Phase 1: Thiết kế Component

### 1.1 Xác định yêu cầu
- [ ] Component cần giải quyết vấn đề gì?
- [ ] Có component tương tự trong hệ thống chưa?
- [ ] Props và API cần thiết là gì?
- [ ] Có cần variants (size, color, state) không?

### 1.2 Tham chiếu Design System
**File:** [`tieuchuan.txt`](./tieuchuan.txt)

Đảm bảo component tuân thủ:
- ✅ Bộ màu chuẩn (Primary: `#1152D4`, Status colors: Success/Warning/Danger)
- ✅ Typography (`Space Grotesk` font)
- ✅ Shadows (`--shadow-sm`, `--shadow-md`, `--shadow-lg`)
- ✅ Border radius (`--radius`, `--radius-lg`, `--radius-xl`)
- ✅ Spacing scale (4px base unit)
- ✅ Dark mode support

### 1.3 Sketching & Mockup (Optional)
- Vẽ wireframe nếu component phức tạp
- Xác định states: default, hover, active, disabled, loading, error

---

## 2️⃣ Phase 2: Phát triển Component

### 2.1 Tạo file Component
**Location:** `app/components/[ComponentName].tsx`

**Template cơ bản:**
```tsx
"use client";

import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

export interface [ComponentName]Props {
  // Props definition
  variant?: 'default' | 'primary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export const [ComponentName] = forwardRef<HTMLElement, [ComponentName]Props>(
  ({ variant = 'default', size = 'md', disabled, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          // Base styles
          "transition-all duration-200",
          // Variant styles
          variant === 'primary' && "bg-primary text-white",
          variant === 'outline' && "border-2 border-primary",
          // Size styles
          size === 'sm' && "text-sm px-3 py-1.5",
          size === 'md' && "text-base px-4 py-2",
          size === 'lg' && "text-lg px-6 py-3",
          // State styles
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

[ComponentName].displayName = '[ComponentName]';
```

### 2.2 Checklist Kỹ thuật
- [ ] Sử dụng TypeScript với type đầy đủ
- [ ] Props interface được export
- [ ] Support `className` để override styles
- [ ] Forward refs cho accessibility
- [ ] Support dark mode (`dark:` variants)
- [ ] Responsive design (mobile-first)
- [ ] Accessibility attributes (aria-*, role)
- [ ] Keyboard navigation (nếu interactive)

### 2.3 Tuân thủ Coding Standards
```tsx
// ✅ ĐÚNG
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ ... }) => {
  return <button className={cn("btn", className)} {...props} />;
});

// ❌ SAI
export default function Button({ ... }) {
  return <button style={{ color: "blue" }} />; // Không hard-code style
}
```

---

## 3️⃣ Phase 3: Test trên trang /demo

### 3.1 Import Component vào Demo
**File:** `app/demo/page.tsx`

```tsx
import { [ComponentName] } from '@/app/components/[ComponentName]';
```

### 3.2 Tạo Demo Section
Thêm section mới vào demo page:

```tsx
{/* ========== [ComponentName] Demo ========== */}
<Card className="p-6">
  <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
    [ComponentName] Component
  </h2>
  
  <div className="space-y-6">
    {/* Default State */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600">Default</h3>
      <[ComponentName]>Default Content</[ComponentName]>
    </div>

    {/* Variants */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600">Variants</h3>
      <div className="flex gap-3 flex-wrap">
        <[ComponentName] variant="primary">Primary</[ComponentName]>
        <[ComponentName] variant="outline">Outline</[ComponentName]>
        <[ComponentName] variant="ghost">Ghost</[ComponentName]>
      </div>
    </div>

    {/* Sizes */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600">Sizes</h3>
      <div className="flex gap-3 items-center flex-wrap">
        <[ComponentName] size="sm">Small</[ComponentName]>
        <[ComponentName] size="md">Medium</[ComponentName]>
        <[ComponentName] size="lg">Large</[ComponentName]>
      </div>
    </div>

    {/* States */}
    <div>
      <h3 className="text-sm font-semibold mb-3 text-slate-600">States</h3>
      <div className="flex gap-3 flex-wrap">
        <[ComponentName]>Normal</[ComponentName]>
        <[ComponentName] disabled>Disabled</[ComponentName]>
        <[ComponentName] loading>Loading</[ComponentName]>
      </div>
    </div>

    {/* Dark Mode Preview */}
    <div className="dark bg-slate-900 p-4 rounded-lg">
      <h3 className="text-sm font-semibold mb-3 text-white">Dark Mode</h3>
      <[ComponentName]>Dark Mode Test</[ComponentName]>
    </div>
  </div>
</Card>
```

### 3.3 Checklist Testing trên /demo
Truy cập: `http://localhost:3000/demo`

**Visual Testing:**
- [ ] Component hiển thị đúng ở mọi variants
- [ ] Responsive trên mobile (375px), tablet (768px), desktop (1440px)
- [ ] Dark mode hoạt động tốt
- [ ] Không bị overflow/layout shift
- [ ] Icons/Images load đầy đủ
- [ ] Typography đúng scale (Inter/Space Grotesk)

**Interaction Testing:**
- [ ] Hover states hoạt động mượt mà
- [ ] Click/Tap events trigger đúng
- [ ] Focus states rõ ràng (keyboard navigation)
- [ ] Disabled states không tương tác được
- [ ] Loading states hiển thị đúng

**Browser Testing:**
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

**Performance:**
- [ ] Không có console errors/warnings
- [ ] Animation mượt mà (60fps)
- [ ] Không block render của components khác

---

## 4️⃣ Phase 4: Code Review

### 4.1 Self Review
Trước khi commit, tự kiểm tra:

```bash
# Check TypeScript errors
npm run type-check

# Check ESLint
npm run lint

# Format code
npm run format
```

### 4.2 Review Checklist
- [ ] Code dễ đọc, có comments cho logic phức tạp
- [ ] Không có magic numbers (dùng CSS variables)
- [ ] PropTypes đầy đủ và chính xác
- [ ] No console.log() còn sót lại
- [ ] Follows naming conventions (camelCase, PascalCase)
- [ ] File size hợp lý (< 300 lines, nếu lớn hơn cần split)

### 4.3 Accessibility Audit
```tsx
// ✅ Accessible Component Example
<button
  aria-label="Close dialog"
  aria-pressed={isActive}
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
>
  {children}
</button>
```

**WCAG 2.1 Checklist:**
- [ ] Color contrast ratio ≥ 4.5:1 (text)
- [ ] Color contrast ratio ≥ 3:1 (large text)
- [ ] Keyboard navigable
- [ ] Screen reader friendly
- [ ] Focus indicators visible

---

## 5️⃣ Phase 5: Documentation

### 5.1 Component JSDoc
Thêm documentation ngay trên component:

```tsx
/**
 * Button component với nhiều variants và sizes
 * 
 * @example
 * ```tsx
 * <Button variant="primary" size="lg" onClick={handleClick}>
 *   Click me
 * </Button>
 * ```
 * 
 * @see Design System: tieuchuan.txt
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(...)
```

### 5.2 Props Documentation
```tsx
export interface ButtonProps {
  /** Kiểu hiển thị của button */
  variant?: 'default' | 'primary' | 'outline' | 'danger';
  
  /** Kích thước button */
  size?: 'sm' | 'md' | 'lg';
  
  /** Vô hiệu hóa button */
  disabled?: boolean;
  
  /** Hiển thị loading state */
  loading?: boolean;
  
  /** Icon hiển thị bên trái */
  leftIcon?: React.ReactNode;
  
  /** Icon hiển thị bên phải */
  rightIcon?: React.ReactNode;
  
  /** Custom className */
  className?: string;
  
  /** Nội dung bên trong button */
  children: React.ReactNode;
  
  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
```

### 5.3 Update Component List
Thêm vào documentation (nếu cần):
- README.md
- Storybook (nếu có)
- Component catalog

---

## 6️⃣ Phase 6: Deploy to Production

### 6.1 Final Checks
```bash
# Build production
npm run build

# Test production build locally
npm run start

# Verify no build errors
```

### 6.2 Git Workflow
```bash
# Create feature branch
git checkout -b feature/add-[component-name]

# Add changes
git add app/components/[ComponentName].tsx
git add app/demo/page.tsx

# Commit with conventional commits
git commit -m "feat(components): add [ComponentName] component

- Add [ComponentName] with variants: default, primary, outline
- Support responsive design and dark mode
- Add demo section in /demo page
- Tested on Chrome, Firefox, Safari

Closes #123"

# Push and create PR
git push origin feature/add-[component-name]
```

### 6.3 Deployment Checklist
- [ ] All tests pass
- [ ] Build successful
- [ ] No console errors in production
- [ ] Demo page still works
- [ ] Lighthouse score > 90 (Performance, Accessibility)

### 6.4 Post-Deploy Monitoring
- [ ] Verify component on production URL
- [ ] Check analytics for error spikes
- [ ] Monitor user feedback

---

## 🚀 Quick Reference Commands

```bash
# Start dev server
npm run dev

# Access demo page
# URL: http://localhost:3000/demo

# Type check
npm run type-check

# Lint
npm run lint

# Build
npm run build

# Start production
npm run start
```

---

## 📁 File Structure Reference

```
app/
├── components/
│   ├── Button.tsx          # ✅ Component chính
│   ├── Card.tsx
│   ├── Input.tsx
│   └── [NewComponent].tsx  # 👈 Component mới
├── demo/
│   └── page.tsx            # 🧪 Demo & Testing page
├── layout.tsx
└── globals.css             # 🎨 Design tokens

tieuchuan.txt               # 📐 Design System specs
WORKFLOW.md                 # 📋 File này
COMPONENT_CHECKLIST.md      # ✅ Checklist chi tiết
```

---

## 🎨 Design System Integration

**Always reference:** [`tieuchuan.txt`](./tieuchuan.txt)

### Color Usage
```tsx
// ✅ Use CSS variables
className="bg-primary text-white"           // Brand color
className="bg-status-success"               // Success state
className="bg-label-lms"                    // LMS module

// ❌ Don't hard-code
style={{ backgroundColor: '#1152D4' }}      // Bad practice
```

### Spacing
```tsx
// ✅ Use Tailwind spacing scale (4px base)
className="px-4 py-2"      // 16px, 8px
className="gap-3"          // 12px
className="mb-6"           // 24px

// ❌ Random values
className="px-[13px]"      // Inconsistent
```

### Shadows
```tsx
// ✅ Use design system shadows
className="shadow-md"      // var(--shadow-md)
className="shadow-lg"      // var(--shadow-lg)

// ❌ Custom shadows
className="shadow-[0_10px_50px_rgba(0,0,0,0.3)]"  // Not in design system
```

---

## 🔥 Common Pitfalls

### ❌ Pitfall 1: Skip demo testing
```tsx
// BAD: Deploy directly to production
git commit -m "add new button"
git push
```

### ✅ Solution: Always test in /demo first
```tsx
// GOOD: Test thoroughly
1. Add to demo page
2. Test all variants
3. Test responsive
4. Then deploy
```

---

### ❌ Pitfall 2: Hard-code styles
```tsx
// BAD
<button style={{ color: 'blue', padding: '10px' }}>
  Click me
</button>
```

### ✅ Solution: Use Tailwind + CSS Variables
```tsx
// GOOD
<button className="text-primary px-4 py-2 hover:bg-primary/10">
  Click me
</button>
```

---

### ❌ Pitfall 3: No TypeScript types
```tsx
// BAD
export const Button = ({ variant, onClick, children }) => {
  // ...
}
```

### ✅ Solution: Full TypeScript
```tsx
// GOOD
export interface ButtonProps {
  variant?: 'primary' | 'outline';
  onClick?: () => void;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant, onClick, children }) => {
  // ...
}
```

---

### ❌ Pitfall 4: Forget dark mode
```tsx
// BAD: Only light mode colors
<div className="bg-white text-black">
  Content
</div>
```

### ✅ Solution: Always add dark variants
```tsx
// GOOD: Both modes
<div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
  Content
</div>
```

---

## 📊 Success Metrics

Component được coi là **production-ready** khi:

- ✅ Hiển thị đúng trên /demo page
- ✅ Pass tất cả test cases
- ✅ Lighthouse Accessibility score ≥ 90
- ✅ No TypeScript/ESLint errors
- ✅ Dark mode functional
- ✅ Mobile responsive
- ✅ Documentation complete
- ✅ Code review approved

---

## 🆘 Need Help?

**Resources:**
- 📐 Design System: [`tieuchuan.txt`](./tieuchuan.txt)
- 🧪 Testing Page: `http://localhost:3000/demo`
- 📚 Component Examples: `app/components/`
- 🎨 Tailwind Docs: https://tailwindcss.com
- ♿ A11y Guidelines: https://www.w3.org/WAI/WCAG21/quickref/

**Questions?**
- Check existing components for patterns
- Review design system specs
- Test on /demo page first
- Ask team lead if stuck

---

**✅ Last Updated:** 13/02/2026  
**📝 Version:** 1.0.0  
**👥 Owner:** Vinacons Tech Development Team
