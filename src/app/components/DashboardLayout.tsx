"use client";

import { Button } from "@/components/ui/button";
import { navigation } from "@/lib/mock-data";
import { Bell, Menu, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MobileSidebar, Sidebar, SidebarItem } from "./Sidebar";

interface DashboardLayoutProps {
    children: React.ReactNode;
    // items: any[]; // REMOVED: No longer passed from server
    role: 'student' | 'teacher' | 'admin' | 'crm' | 'rnd'; // Typed role
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();

    // Select items based on role
    const items = navigation[role];

    // Transform mock-data items to SidebarItem format
    const sidebarItems: SidebarItem[] = items.map((item) => ({
        label: item.name,
        href: item.href,
        icon: <item.icon className="w-5 h-5" />,
        active: pathname === item.href || pathname.startsWith(item.href + "/"),
    }));

    // Capitalize role for display
    const roleDisplay = role.charAt(0).toUpperCase() + role.slice(1);

    return (
        <div className="flex h-screen bg-slate-50/50 dark:bg-slate-950">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block h-full">
                <Sidebar
                    items={sidebarItems}
                    header={
                        <div className="flex items-center gap-3 px-2 py-2">
                            <div className="size-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/20 transition-transform hover:scale-105">
                                V
                            </div>
                            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-slate-50">Vinacon</span>
                        </div>
                    }
                    footer={
                        <div className="flex items-center gap-3 px-2 py-1">
                            <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 shadow-sm transition-colors hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer">
                                <User className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate capitalize">{roleDisplay}</p>
                                <p className="text-xs font-medium text-slate-400 dark:text-slate-500 truncate">Hệ thống quản lý</p>
                            </div>
                        </div>
                    }
                />
            </div>

            {/* Mobile Sidebar */}
            <MobileSidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                items={sidebarItems}
                header={
                    <div className="flex items-center gap-3 px-2 py-2">
                        <div className="size-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/20">
                            V
                        </div>
                        <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-slate-50">Vinacon</span>
                    </div>
                }
            />

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top Header */}
                <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden hover:bg-slate-100 dark:hover:bg-slate-800"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                    </Button>

                    <div className="flex items-center gap-4 ml-auto">
                        <Button variant="ghost" size="icon" className="relative hover:bg-slate-100 dark:hover:bg-slate-800">
                            <Bell className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-950" />
                        </Button>
                        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 lg:hidden" />
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth flex justify-center">
                    <div className="w-full max-w-7xl space-y-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
