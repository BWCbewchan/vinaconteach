# Chiến lược hợp nhất và nâng cấp UI Components

## 1. Mục tiêu
Hợp nhất hai thư mục components (`src/app/components` và `src/components/ui`) thành một hệ thống UI nhất quán, dễ bảo trì và mở rộng. Ưu tiên sử dụng các primitive components từ `shadcn/ui` (trong `src/components/ui`) và xây dựng các composite components (trong cùng thư mục hoặc thư mục con) để thay thế các legacy components.

## 2. Nguyên tắc
- **Single Source of Truth**: Tất cả các core UI components phải nằm trong `src/components/ui`.
- **Composition over Inheritance**: Sử dụng composition để xây dựng các component phức tạp từ các primitive components.
- **Backward Compatibility**: Các component cũ trong `src/app/components` sẽ được refactor thành wrapper cho component mới để đảm bảo không gãy code hiện tại, nhưng sẽ được đánh dấu `@deprecated`.
- **Accessibility**: Ưu tiên sử dụng Radix UI primitives để đảm bảo a11y.

## 3. Danh sách Components đã xử lý

### 3.1. Button
- **Mới**: `src/components/ui/button.tsx`
  - Đã nâng cấp thêm `loading`, `leftIcon`, `rightIcon`.
  - Thêm variants `success`, `warning`.
- **Cũ**: `src/app/components/Button.tsx`
  - Đã refactor thành wrapper gọi `ui/button`.
  - Map các variant cũ (`primary`, `danger`, etc.) sang variant mới.

### 3.2. Input
- **Mới**: `src/components/ui/form-input.tsx`
  - Component mới `FormInput` bao gồm `Label`, `Input`, `Error message`, `Helper text`.
  - Hỗ trợ `password` toggle visibility.
- **Cũ**: `src/app/components/Input.tsx`
  - Đã refactor thành wrapper trỏ tới `FormInput`.

### 3.3. Card
- **Mới**: `src/components/ui/stat-card.tsx`
  - Component chuyên dụng cho hiển thị thống kê.
- **Cũ**: `src/app/components/Card.tsx`
  - Đã refactor thành wrapper sử dụng `ui/card` và `ui/stat-card`.

### 3.4. Modal / Dialog
- **Mới**: `src/components/ui/dialog.tsx` (giữ nguyên từ shadcn).
- **Cũ**: `src/app/components/Modal.tsx`
  - Đã refactor thành wrapper sử dụng `Dialog` primitive.
  - Map props `isOpen` -> `open`, `onClose` -> `onOpenChange`.

### 3.5. Select
- **Mới**: `src/components/ui/form-select.tsx`
  - Wrapper cho Radix Select với Label và Error support.
- **Cũ**: `src/app/components/Select.tsx`
  - Đã refactor thành wrapper sử dụng `FormSelect`.

### 3.6. Chart
- **Refactor**: `src/components/ui/chart.tsx`
  - Sửa lỗi sizing props bị ignore.
  - Loại bỏ hardcoded classes, chuyển sang style props cho container.

## 4. Kế hoạch tiếp theo
1. **Review & Test**: Kiểm tra hiển thị thực tế trên các trang (Dashboard, Settings, etc.).
2. **Migration**: Dần dần thay thế import từ `src/app/components/*` sang `src/components/ui/*` trong các feature components.
3. **Refactor tiếp**:
   - `Table`: Chuyển đổi sang TanStack Table hoặc shadcn table.
   - `Avatar`, `Badge`, `Switch`: Áp dụng chiến lược tương tự (wrapper).
   - `Skeleton`: Di chuyển về `ui/skeleton`.

## 5. Hướng dẫn sử dụng mới

### Button
```tsx
import { Button } from "@/components/ui/button"

<Button variant="default" loading={isLoading}>Click me</Button>
```

### Form Input
```tsx
import { FormInput } from "@/components/ui/form-input"

<FormInput 
  label="Email" 
  error={errors.email?.message} 
  {...register("email")} 
/>
```

### Select
```tsx
import { FormSelect } from "@/components/ui/form-select"

<FormSelect 
  label="Role" 
  options={[{ label: "Admin", value: "admin" }]} 
  onValueChange={val => field.onChange(val)} 
/>
```
