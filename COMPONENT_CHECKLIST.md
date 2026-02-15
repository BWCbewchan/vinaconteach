# ✅ Component Development Checklist

> **Sử dụng checklist này cho mỗi component mới trước khi deploy**

---

## 📝 Pre-Development

```markdown
Component Name: _______________________
Developer: _____________________________
Start Date: ____________________________
Target Date: ___________________________
```

### Planning
- [ ] Đã review `tieuchuan.txt` (Design System specs)
- [ ] Đã check component tương tự có sẵn chưa
- [ ] Đã define rõ Props interface
- [ ] Đã sketching layout/variants (nếu phức tạp)
- [ ] Đã xác định states cần support: 
  - [ ] Default
  - [ ] Hover
  - [ ] Active
  - [ ] Disabled
  - [ ] Loading
  - [ ] Error

---

## 💻 Development Phase

### Code Structure
- [ ] File đặt đúng location: `app/components/[ComponentName].tsx`
- [ ] Sử dụng TypeScript với strict mode
- [ ] Export interface Props
- [ ] Component name dùng PascalCase
- [ ] Props dùng camelCase

### TypeScript
```tsx
// Checklist items:
- [ ] Interface Props đầy đủ và chính xác
- [ ] Mọi prop có type annotation
- [ ] No `any` type (trừ trường hợp đặc biệt)
- [ ] Generic types sử dụng đúng
- [ ] Return type được infer hoặc declare
```

### React Best Practices
- [ ] Sử dụng `forwardRef` cho ref forwarding
- [ ] Set `displayName` cho component
- [ ] Destructure props với default values
- [ ] Spread remaining props (`...props`)
- [ ] No inline function definitions (nếu phức tạp)
- [ ] Proper key usage trong lists
- [ ] Dependencies array đúng trong useEffect

### Styling
- [ ] Sử dụng Tailwind classes (không inline styles)
- [ ] Dùng `cn()` utility để merge classes
- [ ] Support `className` prop override
- [ ] Tuân thủ color palette từ design system:
  - [ ] Primary: `#1152D4`
  - [ ] Status colors: Success/Warning/Danger
  - [ ] Neutral colors: Text/Border
- [ ] Sử dụng spacing scale (4px base: px-2, px-4, px-6...)
- [ ] Sử dụng shadow scale từ design system
- [ ] Border radius đúng chuẩn (`--radius`, `--radius-lg`, `--radius-xl`)

### Dark Mode
- [ ] Có dark mode variants cho tất cả colors
  ```tsx
  // Example:
  className="bg-white dark:bg-slate-900"
  className="text-slate-900 dark:text-white"
  className="border-slate-200 dark:border-slate-700"
  ```
- [ ] Test dark mode visual trên /demo
- [ ] Hover states work trong dark mode
- [ ] Focus states visible trong dark mode

### Responsive Design
- [ ] Mobile-first approach (base = mobile)
- [ ] Breakpoints:
  - [ ] Mobile (default, < 640px)
  - [ ] Tablet (`sm:`, ≥ 640px)
  - [ ] Desktop (`lg:`, ≥ 1024px)
  - [ ] Wide (`xl:`, ≥ 1280px)
- [ ] Text size responsive
- [ ] Padding/Margin responsive
- [ ] Hidden/Show elements điều chỉnh theo screen

### Accessibility (A11y)
- [ ] Semantic HTML (button, nav, header, main, etc)
- [ ] ARIA labels where needed:
  ```tsx
  - [ ] aria-label
  - [ ] aria-labelledby
  - [ ] aria-describedby
  - [ ] aria-pressed / aria-checked
  - [ ] aria-expanded
  - [ ] aria-hidden
  ```
- [ ] Role attributes đúng
- [ ] Keyboard navigation:
  - [ ] Tab order logical
  - [ ] Enter/Space trigger actions
  - [ ] Escape closes modals/dropdowns
  - [ ] Arrow keys navigate (nếu applicable)
- [ ] Focus indicators visible:
  ```tsx
  className="focus:outline-none focus:ring-2 focus:ring-primary"
  ```
