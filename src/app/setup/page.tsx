"use client";

import { Badge } from "@/app/components/Badge";
import { Button } from "@/app/components/Button";
import { Card } from "@/app/components/Card";
import { Checkbox } from "@/app/components/Checkbox";
import { FileUpload } from "@/app/components/FileUpload";
import { Input } from "@/app/components/Input";
import { Select } from "@/app/components/Select";
import { Stepper } from "@/app/components/Stepper";
import { Switch } from "@/app/components/Switch";

// JolyUI Components
import { RainbowButton } from "@/components/ui/rainbow-button";
import { ScrollReveal } from "@/components/ui/scroll-text";
import {
    ArrowLeft,
    ArrowRight,
    Building2,
    CheckCircle2,
    Globe,
    Settings,
    UserPlus
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const steps = [
    { label: "Tổ chức", description: "Thông tin công ty", icon: <Building2 className="w-5 h-5" /> },
    { label: "Cấu hình", description: "Modules & cài đặt", icon: <Settings className="w-5 h-5" /> },
    { label: "Tài khoản", description: "Admin account", icon: <UserPlus className="w-5 h-5" /> },
    { label: "Hoàn thành", description: "Xác nhận & bắt đầu", icon: <CheckCircle2 className="w-5 h-5" /> },
];

export default function SetupPage() {
    const [currentStep, setCurrentStep] = useState(0);

    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1152D4] to-[#00A8E8] flex items-center justify-center shadow-md">
                            <span className="text-white font-bold text-sm">V</span>
                        </div>
                        <span className="font-bold text-lg text-slate-900">
                            Vinacons <span className="text-[#1152D4]">Tech</span>
                        </span>
                    </Link>
                    <Badge variant="primary" size="lg">Setup Wizard</Badge>
                </div>
            </nav>

            <div className="pt-28 pb-16 px-6">
                <div className="max-w-3xl mx-auto">
                    {/* Title */}
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">
                            Thiết lập hệ thống
                        </h1>
                        <p className="text-slate-500">
                            Hoàn thành 4 bước để cấu hình nền tảng của bạn
                        </p>
                    </div>

                    {/* Stepper */}
                    <div className="mb-10">
                        <Stepper
                            steps={steps}
                            currentStep={currentStep}
                            onStepClick={setCurrentStep}
                        />
                    </div>

                    {/* Step Content */}
                    <ScrollReveal direction="up" duration={0.4} distance={30} key={currentStep}>
                        <Card className="p-8">
                            {currentStep === 0 && <Step1Organization />}
                            {currentStep === 1 && <Step2Configuration />}
                            {currentStep === 2 && <Step3Account />}
                            {currentStep === 3 && <Step4Complete />}
                        </Card>
                    </ScrollReveal>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-8">
                        <Button
                            variant="ghost"
                            onClick={prevStep}
                            disabled={currentStep === 0}
                            leftIcon={<ArrowLeft className="w-4 h-4" />}
                        >
                            Quay lại
                        </Button>

                        <div className="text-sm text-slate-400">
                            Bước {currentStep + 1} / {steps.length}
                        </div>

                        {currentStep < steps.length - 1 ? (
                            <Button
                                variant="primary"
                                onClick={nextStep}
                                rightIcon={<ArrowRight className="w-4 h-4" />}
                            >
                                Tiếp tục
                            </Button>
                        ) : (
                            <Link href="/dashboard">
                                <RainbowButton
                                    colors={["#1152D4", "#00A8E8", "#27AE60", "#9B51E0", "#1152D4"]}
                                    duration={2}
                                    className="text-sm"
                                >
                                    <span className="flex items-center gap-2 text-slate-900">
                                        Hoàn thành Setup
                                        <CheckCircle2 className="w-4 h-4" />
                                    </span>
                                </RainbowButton>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ========== Step 1: Organization ========== */
function Step1Organization() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Thông tin tổ chức</h2>
                <p className="text-sm text-slate-500">Nhập thông tin cơ bản về tổ chức của bạn</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Tên tổ chức *" placeholder="VD: Vinacons Tech" />
                <Input label="Domain" placeholder="vinacons.tech" leftIcon={<Globe className="w-4 h-4" />} />
            </div>
            <Input label="Địa chỉ" placeholder="Nhập địa chỉ văn phòng" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Số điện thoại" placeholder="+84 xxx xxx xxx" type="tel" />
                <Input label="Email liên hệ" placeholder="contact@company.com" type="email" />
            </div>
            <FileUpload
                label="Logo tổ chức"
                accept="image/*"
                maxSize={5}
                helperText="Khuyến nghị: PNG hoặc SVG, kích thước 200x200px"
            />
        </div>
    );
}

/* ========== Step 2: Configuration ========== */
function Step2Configuration() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Cấu hình hệ thống</h2>
                <p className="text-sm text-slate-500">Chọn modules và thiết lập cài đặt</p>
            </div>

            {/* Module Selection */}
            <div>
                <label className="text-sm font-medium text-slate-700 mb-3 block">Chọn modules *</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                        { name: "LMS", emoji: "🎓", desc: "Hệ thống đào tạo", color: "#27AE60", checked: true },
                        { name: "CRM", emoji: "💼", desc: "Quản lý tuyển sinh", color: "#F2994A", checked: true },
                        { name: "Landing", emoji: "🚀", desc: "Trang marketing", color: "#9B51E0", checked: false },
                    ].map((mod) => (
                        <label
                            key={mod.name}
                            className="relative flex flex-col items-center p-4 rounded-xl border-2 border-slate-200 hover:border-slate-300 cursor-pointer transition-all has-[:checked]:border-[#1152D4] has-[:checked]:bg-[#1152D4]/5"
                        >
                            <input type="checkbox" defaultChecked={mod.checked} className="sr-only peer" />
                            <span className="text-3xl mb-2">{mod.emoji}</span>
                            <span className="font-semibold text-slate-900 text-sm">{mod.name}</span>
                            <span className="text-xs text-slate-500">{mod.desc}</span>
                            <div className="absolute top-2 right-2 w-5 h-5 rounded-full border-2 border-slate-300 peer-checked:bg-[#1152D4] peer-checked:border-[#1152D4] flex items-center justify-center transition-all">
                                <CheckCircle2 className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" />
                            </div>
                        </label>
                    ))}
                </div>
            </div>

            {/* Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                    label="Múi giờ"
                    options={[
                        { value: "asia-hcm", label: "🇻🇳 Asia/Ho_Chi_Minh (UTC+7)" },
                        { value: "asia-tokyo", label: "🇯🇵 Asia/Tokyo (UTC+9)" },
                        { value: "us-eastern", label: "🇺🇸 US/Eastern (UTC-5)" },
                    ]}
                />
                <Select
                    label="Ngôn ngữ mặc định"
                    options={[
                        { value: "vi", label: "🇻🇳 Tiếng Việt" },
                        { value: "en", label: "🇬🇧 English" },
                    ]}
                />
            </div>

            <div className="space-y-3 pt-2">
                <Switch label="Bật chế độ bảo trì" description="Hệ thống sẽ hiển thị thông báo bảo trì cho người dùng" />
                <Switch label="Cho phép đăng ký tự do" description="Người dùng có thể tự đăng ký tài khoản" defaultChecked />
                <Switch label="Gửi email chào mừng" description="Tự động gửi email cho người dùng mới" defaultChecked />
            </div>
        </div>
    );
}

/* ========== Step 3: Account ========== */
function Step3Account() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Tạo tài khoản Admin</h2>
                <p className="text-sm text-slate-500">Tài khoản quản trị viên chính của hệ thống</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Họ *" placeholder="Nguyễn" />
                <Input label="Tên *" placeholder="Văn A" />
            </div>
            <Input label="Email *" placeholder="admin@vinacons.tech" type="email" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Mật khẩu *" placeholder="Tối thiểu 8 ký tự" type="password" />
                <Input label="Xác nhận mật khẩu *" placeholder="Nhập lại mật khẩu" type="password" />
            </div>
            <Select
                label="Vai trò"
                options={[
                    { value: "super-admin", label: "Super Admin - Toàn quyền" },
                    { value: "admin", label: "Admin - Quản trị" },
                    { value: "manager", label: "Manager - Quản lý" },
                ]}
            />
            <Checkbox
                label="Tôi đồng ý với điều khoản sử dụng và chính sách bảo mật"
                description="Vui lòng đọc kỹ trước khi chấp nhận"
            />
        </div>
    );
}

