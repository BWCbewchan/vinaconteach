# 📚 Development Standards - Vinacons Tech

> **Tổng hợp tất cả tiêu chuẩn phát triển cho hệ thống LMS/CRM/Landing Page**

---

## 📖 Tài liệu Tiêu chuẩn

Bộ tài liệu này đảm bảo chất lượng code đồng nhất và quy trình làm việc chuyên nghiệp:

### 🚀 0. Quick Reference (START HERE!)
**File:** [`QUICK_REFERENCE.md`](./QUICK_REFERENCE.md)

Cheat sheet cho developer:
- Copy-paste design tokens
- Component template
- Common patterns
- Quick debugging
- Command reference

📌 **Khi nào đọc:** Khi đang code và cần tham khảo nhanh

---

### 🎨 1. Design System
**File:** [`tieuchuan.txt`](./tieuchuan.txt)

Bộ nhận diện thương hiệu và design tokens:
- Bảng màu chuẩn (Color Palette)
- Typography system
- Spacing & Layout rules
- Shadow & Border radius
- Dark mode specifications
- Component styling guidelines

📌 **Khi nào đọc:** Trước khi thiết kế/code bất kỳ component nào

---

### 🔄 2. Development Workflow  
**File:** [`WORKFLOW.md`](./WORKFLOW.md)

Quy trình phát triển 6 bước:
1. **Design** - Lập kế hoạch component
2. **Develop** - Code component với React/TypeScript
3. **Demo Test** - Test trên `/demo` page
4. **Review** - Code review & quality check
5. **Document** - Viết documentation
6. **Deploy** - Đưa vào production

📌 **Khi nào đọc:** Trước khi bắt đầu một feature mới

---

### ✅ 3. Component Checklist
**File:** [`COMPONENT_CHECKLIST.md`](./COMPONENT_CHECKLIST.md)

Checklist chi tiết cho mỗi component:
- Pre-development planning
- Code structure requirements
- TypeScript standards
- Styling guidelines
- Dark mode support
- Responsive design
- Accessibility (A11y)
- Testing on /demo page
- Documentation requirements
- Deployment checklist

📌 **Khi nào dùng:** Trong quá trình phát triển component, check từng mục một

---

### 🧪 4. Demo Page Guide
**File:** [`DEMO_PAGE_GUIDE.md`](./DEMO_PAGE_GUIDE.md)

Hướng dẫn sử dụng trang `/demo`:
- Mục đích của demo page
- Cách thêm component mới
- Template demo section
- Testing workflow
- Debugging tips
- Best practices

📌 **Khi nào dùng:** Khi thêm/test component trên `/demo` page

---

## 🎯 Nguyên tắc Vàng

### ⚠️ **"No Component in Production Without Demo Testing"**

```mermaid
graph LR
    A[Design] --> B[Code]
    B --> C[Add to /demo]
    C --> D{Test Pass?}
    D -->|No| B
    D -->|Yes| E[Code Review]
    E --> F[Deploy]
    
    style C fill:#ffd700
    style D fill:#ff6b6b
    style F fill:#51cf66
```

### 📋 Quick Checklist

Trước khi deploy bất kỳ component nào:
- [ ] ✅ Đọc [`tieuchuan.txt`](./tieuchuan.txt) - tuân thủ design system
- [ ] ✅ Follow [`WORKFLOW.md`](./WORKFLOW.md) - quy trình 6 bước
- [ ] ✅ Check [`COMPONENT_CHECKLIST.md`](./COMPONENT_CHECKLIST.md) - đánh dấu tất cả
- [ ] ✅ Test trên `/demo` page - theo [`DEMO_PAGE_GUIDE.md`](./DEMO_PAGE_GUIDE.md)
- [ ] ✅ TypeScript build success
- [ ] ✅ ESLint no errors
- [ ] ✅ Dark mode works
- [ ] ✅ Mobile responsive
- [ ] ✅ Accessibility score ≥ 90
- [ ] ✅ Code reviewed

---

## 🏗️ Kiến trúc Project

```
vinaconcll/
├── 📄 tieuchuan.txt              # Design System specs
├── 📄 WORKFLOW.md                 # Development workflow
├── 📄 COMPONENT_CHECKLIST.md      # Component checklist
├── 📄 DEMO_PAGE_GUIDE.md          # Demo page guide
├── 📄 STANDARDS.md                # File này - tổng hợp
│
├── app/
│   ├── components/               # 🧩 UI Components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   └── [20+ components]
│   │
│   ├── demo/                     # 🧪 Testing & Showcase page
│   │   └── page.tsx              # http://localhost:3000/demo
│   │
│   ├── globals.css               # 🎨 Global styles & CSS variables
│   ├── layout.tsx                # Layout wrapper
│   └── page.tsx                  # Homepage
│
├── lib/
│   └── utils.ts                  # Utility functions (cn, etc.)
│
├── public/                       # Static assets
├── sample/                       # Design samples/references
│
└── [Config files]
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.ts
    ├── next.config.ts
    └── eslint.config.mjs
```

---

## 🚀 Quick Start Guide