- [ ] Color contrast ≥ 4.5:1 (text)
- [ ] Color contrast ≥ 3:1 (large text, icons)
- [ ] No color-only information
- [ ] Touch targets ≥ 44x44px (mobile)

### Performance
- [ ] No unnecessary re-renders
- [ ] Proper memo/useMemo/useCallback usage (nếu cần)
- [ ] Lazy load images/icons (nếu cần)
- [ ] No blocking operations
- [ ] Bundle size hợp lý

---

## 🧪 Testing on /demo Page

### Add to Demo Page
- [ ] Import component vào `app/demo/page.tsx`
- [ ] Tạo Card section cho component
- [ ] Add heading với component name
- [ ] Show tất cả variants
- [ ] Show tất cả sizes
- [ ] Show tất cả states

### Visual Testing
**URL:** `http://localhost:3000/demo`

#### Desktop (1440px)
- [ ] Layout đúng
- [ ] Spacing đúng
- [ ] Typography scale đúng
- [ ] Colors render đúng
- [ ] Icons align đúng

#### Tablet (768px)
- [ ] Responsive layout
- [ ] No horizontal scroll
- [ ] Touch targets đủ lớn
- [ ] Text readable

#### Mobile (375px)
- [ ] Fit trong viewport
- [ ] Stack layout hợp lý
- [ ] No text overflow
- [ ] Buttons đủ lớn tap

#### Dark Mode
- [ ] Toggle dark mode hoạt động
- [ ] Colors invert đúng
- [ ] Shadows visible
- [ ] Text contrast đủ

### Interaction Testing
- [ ] Hover states:
  ```
  - [ ] Smooth transition (duration-200)
  - [ ] Color change visible
  - [ ] Cursor pointer (nếu clickable)
  ```
- [ ] Click/Tap:
  ```
  - [ ] Event handler fire đúng
  - [ ] Active state hiển thị
  - [ ] Ripple/feedback visible
  ```
- [ ] Focus:
  ```
  - [ ] Tab navigation works
  - [ ] Focus ring visible
  - [ ] Focus trap (nếu modal)
  ```
- [ ] Disabled state:
  ```
  - [ ] Cannot interact
  - [ ] Cursor not-allowed
  - [ ] Opacity reduced
  - [ ] No hover effect
  ```
- [ ] Loading state:
  ```
  - [ ] Spinner/skeleton shows
  - [ ] Cannot interact while loading
  - [ ] Smooth transition
  ```

### Browser Testing
Test trên /demo page:
- [ ] Chrome (latest)
  - [ ] Desktop
  - [ ] Mobile DevTools
- [ ] Firefox (latest)
- [ ] Safari (latest)
  - [ ] macOS
  - [ ] iOS (nếu có device)
- [ ] Edge (latest)

### Console Check
Mở DevTools khi test /demo:
- [ ] No JavaScript errors
- [ ] No React warnings
- [ ] No TypeScript errors
- [ ] No accessibility warnings
- [ ] No 404s (images/fonts)

### Performance Check
DevTools → Lighthouse trên /demo page:
- [ ] Performance score ≥ 90
- [ ] Accessibility score ≥ 90
- [ ] Best Practices score ≥ 90
- [ ] No layout shifts (CLS ≈ 0)
- [ ] Fast paint times

---

## 📖 Documentation

### Code Comments
- [ ] JSDoc cho component chính
- [ ] Example usage trong JSDoc
- [ ] Complex logic có comments
- [ ] Props interface có descriptions

Example:
```tsx
/**
 * Badge component hiển thị status/label
 * 
 * @example
 * ```tsx
 * <Badge variant="success">Active</Badge>
 * <Badge variant="warning" size="sm">Pending</Badge>
 * ```
 */
export const Badge = ...
```

### Props Documentation
- [ ] Mỗi prop có JSDoc comment
- [ ] Type definition rõ ràng
- [ ] Default value được note
- [ ] Required props được mark

Example:
```tsx
export interface BadgeProps {
  /** Variant hiển thị */
  variant?: 'default' | 'success' | 'warning' | 'danger';
  
  /** Kích thước badge */
  size?: 'sm' | 'md' | 'lg';
  
  /** Nội dung hiển thị (required) */
  children: React.ReactNode;
  
  /** Custom className để override */
  className?: string;
}
```

