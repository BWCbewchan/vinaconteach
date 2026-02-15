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
        active: pathname === item.href,
    }));

    // Capitalize role for display
    const roleDisplay = role.charAt(0).toUpperCase() + role.slice(1);

    return (
        <div className="flex h-screen bg-slate-50">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block h-full">
                <Sidebar
                    items={sidebarItems}
                    header={
                        <div className="flex items-center gap-2 px-2 py-1">
                            <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
                                V
                            </div>
                            <span className="font-bold text-lg">Vinacon</span>
                        </div>
                    }
                    footer={
                        <div className="flex items-center gap-3 px-2">
                            <div className="size-8 rounded-full bg-slate-200 flex items-center justify-center">
                                <User className="w-4 h-4 text-slate-500" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate capitalize">{roleDisplay}</p>
                                <p className="text-xs text-muted-foreground truncate">View Profile</p>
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
                    <div className="flex items-center gap-2 px-2 py-1">
                        <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
                            V
                        </div>
                        <span className="font-bold text-lg">Vinacon</span>
                    </div>
                }
            />

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top Header */}
                <header className="h-16 border-b bg-white flex items-center justify-between px-4 lg:px-8">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu className="w-5 h-5" />
                    </Button>

                    <div className="flex items-center gap-4 ml-auto">
                        <Button variant="ghost" size="icon">
                            <Bell className="w-5 h-5 text-slate-500" />
                        </Button>
                        <div className="w-8 h-8 rounded-full bg-slate-200 lg:hidden" />
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