### Cho Developer Mới

```bash
# 1. Clone & Install
git clone [repo-url]
cd vinaconcll
npm install

# 2. Đọc tài liệu (theo thứ tự)
# - tieuchuan.txt (Design System)
# - WORKFLOW.md (Development process)
# - COMPONENT_CHECKLIST.md (Component standards)
# - DEMO_PAGE_GUIDE.md (Demo page usage)

# 3. Start dev server
npm run dev

# 4. Xem demo page
# Browser: http://localhost:3000/demo

# 5. Tạo component mới (theo WORKFLOW.md)
# - app/components/MyComponent.tsx
# - Add to app/demo/page.tsx
# - Test thoroughly
# - Commit & Push
```

### Cho Project Lead

```bash
# Review checklist khi nhận PR:
□ Component có trong /demo page
□ Tất cả variants được test
□ Dark mode screenshot attached
□ Mobile responsive verified
□ TypeScript build successful
□ ESLint passed
□ Accessibility check passed
□ Code follows standards
□ Documentation complete
```

---

## 📐 Design System Quick Reference

### Colors
```css
/* Brand Colors */
--color-primary: #1152D4         /* Primary Blue */
--color-primary-hover: #0E44B0   /* Hover state */
--color-accent: #00A8E8          /* Cyan accent */

/* System Labels */
--label-lms: #27AE60             /* LMS Green */
--label-crm: #F2994A             /* CRM Orange */
--label-landing: #9B51E0         /* Landing Purple */

/* Status Colors */
--status-success: #27AE60        /* Success */
--status-warning: #F2C94C        /* Warning */
--status-danger: #EB5757         /* Danger */
--status-draft: #64748B          /* Draft/Disabled */

/* Neutral Colors */
--bg-main: #F6F6F8               /* Background */
--text-main: #1E293B             /* Text primary */
--text-muted: #64748B            /* Text secondary */
--border-color: #E2E8F0          /* Borders */
```

### Typography
```css
--font-family: 'Space Grotesk', system-ui, sans-serif;
```

### Shadows
```css
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05)
--shadow-md: 0 4px 6px rgba(0,0,0,0.07)
--shadow-lg: 0 10px 15px rgba(0,0,0,0.1)
--shadow-xl: 0 20px 25px rgba(0,0,0,0.15)
```

### Border Radius
```css
--radius: 0.25rem      /* 4px */
--radius-lg: 0.5rem    /* 8px */
--radius-xl: 0.75rem   /* 12px */
--radius-2xl: 1rem     /* 16px */
```

### Spacing Scale (4px base)
```
0  → 0px
1  → 4px
2  → 8px
3  → 12px
4  → 16px
6  → 24px
8  → 32px
12 → 48px
16 → 64px
```

---

## 🧩 Component Template

```tsx
"use client";

import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

export interface MyComponentProps {
  /** Component variant */
  variant?: 'default' | 'primary' | 'outline';
  
  /** Component size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom className */
  className?: string;
  
  /** Children content */
  children: React.ReactNode;
}

/**
 * MyComponent description
 * 
 * @example
 * ```tsx
 * <MyComponent variant="primary" size="lg">
 *   Content here
 * </MyComponent>
 * ```
 */
export const MyComponent = forwardRef<HTMLDivElement, MyComponentProps>(
  ({ variant = 'default', size = 'md', disabled, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          // Base styles
          "inline-flex items-center justify-center",
          "font-semibold rounded-lg transition-all duration-200",
          
          // Variants
          variant === 'primary' && "bg-primary text-white hover:bg-primary-hover",
          variant === 'outline' && "border-2 border-primary text-primary hover:bg-primary/10",
          
          // Sizes
          size === 'sm' && "text-sm px-3 py-1.5",
          size === 'md' && "text-base px-4 py-2",
          size === 'lg' && "text-lg px-6 py-3",
          
          // States
          disabled && "opacity-50 cursor-not-allowed pointer-events-none",
          
          // Dark mode
          "dark:border-slate-700",
          
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

MyComponent.displayName = 'MyComponent';
```

---

## 🎯 Coding Standards

### TypeScript
```tsx
// ✅ GOOD
interface ButtonProps {
  variant?: 'primary' | 'outline';
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({ variant, onClick }) => {
  // ...
}

// ❌ BAD
const Button = ({ variant, onClick }) => {  // No types
  // ...
}
```

### Styling
```tsx
// ✅ GOOD - Tailwind + CSS variables
<button className="bg-primary hover:bg-primary-hover px-4 py-2">
  Click
</button>

// ❌ BAD - Inline styles
<button style={{ backgroundColor: '#1152D4', padding: '8px 16px' }}>
  Click
</button>
```

### Dark Mode
```tsx
// ✅ GOOD - Support both modes
<div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
  Content
</div>

// ❌ BAD - Light mode only
<div className="bg-white text-black">
  Content
</div>
```

### Accessibility
```tsx
// ✅ GOOD
<button 
  aria-label="Close dialog"
  aria-pressed={isActive}
  onClick={handleClick}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
>
  <Icon />
</button>

// ❌ BAD
<div onClick={handleClick}>  // Not semantic, no keyboard support
  <Icon />
</div>
```

