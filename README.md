# Vinacons Tech - LMS/CRM/Landing Page System

> **Enterprise SaaS Platform for BIM/Revit Training Management**

This is a [Next.js](https://nextjs.org) project with comprehensive component library and design system.

---

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
http://localhost:3000
```

### Demo & Testing

```bash
# Access component demo page
http://localhost:3000/demo
```

---

## 📚 Documentation

### 📖 **Read This First!**

Before writing any code, please read our development standards:

1. **[STANDARDS.md](./STANDARDS.md)** - 📋 **START HERE** - Overview tổng quan
2. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - ⚡ Cheat Sheet - Quick reference
3. **[tieuchuan.txt](./tieuchuan.txt)** - 🎨 Design System & Color Palette
4. **[WORKFLOW.md](./WORKFLOW.md)** - 🔄 Development Workflow (6 steps)
5. **[COMPONENT_CHECKLIST.md](./COMPONENT_CHECKLIST.md)** - ✅ Component Quality Checklist
6. **[DEMO_PAGE_GUIDE.md](./DEMO_PAGE_GUIDE.md)** - 🧪 How to use /demo page

---

## 🎯 Golden Rule

> **⚠️ "No Component in Production Without /demo Testing"**

Every component MUST be tested on the `/demo` page before deployment.

---

## 🏗️ Project Structure

```
vinaconcll/
├── 📄 Documentation
│   ├── STANDARDS.md              # Development standards (Read first!)
│   ├── WORKFLOW.md               # Development workflow
│   ├── COMPONENT_CHECKLIST.md    # Component checklist
│   ├── DEMO_PAGE_GUIDE.md        # Demo page guide
│   └── tieuchuan.txt             # Design system specs
│
├── app/
│   ├── components/               # 🧩 UI Components (20+ components)
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   ├── Modal.tsx
│   │   └── ... (see /demo page)
│   │
│   ├── demo/                     # 🧪 Testing & Showcase
│   │   └── page.tsx              # http://localhost:3000/demo
│   │
│   ├── globals.css               # 🎨 Global styles & CSS variables
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
│
├── lib/
│   └── utils.ts                  # Utility functions
│
└── public/                       # Static assets
```

---

## 🎨 Design System

### Color Palette

```css
/* Brand Colors */
Primary Blue:    #1152D4  /* Main brand color */
Hover Blue:      #0E44B0  /* Hover states */
Cyan Accent:     #00A8E8  /* Accents & focus */

/* System Labels */
LMS Green:       #27AE60  /* Learning Management */
CRM Orange:      #F2994A  /* Customer Relations */
Landing Purple:  #9B51E0  /* Marketing */

/* Status Colors */
Success:         #27AE60  /* Completed, paid */
Warning:         #F2C94C  /* Pending, waiting */
Danger:          #EB5757  /* Error, cancelled */
Draft:           #64748B  /* Disabled, inactive */
```

**Full specs:** See [tieuchuan.txt](./tieuchuan.txt)

---

## 🧩 Available Components

Visit **http://localhost:3000/demo** to see all components:

- ✅ Button (variants, sizes, icons)
- ✅ Card & StatCard
- ✅ Input & Textarea
- ✅ Badge (status colors)
- ✅ Alert (success/warning/error)
- ✅ Avatar
- ✅ Checkbox & Radio
- ✅ Switch & Toggle
- ✅ Dropdown & Select
- ✅ Modal & Dialog
- ✅ Toast Notification
- ✅ Tooltip
- ✅ Tabs
- ✅ Accordion
- ✅ Table (sortable, paginated)
- ✅ Pagination
- ✅ Progress (linear & circular)
- ✅ Skeleton Loader
- ✅ Divider
- ✅ Layout Components

---

## 🔄 Development Workflow

### Creating a New Component

```bash
# 1. Read documentation
cat STANDARDS.md
cat WORKFLOW.md
cat tieuchuan.txt

# 2. Create component file
touch app/components/MyComponent.tsx

# 3. Develop component (follow COMPONENT_CHECKLIST.md)
# - TypeScript strict mode
# - Tailwind CSS (no inline styles)
# - Dark mode support
# - Responsive design
# - Accessibility (WCAG 2.1)

# 4. Add to demo page
# Edit: app/demo/page.tsx

# 5. Test on /demo
npm run dev
# Open: http://localhost:3000/demo

# 6. Quality checks
npm run type-check  # TypeScript
npm run lint        # ESLint
npm run build       # Production build

# 7. Commit
git add .
git commit -m "feat(components): add MyComponent"
git push
```

**Detailed workflow:** See [WORKFLOW.md](./WORKFLOW.md)

---

## ✅ Quality Standards

### Before Deploying Any Component:

- [ ] ✅ Tested on `/demo` page
- [ ] ✅ All variants working
- [ ] ✅ Dark mode supported
- [ ] ✅ Mobile responsive
- [ ] ✅ TypeScript no errors
- [ ] ✅ ESLint passed
- [ ] ✅ Accessibility score ≥ 90
- [ ] ✅ Documentation complete
- [ ] ✅ Code reviewed

**Checklist:** See [COMPONENT_CHECKLIST.md](./COMPONENT_CHECKLIST.md)

---

## 🛠️ Development Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)

# Code Quality
npm run type-check       # TypeScript type checking
npm run lint             # ESLint
npm run format           # Prettier format (if configured)

# Build & Deploy
npm run build            # Production build
npm run start            # Start production server
```

---

## 🧪 Testing

### Testing on Demo Page

```bash
# 1. Start dev server
npm run dev

# 2. Open demo page
http://localhost:3000/demo

# 3. Test checklist:
□ Visual appearance correct
□ All variants display properly
□ Responsive on mobile/tablet/desktop
□ Dark mode works
□ Interactions (hover, click, focus)
□ No console errors
□ Keyboard navigation
□ Accessibility (screen reader friendly)
```

### Browser Testing

Test on:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

---

## 📖 Learning Resources

### Internal Docs
- [STANDARDS.md](./STANDARDS.md) - Overview & best practices
- [WORKFLOW.md](./WORKFLOW.md) - Step-by-step development process
- [COMPONENT_CHECKLIST.md](./COMPONENT_CHECKLIST.md) - Quality checklist
- [DEMO_PAGE_GUIDE.md](./DEMO_PAGE_GUIDE.md) - Demo page usage
- [tieuchuan.txt](./tieuchuan.txt) - Design system specifications

### External Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)


---

## 🤝 Contributing

### Git Workflow

```bash
# 1. Create feature branch
git checkout -b feature/add-component-name

# 2. Develop (follow WORKFLOW.md)
# 3. Test on /demo
# 4. Run quality checks

npm run type-check
npm run lint
npm run build

# 5. Commit (Conventional Commits)
git commit -m "feat(components): add ComponentName

- Add ComponentName with variants
- Support dark mode and responsive  
- Add demo section
- Tested on Chrome/Firefox/Safari

Closes #123"

# 6. Push and create PR
git push origin feature/add-component-name
```

### Commit Message Convention

```
feat(scope): add new feature
fix(scope): fix bug
docs(scope): update documentation
style(scope): code style changes
refactor(scope): code refactoring
test(scope): add tests
chore(scope): maintenance tasks
```

---

## 📊 Project Stats

- **Components:** 20+ production-ready UI components
- **Design System:** Complete color palette & typography
- **Dark Mode:** Full support
- **Accessibility:** WCAG 2.1 Level AA compliant
- **TypeScript:** 100% typed
- **Responsive:** Mobile-first design
- **Browsers:** Chrome, Firefox, Safari, Edge

---

## 🆘 Getting Help

### Documentation
- Check [STANDARDS.md](./STANDARDS.md) first
- Review [WORKFLOW.md](./WORKFLOW.md) for process
- Use [COMPONENT_CHECKLIST.md](./COMPONENT_CHECKLIST.md) as guide
- Reference existing components in `app/components/`

### Debugging
- Console errors in browser DevTools
- TypeScript errors: `npm run type-check`
- ESLint warnings: `npm run lint`
- Check `/demo` page for visual issues

### Questions
- Review similar components
- Check design system specs (`tieuchuan.txt`)
- Ask tech lead
- Refer to external docs (Next.js, React, Tailwind)

---

## 📝 Version

**Current Version:** 1.0.0  
**Last Updated:** 13/02/2026  
**Tech Stack:** Next.js 15 + React 19 + TypeScript + Tailwind CSS

---

## 📄 License

© 2026 Vinacons Tech. All rights reserved.

---

<div align="center">

**Built with ❤️ by Vinacons Tech Development Team**

[Documentation](./STANDARDS.md) • [Demo](http://localhost:3000/demo) • [Design System](./tieuchuan.txt)

</div>
