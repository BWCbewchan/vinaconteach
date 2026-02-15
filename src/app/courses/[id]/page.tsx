"use client";

import { LandingFooter } from "@/app/components/LandingFooter";
import { LandingHeader } from "@/app/components/LandingHeader";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { courses } from "@/lib/mock-data";
import {
    ArrowLeft,
    CheckCircle2,
    ChevronRight,
    Clock,
    PlayCircle,
    Star,
    Users
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";


export default function CourseDetailPage() {
    const params = useParams();
    const router = useRouter();
    const courseId = params.id as string;
    const course = courses.find(c => c.id === courseId);

    if (!course) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <h1 className="text-2xl font-bold">Không tìm thấy khóa học</h1>
                <Button onClick={() => router.push("/")} className="mt-4">Quay lại trang chủ</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Navigation */}
            <LandingHeader />

            <main className="pb-24">
                {/* Hero Detail Section */}
                <section className="bg-slate-50 dark:bg-slate-900/50 py-16">
                    <div className="container">
                        <Link href="/courses" className="inline-flex items-center text-sm text-slate-500 hover:text-primary mb-8 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Quay lại danh sách khóa học
                        </Link>
                        
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <div className="flex gap-2">
                                    <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-none px-3">{course.level}</Badge>
                                    <Badge variant="outline" className="px-3">BIM Technology</Badge>
                                </div>
                                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                                    {course.title}
                                </h1>
                                <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
                                    {course.fullDescription || course.description}
                                </p>
                                
                                <div className="flex flex-wrap gap-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="size-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                                            <Star className="w-5 h-5 fill-current" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">{course.rating}</p>
                                            <p className="text-xs text-slate-400">Đánh giá</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                            <Users className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">{course.totalStudents}+</p>
                                            <p className="text-xs text-slate-400">Học viên</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="size-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">{course.duration}</p>
                                            <p className="text-xs text-slate-400">Thời lượng</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                    <Button size="lg" className="h-14 px-10 text-lg shadow-xl shadow-primary/20">
                                        Đăng ký tư vấn ngay
                                    </Button>
                                    <Button size="lg" variant="outline" className="h-14 px-10 text-lg bg-white dark:bg-slate-950">
                                        Tải đề cương chi tiết
                                    </Button>
                                </div>
                            </div>
                            
                            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800">
                                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center group cursor-pointer">
                                    <div className="size-20 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white scale-100 group-hover:scale-110 transition-transform">
                                        <PlayCircle className="w-10 h-10 fill-white" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Benefits & Curriculum */}
                <section className="py-24">
                    <div className="container">
                        <div className="grid lg:grid-cols-3 gap-12">
                            {/* Left: Content */}
                            <div className="lg:col-span-2 space-y-16">
                                <div>
                                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                        <div className="w-1.5 h-8 bg-primary rounded-full" />
                                        Bạn sẽ đạt được gì?
                                    </h2>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {(course.benefits || [
                                            'Làm chủ công nghệ BIM hiện đại',
                                            'Nâng cao thu nhập và cơ hội nghề nghiệp',
                                            'Sở hữu chứng chỉ uy tín từ Vinacon',
                                            'Hỗ trợ trọn đời từ cộng đồng giảng viên'
                                        ]).map((benefit, i) => (
                                            <div key={i} className="flex gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{benefit}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                        <div className="w-1.5 h-8 bg-primary rounded-full" />
                                        Nội dung khóa học
                                    </h2>
                                    <Accordion type="single" collapsible className="w-full space-y-4">
                                        {(course.curriculumOverview || [
                                            { title: 'Chương 1: Tổng quan và Cơ bản', content: 'Làm quen với giao diện và các khái niệm nền tảng.' },
                                            { title: 'Chương 2: Kỹ năng chuyên sâu', content: 'Đi sâu vào các công cụ nâng cao và quy trình thực tế.' },
                                            { title: 'Chương 3: Thực hành dự án', content: 'Áp dụng kiến thức vào đồ án thực tế cuối khóa.' }
                                        ]).map((item, i) => (
                                            <AccordionItem key={i} value={`item-${i}`} className="border rounded-2xl px-6 bg-white dark:bg-slate-950">
                                                <AccordionTrigger className="hover:no-underline py-5 text-lg font-bold">
                                                    {item.title}
                                                </AccordionTrigger>
                                                <AccordionContent className="pb-6 text-slate-500 dark:text-slate-400 text-base leading-relaxed">
                                                    {item.content}
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </div>
                            </div>

                            {/* Right: Sidebar Info */}
                            <div className="space-y-8">
                                <Card className="rounded-3xl border-none shadow-2xl shadow-primary/5 bg-primary p-8 text-primary-foreground">
                                    <h3 className="text-xl font-bold mb-6">Đăng ký giữ chỗ</h3>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center py-3 border-b border-white/10">
                                            <span className="opacity-70">Học phí</span>
                                            <span className="text-2xl font-bold">
                                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(course.price)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center py-3 border-b border-white/10">
                                            <span className="opacity-70">Hình thức</span>
                                            <span className="font-bold">Online/Offline</span>
                                        </div>
                                        <div className="flex justify-between items-center py-3 border-b border-white/10">
                                            <span className="opacity-70">Lịch học</span>
                                            <span className="font-bold">Tối 2-4-6 hoặc 3-5-7</span>
                                        </div>
                                        <Button className="w-full h-12 bg-white text-primary hover:bg-slate-50 font-bold text-lg rounded-xl mt-4">
                                            Đăng ký ngay
                                        </Button>
                                        <p className="text-[11px] text-center opacity-60 mt-2 italic">
                                            * Ưu đãi 10% khi đăng ký theo nhóm 3 người
                                        </p>
                                    </div>
                                </Card>

                                <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 space-y-6">
                                    <h3 className="font-bold text-lg">Khóa học dành cho ai?</h3>
                                    <ul className="space-y-3">
                                        {(course.targetAudience || [
                                            'Sinh viên khối kỹ thuật',
                                            'Kỹ sư đang làm việc thực tế',
                                            'Quản lý dự án xây dựng'
                                        ]).map((target, i) => (
                                            <li key={i} className="flex gap-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                                                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                {target}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <LandingFooter />
        </div>
    );
}