---

## 🔍 Code Review

### Self Review
Trước khi commit:
```bash
# Type check
- [ ] `npm run type-check` - no errors

# Lint
- [ ] `npm run lint` - no errors

# Format
- [ ] Code formatted (Prettier)

# Build
- [ ] `npm run build` - successful
```

### Code Quality
- [ ] No `console.log()` còn sót
- [ ] No commented code blocks
- [ ] No TODO comments (hoặc documented)
- [ ] No magic numbers (use constants)
- [ ] DRY principle (no duplicate code)
- [ ] SOLID principles
- [ ] File size < 300 lines (nếu lớn hơn, consider split)

### Naming Conventions
- [ ] Component: PascalCase (`Button`, `CardHeader`)
- [ ] Props: camelCase (`onClick`, `isDisabled`)
- [ ] CSS classes: kebab-case hoặc Tailwind
- [ ] Files: PascalCase (`Button.tsx`, `Card.tsx`)
- [ ] Variables: camelCase (`currentPage`, `itemCount`)
- [ ] Constants: UPPER_SNAKE_CASE (`MAX_ITEMS`, `API_URL`)

### Git Best Practices
- [ ] Branch naming: `feature/add-[component-name]`
- [ ] Commit message: Conventional Commits format
  ```
  feat(components): add Badge component
  fix(components): resolve Button hover state
  docs(components): update Card props documentation
  ```
- [ ] Atomic commits (one feature per commit)
- [ ] Clean git history

---

## 🚀 Pre-Deploy Checklist

### Final Verification
- [ ] All tests passed trên /demo
- [ ] TypeScript build successful
- [ ] ESLint no errors
- [ ] Demo page still loads correctly
- [ ] No breaking changes to existing components
- [ ] Production build works:
  ```bash
  npm run build
  npm run start
  # Test on http://localhost:3000
  ```

### Files to Commit
```bash
- [ ] app/components/[ComponentName].tsx    # Component mới
- [ ] app/demo/page.tsx                      # Demo updates
- [ ] (Optional) lib/utils.ts                # Helper functions
- [ ] (Optional) globals.css                 # CSS updates
```

### Pull Request Checklist
- [ ] PR title descriptive: "feat: add Badge component with variants"
- [ ] PR description includes:
  - [ ] What: Component tên gì
  - [ ] Why: Giải quyết vấn đề gì
  - [ ] How: Approach như thế nào
  - [ ] Screenshots from /demo page
  - [ ] Testing notes
- [ ] Link related issues (Closes #123)
- [ ] Request reviewers
- [ ] No merge conflicts

---

## 📊 Deployment

### Pre-Production
- [ ] Merged to main branch
- [ ] CI/CD pipeline passed
- [ ] Staging environment tested
- [ ] Demo page works on staging

### Production Deploy
- [ ] Deployment successful
- [ ] Verify component on production URL
- [ ] Check analytics (no error spikes)
- [ ] Monitor performance metrics

### Post-Deploy
- [ ] Component functional on prod
- [ ] No console errors
- [ ] User feedback monitored
- [ ] Document any issues found

---

## ✅ Sign-off

```markdown
Developer: _________________________ Date: __________
Code Reviewer: ____________________ Date: __________
QA Tester: ________________________ Date: __________
Tech Lead: ________________________ Date: __________

Status: [ ] APPROVED  [ ] NEEDS REVISION

Notes:
_____________________________________________________
_____________________________________________________
_____________________________________________________
```

---

## 🎯 Quick Summary

**Must-have before deploy:**
1. ✅ Works on /demo page
2. ✅ TypeScript no errors
3. ✅ Dark mode supported
4. ✅ Mobile responsive
5. ✅ Accessibility compliant
6. ✅ Code reviewed
7. ✅ Documentation complete
8. ✅ Build successful

**If ANY checkbox is unchecked → DO NOT DEPLOY**

---

**📝 Template Version:** 1.0.0  
**📅 Last Updated:** 13/02/2026  
**🏢 Vinacons Tech - LMS/CRM/Landing System**