---

## 🔍 Testing Checklist

### Pre-commit
```bash
□ npm run type-check     # TypeScript errors
□ npm run lint           # ESLint errors  
□ npm run build          # Build success
□ Test on /demo page     # Visual/functional test
```

### Pre-deploy
```bash
□ All variants tested
□ Dark mode verified
□ Mobile responsive (375px, 768px, 1440px)
□ Browser tested (Chrome, Firefox, Safari)
□ Lighthouse score ≥ 90
□ No console errors
□ Code reviewed
□ Documentation complete
```

---

## 📚 Resources

### Internal Docs
- [`QUICK_REFERENCE.md`](./QUICK_REFERENCE.md) - Quick cheat sheet (⚡ START HERE)
- [`tieuchuan.txt`](./tieuchuan.txt) - Design System
- [`WORKFLOW.md`](./WORKFLOW.md) - Development Process
- [`COMPONENT_CHECKLIST.md`](./COMPONENT_CHECKLIST.md) - Component Standards
- [`DEMO_PAGE_GUIDE.md`](./DEMO_PAGE_GUIDE.md) - Demo Page Usage

### External Resources
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

### Demo Page
- **Dev:** http://localhost:3000/demo
- **Staging:** https://staging.vinacons.tech/demo
- **Production:** https://vinacons.tech/demo

---

## 🤝 Contributing

### Git Workflow
```bash
# 1. Create feature branch
git checkout -b feature/add-component-name

# 2. Make changes
# - Follow WORKFLOW.md
# - Use COMPONENT_CHECKLIST.md
# - Test on /demo

# 3. Commit (Conventional Commits)
git commit -m "feat(components): add MyComponent

- Add MyComponent with primary/outline variants
- Support responsive design and dark mode
- Add comprehensive demo section
- Tested on Chrome, Firefox, Safari

Closes #123"

# 4. Push and create PR
git push origin feature/add-component-name

# 5. Request review
# - Include /demo screenshots
# - Note any breaking changes
# - Link related issues
```

### PR Review Checklist
```markdown
Reviewer checklist:
- [ ] Code follows standards
- [ ] Component in /demo page
- [ ] TypeScript build success
- [ ] Dark mode works
- [ ] Mobile responsive
- [ ] Accessibility checked
- [ ] No console errors
- [ ] Documentation complete

Status: [ ] APPROVED  [ ] NEEDS CHANGES

Comments:
_______________________
```

---

## 🎓 Training Path

### Week 1: Onboarding
- [ ] Read [`tieuchuan.txt`](./tieuchuan.txt)
- [ ] Read [`WORKFLOW.md`](./WORKFLOW.md)
- [ ] Explore `/demo` page
- [ ] Study existing components code

### Week 2: First Component
- [ ] Pick simple component to rebuild
- [ ] Follow [`COMPONENT_CHECKLIST.md`](./COMPONENT_CHECKLIST.md)
- [ ] Add to `/demo` page
- [ ] Submit for review

### Week 3: Complex Component
- [ ] Build component with multiple variants
- [ ] Add interactive states
- [ ] Handle edge cases
- [ ] Write documentation

### Week 4+: Independent
- [ ] Create components independently
- [ ] Review others' PRs
- [ ] Contribute to standards docs
- [ ] Mentor new developers

---

## 📊 Quality Metrics

### Component must meet:
- ✅ TypeScript strict mode: 100%
- ✅ ESLint errors: 0
- ✅ Accessibility score: ≥ 90
- ✅ Test coverage: All variants tested on /demo
- ✅ Dark mode support: 100%
- ✅ Mobile responsive: 100%
- ✅ Browser compatibility: Chrome, Firefox, Safari, Edge
- ✅ Build success: No errors
- ✅ Documentation: Complete

---

## 🆘 Getting Help

### Stuck on something?

1. **Check Documentation**
   - This file (STANDARDS.md)
   - Specific guides (WORKFLOW, CHECKLIST, DEMO_PAGE_GUIDE)
   - Design system (tieuchuan.txt)

2. **Look at Examples**
   - Existing components in `app/components/`
   - Demo page implementations
   - Similar components

3. **Debug**
   - Console for errors
   - TypeScript error messages
   - ESLint warnings
   - Browser DevTools

4. **Ask Team**
   - Slack/Discord channel
   - Code review comments
   - Team meetings
   - Tech lead 1-on-1

---

## 🔄 Document Updates

This document and related standards are living documents. Update them when:
- New standards are established
- Processes change
- Best practices evolve
- Tools are added/changed

Latest updates:
- **v1.0.0** (2026-02-13): Initial comprehensive standards documentation

---

**📅 Last Updated:** 13/02/2026  
**📝 Version:** 1.0.0  
**👥 Maintained by:** Vinacons Tech Development Team  
**📧 Questions:** tech-team@vinacons.tech

---

<div align="center">

**🎯 Remember: Quality over Speed. Standards ensure Excellence.**

Made with ❤️ by Vinacons Tech Team

</div>
