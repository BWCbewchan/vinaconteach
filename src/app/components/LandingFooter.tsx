"use client";

import Link from "next/link";

export function LandingFooter() {
    return (
        <footer className="border-t py-12 bg-slate-50 dark:bg-slate-950">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="space-y-4 col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center space-x-2 font-bold text-xl">
                            <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                                V
                            </div>
                            <span>Vinacon <span className="text-primary">Teach</span></span>
                        </Link>
                        <p className="text-sm text-slate-500 leading-relaxed">
                            Hệ thống đào tạo BIM & Công nghệ Xây dựng hằng đầu Việt Nam. Kiến tạo giá trị thực cho cộng đồng kỹ sư.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Khóa học</h4>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li><Link href="/courses/c1" className="hover:text-primary">Revit Architecture</Link></li>
                            <li><Link href="/courses/c2" className="hover:text-primary">Dynamo Programming</Link></li>
                            <li><Link href="/courses/c3" className="hover:text-primary">AutoCAD Professional</Link></li>
                            <li><Link href="/courses/c4" className="hover:text-primary">Navisworks Manage</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Hỗ trợ</h4>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li><Link href="#" className="hover:text-primary">Trung tâm trợ giúp</Link></li>
                            <li><Link href="#" className="hover:text-primary">Chính sách bảo mật</Link></li>
                            <li><Link href="#" className="hover:text-primary">Điều khoản dịch vụ</Link></li>
                            <li><Link href="#" className="hover:text-primary">Cộng đồng học viên</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Liên hệ</h4>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li>Email: info@vinacon.edu.vn</li>
                            <li>Hotline: 0988 888 888</li>
                            <li>Địa chỉ: 123 Lê Lợi, Q.1, TP.HCM</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t pt-8 text-center text-slate-500 text-sm">
                    © 2024 Vinacon Tech. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
