# Chiến lược hợp nhất và nâng cấp UI Components

## 1. Mục tiêu
Hợp nhất hai thư mục components (`src/app/components` và `src/components/ui`) thành một hệ thống UI nhất quán, dễ bảo trì và mở rộng. Ưu tiên sử dụng các primitive components từ `shadcn/ui` (trong `src/components/ui`) và xây dựng các composite components (trong cùng thư mục hoặc thư mục con) để thay thế các legacy components.

## 2. Nguyên tắc
- **Single Source of Truth**: Tất cả các core UI components phải nằm trong `src/components/ui`.
- **Composition over Inheritance**: Sử dụng composition để xây dựng các component phức tạp từ các primitive components.
- **Backward Compatibility**: Các component cũ trong `src/app/components` sẽ được refactor thành wrapper cho component mới để đảm bảo không gãy code hiện tại, nhưng sẽ được đánh dấu `@deprecated`.
- **Accessibility**: Ưu tiên sử dụng Radix UI primitives để đảm bảo a11y.

## 3. Danh sách Components đã xử lý

### 3.1. Core Components
- **Button**: Unify `src/components/ui/button.tsx` và refactor `src/app/components/Button.tsx`.
- **Input**: Tạo `src/components/ui/form-input.tsx` và refactor `src/app/components/Input.tsx`.
- **Select**: Refactored `src/app/components/Select.tsx` to use `FormSelect`.
- **Checkbox**: Tạo `src/components/ui/checkbox.tsx` và refactor `src/app/components/Checkbox.tsx`.
- **RadioGroup**: Tạo `src/components/ui/radio-group.tsx` và refactor `src/app/components/RadioGroup.tsx`.
- **Switch**: Refactor `src/app/components/Switch.tsx` sử dụng `ui/switch`.
- **Textarea**: Refactor `src/app/components/Textarea.tsx` sử dụng `ui/textarea`.

### 3.2. Data Display
- **Card**: Tạo `src/components/ui/stat-card.tsx` và refactor `src/app/components/Card.tsx`.
- **Avatar**: Refactor `src/app/components/Avatar.tsx` sử dụng `ui/avatar`.
- **Badge**: Refactor `src/app/components/Badge.tsx` sử dụng `ui/badge`.
- **Divider**: Refactor `src/app/components/Divider.tsx` sử dụng `ui/separator`.
- **Tooltip**: Refactor `src/app/components/Tooltip.tsx` sử dụng `ui/tooltip`.
- **Progress**: Refactor `src/app/components/Progress.tsx` sử dụng `ui/progress`.
- **Skeleton**: Tạo `src/components/ui/skeleton.tsx` và refactor `src/app/components/Skeleton.tsx`.
- **Table**: Unified logic in `src/components/ui/table.tsx` and updated `src/app/components/Table.tsx`.

### 3.3. Navigation & Overlay
- **Modal**: Refactor `src/app/components/Modal.tsx` sử dụng `ui/dialog`.
- **DropdownMenu**: Refactor `src/app/components/DropdownMenu.tsx` sử dụng `ui/dropdown-menu`.
- **Tabs**: Refactor `src/app/components/Tabs.tsx` sử dụng `ui/tabs`.
- **Accordion**: Tạo `src/components/ui/accordion.tsx` và refactor `src/app/components/Accordion.tsx`.
- **Alert**: Tạo `src/components/ui/alert.tsx` và refactor `src/app/components/Alert.tsx`.
- **Breadcrumb**: Created `src/components/ui/breadcrumb.tsx` and updated `src/app/components/Breadcrumb.tsx`.
- **Pagination**: Created `src/components/ui/pagination.tsx` and updated `src/app/components/Pagination.tsx`.
- **Toast**: Refactored `src/app/components/Toast.tsx` with Framer Motion and modern styling.

### 3.4. Chart
- **Refactor**: `src/components/ui/chart.tsx`
  - Unified logic in `src/components/ui/chart.tsx` and updated `src/app/components/Chart.tsx`.
  - Sửa lỗi sizing props bị ignore.
  - Loại bỏ hardcoded classes, chuyển sang style props cho container.

## 4. Kế hoạch tiếp theo
1. **Review & Test**: Kiểm tra hiển thị thực tế trên các trang (Dashboard, Settings, etc.).
2. **Migration**: Dần dần thay thế import từ `src/app/components/*` sang `src/components/ui/*` trong các feature components.
3. **Clean up**: Xóa các wrapper trong `src/app/components` khi không còn usage nào (sau khi migration hoàn tất).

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
