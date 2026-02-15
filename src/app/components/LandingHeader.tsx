"use client";

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function LandingHeader() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className="fixed top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2 font-bold text-xl">
                    <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                        V
                    </div>
                    <span>Vinacon <span className="text-primary">Teach</span></span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex gap-6 text-sm font-medium">
                    <Link href="/#courses" className="hover:text-primary transition-colors">Khóa học</Link>
                    <Link href="/#instructors" className="hover:text-primary transition-colors">Giảng viên</Link>
                    <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
                    <Link href="/#about" className="hover:text-primary transition-colors">Về chúng tôi</Link>
                    <Link href="/#contact" className="hover:text-primary transition-colors">Liên hệ</Link>
                </nav>

                {/* Desktop Buttons */}
                <div className="hidden md:flex gap-2">
                    <Link href="/login">
                        <Button variant="ghost">Đăng nhập</Button>
                    </Link>
                    <Link href="/register">
                        <Button>Đăng ký ngay</Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-foreground"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b shadow-lg animate-in slide-in-from-top-5 duration-200">
                    <div className="container py-4 flex flex-col gap-4">
                        <nav className="flex flex-col gap-4 text-sm font-medium">
                            <Link href="/#courses" className="hover:text-primary transition-colors py-2" onClick={() => setIsMobileMenuOpen(false)}>
                                Khóa học
                            </Link>
                            <Link href="/#instructors" className="hover:text-primary transition-colors py-2" onClick={() => setIsMobileMenuOpen(false)}>
                                Giảng viên
                            </Link>
                            <Link href="/blog" className="hover:text-primary transition-colors py-2" onClick={() => setIsMobileMenuOpen(false)}>
                                Blog
                            </Link>
                            <Link href="/#about" className="hover:text-primary transition-colors py-2" onClick={() => setIsMobileMenuOpen(false)}>
                                Về chúng tôi
                            </Link>
                            <Link href="/#contact" className="hover:text-primary transition-colors py-2" onClick={() => setIsMobileMenuOpen(false)}>
                                Liên hệ
                            </Link>
                        </nav>
                        <div className="flex flex-col gap-3 pt-4 border-t">
                            <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button variant="ghost" className="w-full justify-start">Đăng nhập</Button>
                            </Link>
                            <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button className="w-full">Đăng ký ngay</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
