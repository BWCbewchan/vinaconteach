"use client";

import { Avatar } from "@/app/components/Avatar";
import { Badge } from "@/app/components/Badge";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { Button } from "@/app/components/Button";
import { Card } from "@/app/components/Card";
import { DropdownMenu } from "@/app/components/DropdownMenu";
import { Progress } from "@/app/components/Progress";
import { MobileSidebar, Sidebar } from "@/app/components/Sidebar";

// JolyUI Components
import { AnimatedTable } from "@/components/ui/animated-table";
import { NumberCounter } from "@/components/ui/number-counter";
import { VercelTabs } from "@/components/ui/vercel-tabs";

import {
    ArrowUpRight,
    BarChart3,
    Bell,
    BookOpen,
    Calendar,
    Clock,
    GraduationCap,
    LayoutDashboard,
    Menu,
    Plus,
    Search,
    Settings,
    ShieldCheck,
    TrendingDown,
    TrendingUp,
    Users
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const menuItems = [
    { label: "Dashboard", icon: <LayoutDashboard className="w-5 h-5" />, href: "/dashboard", active: true },
    {
        label: "Khóa học",
        icon: <BookOpen className="w-5 h-5" />,
        badge: "12",
        children: [
            { label: "Tất cả khóa học", href: "/dashboard" },
            { label: "Thêm khóa học", href: "/dashboard" },
            { label: "Danh mục", href: "/dashboard" },
        ],
    },
    { label: "Học viên", icon: <Users className="w-5 h-5" />, href: "/dashboard", badge: "1.2K" },
    { label: "Giảng viên", icon: <GraduationCap className="w-5 h-5" />, href: "/dashboard" },
    { label: "Báo cáo", icon: <BarChart3 className="w-5 h-5" />, href: "/dashboard" },
    { label: "Cài đặt", icon: <Settings className="w-5 h-5" />, href: "/setup" },
];

// Course data for AnimatedTable
interface CourseData {
    id: number;
    name: string;
    students: number;
    progress: number;
    status: string;
    instructor: string;
}

const courseTableData: CourseData[] = [
    { id: 1, name: "BIM Cơ bản cho người mới", students: 245, progress: 82, status: "active", instructor: "Nguyễn Văn A" },
    { id: 2, name: "Revit Architecture nâng cao", students: 189, progress: 65, status: "active", instructor: "Trần Thị B" },
    { id: 3, name: "AutoCAD 3D Modeling", students: 156, progress: 91, status: "active", instructor: "Lê Văn C" },
    { id: 4, name: "MEP Design with BIM", students: 98, progress: 45, status: "draft", instructor: "Phạm Văn D" },
    { id: 5, name: "Tekla Structures cơ bản", students: 72, progress: 30, status: "active", instructor: "Hoàng Thị E" },
];

const courseColumns = [
    {
        id: "name",
        header: "Tên khóa học",
        accessorKey: "name" as keyof CourseData,
        sortable: true,
    },
    {
        id: "instructor",
        header: "Giảng viên",
        accessorKey: "instructor" as keyof CourseData,
        sortable: true,
    },
    {
        id: "students",
        header: "Học viên",
        cell: (row: CourseData) => (
            <span className="font-medium text-slate-900">{row.students}</span>
        ),
        sortable: true,
        align: "center" as const,
    },
    {
        id: "progress",
        header: "Tiến độ",
        cell: (row: CourseData) => (
            <div className="flex items-center gap-2">
                <Progress value={row.progress} size="sm" className="flex-1 w-20" />
                <span className="text-xs text-slate-500 w-8">{row.progress}%</span>
            </div>
        ),
        align: "center" as const,
    },
    {
        id: "status",
        header: "Trạng thái",
        cell: (row: CourseData) => (
            <Badge variant={row.status === "active" ? "success" : "default"} size="sm">
                {row.status === "active" ? "Hoạt động" : "Nháp"}
            </Badge>
        ),
        align: "center" as const,
    },
];

export default function DashboardPage() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const [tablePage, setTablePage] = useState(1);

    // Stats data for animated counters
    const statCards = [
        {
            label: "Tổng học viên",
            value: 1234,
            icon: <Users className="w-6 h-6" />,
            trend: "+12%",
            trendUp: true,
            color: "from-blue-500 to-cyan-400",
        },
        {
            label: "Khóa học hoạt động",
            value: 56,
            icon: <BookOpen className="w-6 h-6" />,
            trend: "+3 mới",
            trendUp: true,
            color: "from-green-500 to-emerald-400",
        },
        {
            label: "Doanh thu tháng (₫M)",
            value: 2100,
            icon: <BarChart3 className="w-6 h-6" />,
            trend: "-3%",
            trendUp: false,
            color: "from-orange-500 to-amber-400",
        },
        {
            label: "Chứng chỉ cấp",
            value: 890,
            icon: <ShieldCheck className="w-6 h-6" />,
            trend: "+28%",
            trendUp: true,
            color: "from-purple-500 to-violet-400",
        },
    ];

    // Dashboard tabs content
    const dashboardTabs = [
        {
            label: "Tổng quan",
            value: "overview",
            content: (
                <div className="space-y-6">
                    {/* Revenue Chart */}
                    <Card className="p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="font-bold text-slate-900">Doanh thu theo tháng</h3>
                                <p className="text-sm text-slate-500">Tăng trưởng 12% so với cùng kỳ</p>
                            </div>
                            <Badge variant="success" dot>Live</Badge>
                        </div>
                        <div className="relative h-[240px] rounded-xl bg-gradient-to-br from-slate-50 to-blue-50/30 border border-slate-100 flex items-end justify-around px-6 pb-4 pt-8 gap-2 overflow-hidden">
                            <div className="absolute inset-x-6 top-8 bottom-4 flex flex-col justify-between">
                                {[0, 1, 2, 3].map((i) => (
                                    <div key={i} className="border-t border-slate-200/60 border-dashed" />
                                ))}
                            </div>
                            {[65, 45, 75, 55, 85, 70, 90, 60, 80, 95, 72, 88].map((h, i) => (
                                <div key={i} className="relative flex-1 flex flex-col items-center gap-1 z-10">
                                    <div
                                        className="w-full max-w-[32px] rounded-t-md transition-all duration-500 hover:opacity-80"
                                        style={{
                                            height: `${h}%`,
                                            background: i === 11
                                                ? "linear-gradient(180deg, #1152D4 0%, #00A8E8 100%)"
                                                : i >= 9
                                                    ? "linear-gradient(180deg, #1152D4 0%, #3B82F6 100%)"
                                                    : "#E2E8F0",
                                        }}
                                    />
                                    <span className="text-[10px] text-slate-400">T{i + 1}</span>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Recent Activity */}
                    <Card className="p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="font-bold text-slate-900">Hoạt động gần đây</h3>
                            <button className="text-xs text-[#1152D4] font-medium hover:underline">
                                Xem tất cả
                            </button>
                        </div>
                        <div className="space-y-4">
                            {[
                                { user: "Nguyễn Văn A", action: "đăng ký khóa học BIM cơ bản", time: "2 phút trước", color: "#27AE60" },
                                { user: "Trần Thị B", action: "hoàn thành bài tập Revit", time: "15 phút trước", color: "#1152D4" },
                                { user: "Lê Văn C", action: "nhận chứng chỉ AutoCAD", time: "1 giờ trước", color: "#F2994A" },
                                { user: "Phạm Thị D", action: "thanh toán khóa học", time: "2 giờ trước", color: "#9B51E0" },
                                { user: "Hoàng Văn E", action: "gửi câu hỏi hỗ trợ", time: "3 giờ trước", color: "#64748B" },
                            ].map((activity, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <Avatar name={activity.user} size="sm" />
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm text-slate-700">
                                            <span className="font-medium">{activity.user}</span>{" "}
                                            {activity.action}
                                        </p>
                                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                                            <Clock className="w-3 h-3" />
                                            {activity.time}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            ),
        },
        {
            label: "Khóa học",
            value: "courses",
            content: (
                <div>
                    <AnimatedTable
                        data={courseTableData}
                        columns={courseColumns}
                        striped
                        searchable
                        searchValue={searchValue}
                        onSearchChange={setSearchValue}
                        searchPlaceholder="Tìm kiếm khóa học..."
                        pagination={{
                            page: tablePage,
                            pageSize: 5,
                            totalItems: courseTableData.length,
                            onPageChange: setTablePage,
                        }}
                    />
                </div>
            ),
        },
        {
            label: "Học viên",
            value: "students",
            content: (
                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-bold text-slate-900">Khóa học phổ biến</h3>
                            <p className="text-sm text-slate-500">Top khóa học theo số lượng học viên</p>
                        </div>
                        <Button variant="ghost" size="sm" rightIcon={<ArrowUpRight className="w-4 h-4" />}>
                            Xem tất cả
                        </Button>
                    </div>
                    <div className="space-y-5">
                        {[
                            { name: "BIM Cơ bản cho người mới", students: 245, progress: 82, badge: "Hot" },
                            { name: "Revit Architecture nâng cao", students: 189, progress: 65, badge: "" },
                            { name: "AutoCAD 3D Modeling", students: 156, progress: 91, badge: "Mới" },
                            { name: "MEP Design with BIM", students: 98, progress: 45, badge: "" },
                        ].map((course, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-500">
                                    {index + 1}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="text-sm font-medium text-slate-900 truncate">
                                            {course.name}
                                        </p>
                                        {course.badge && (
                                            <Badge variant={course.badge === "Hot" ? "danger" : "primary"} size="sm">
                                                {course.badge}
                                            </Badge>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Progress value={course.progress} size="sm" className="flex-1" />
                                        <span className="text-xs text-slate-500 whitespace-nowrap">
                                            {course.students} học viên
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-background flex">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block">
                <div className="fixed h-screen z-30">
                    <Sidebar
                        items={menuItems}
                        collapsed={sidebarCollapsed}
                        onCollapsedChange={setSidebarCollapsed}
                        header={
                            !sidebarCollapsed ? (
                                <Link href="/" className="flex items-center gap-2">
                                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1152D4] to-[#00A8E8] flex items-center justify-center shadow-sm">
                                        <span className="text-white font-bold text-xs">V</span>
                                    </div>
                                    <span className="font-bold text-slate-900 text-sm">
                                        Vinacons <span className="text-[#1152D4]">Tech</span>
                                    </span>
                                </Link>
                            ) : (
                                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1152D4] to-[#00A8E8] flex items-center justify-center shadow-sm mx-auto">
                                    <span className="text-white font-bold text-xs">V</span>
                                </div>
                            )
                        }
                        footer={
                            !sidebarCollapsed ? (
                                <div className="flex items-center gap-3">
                                    <Avatar name="Admin User" size="sm" status="online" />
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-slate-700 truncate">Admin User</p>
                                        <p className="text-xs text-slate-400">Super Admin</p>
                                    </div>
                                </div>
                            ) : (
                                <Avatar name="Admin User" size="sm" status="online" />
                            )
                        }
                    />
                </div>
            </div>

            {/* Mobile Sidebar */}
            <MobileSidebar
                open={mobileMenu}
                onClose={() => setMobileMenu(false)}
                items={menuItems}
                header={
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1152D4] to-[#00A8E8] flex items-center justify-center">
                            <span className="text-white font-bold text-xs">V</span>
                        </div>
                        <span className="font-bold text-slate-900 text-sm">Vinacons Tech</span>
                    </Link>
                }
            />

            {/* Main Content */}
            <main
                className="flex-1 min-w-0 transition-all duration-300"
                style={{ marginLeft: sidebarCollapsed ? "68px" : "260px" }}
            >
                {/* Top header */}
                <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
                    <div className="flex items-center justify-between px-6 h-16">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setMobileMenu(true)}
                                className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
                            >
                                <Menu className="w-5 h-5 text-slate-600" />
                            </button>
                            <Breadcrumb
                                items={[
                                    { label: "Home", href: "/" },
                                    { label: "Dashboard" },
                                ]}
                            />
                        </div>
                        <div className="flex items-center gap-3">
                            {/* Search button */}
                            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-500 hover:bg-slate-50 transition-colors">
                                <Search className="w-4 h-4" />
                                <span className="hidden sm:inline">Tìm kiếm...</span>
                                <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-medium text-slate-400 border border-slate-200">
                                    ⌘K
                                </kbd>
                            </button>
                            <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
                                <Bell className="w-5 h-5 text-slate-500" />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#EB5757]" />
                            </button>
                            <DropdownMenu
                                trigger={<Avatar name="Admin User" size="sm" status="online" />}
                                align="right"
                                items={[
                                    { label: "Hồ sơ cá nhân", icon: <Users className="w-4 h-4" />, onClick: () => { } },
                                    { label: "Cài đặt", icon: <Settings className="w-4 h-4" />, onClick: () => { } },
                                    { label: "Đăng xuất", danger: true, divider: true, onClick: () => { } },
                                ]}
                            />
                        </div>
                    </div>
                </header>

                {/* Dashboard content */}
                <div className="p-6 space-y-8">
                    {/* Welcome */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                            <p className="text-sm text-slate-500 mt-0.5">
                                Chào mừng trở lại, Admin! Đây là tổng quan hệ thống hôm nay.
                            </p>
                        </div>
                        <div className="hidden sm:flex items-center gap-3">
                            <Button variant="outline" leftIcon={<Calendar className="w-4 h-4" />}>
                                Tháng 2, 2026
                            </Button>
                            <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
                                Thêm mới
                            </Button>
                        </div>
                    </div>

                    {/* Animated Stat Cards with NumberCounter */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {statCards.map((stat, i) => (
                            <Card key={i} className="p-5 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -translate-y-6 translate-x-6 group-hover:scale-125 transition-transform`} />
                                <div className="relative">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-medium text-slate-500">{stat.label}</span>
                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white opacity-90`}>
                                            {stat.icon}
                                        </div>
                                    </div>
                                    <div className="flex items-end gap-2">
                                        <NumberCounter
                                            value={stat.value}
                                            duration={2}
                                            separator=","
                                            className="text-2xl font-bold text-slate-900"
                                        />
                                    </div>
                                    <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${stat.trendUp ? "text-green-600" : "text-red-500"}`}>
                                        {stat.trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                        {stat.trend} tháng trước
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* VercelTabs for content sections */}
                    <VercelTabs tabs={dashboardTabs} defaultTab="overview" />
                </div>
            </main>
        </div>
    );
}