/* ========== Step 4: Complete ========== */
function Step4Complete() {
    return (
        <div className="space-y-8">
            <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-[#27AE60]/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-10 h-10 text-[#27AE60]" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Sẵn sàng!</h2>
                <p className="text-sm text-slate-500">Xem lại thông tin và nhấn Hoàn thành để bắt đầu</p>
            </div>

            {/* Summary */}
            <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#1152D4]" /> Tổ chức
                    </h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                        <span className="text-slate-500">Tên:</span>
                        <span className="text-slate-900 font-medium">Vinacons Tech</span>
                        <span className="text-slate-500">Domain:</span>
                        <span className="text-slate-900 font-medium">vinacons.tech</span>
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-[#F2994A]" /> Cấu hình
                    </h3>
                    <div className="flex gap-2 mb-2">
                        <Badge variant="lms" dot>🎓 LMS</Badge>
                        <Badge variant="crm" dot>💼 CRM</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                        <span className="text-slate-500">Múi giờ:</span>
                        <span className="text-slate-900 font-medium">Asia/Ho_Chi_Minh</span>
                        <span className="text-slate-500">Ngôn ngữ:</span>
                        <span className="text-slate-900 font-medium">Tiếng Việt</span>
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                        <UserPlus className="w-4 h-4 text-[#27AE60]" /> Admin
                    </h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                        <span className="text-slate-500">Email:</span>
                        <span className="text-slate-900 font-medium">admin@vinacons.tech</span>
                        <span className="text-slate-500">Vai trò:</span>
                        <span className="text-slate-900 font-medium">Super Admin</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
