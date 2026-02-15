"use client";

import { Toast } from "@/app/components/Toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { courses, blogPosts as initialBlogPosts, faqs as initialFaqs, partners as initialPartners, testimonials as initialTestimonials, users } from "@/lib/mock-data";
import {
    BookOpen,
    Briefcase,
    Building2,
    Calendar as CalendarIcon,
    CheckCircle2,
    Clock as ClockIcon,
    Edit3,
    FileText,
    Globe,
    GraduationCap,
    HelpCircle,
    Image as ImageIcon,
    Layout,
    MessageSquare,
    Plus,
    Save,
    Sparkles,
    Star,
    Trash2,
    Upload,
    Users
} from "lucide-react";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import 'react-quill-new/dist/quill.snow.css';

// Import Rich Text Editor dynamically to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

export default function LandingPageAdmin() {
    const [activeTab, setActiveTab] = useState("content");
    const [showToast, setShowToast] = useState(false);
    const [richText, setRichText] = useState("<h2>Về chúng tôi</h2><p>Vinacon Tech là đơn vị đi đầu trong lĩnh vực đào tạo BIM tại Việt Nam...</p>");
    const [testimonials, setTestimonials] = useState(initialTestimonials);
    const [partners, setPartners] = useState(initialPartners);
    const [faqs, setFaqs] = useState(initialFaqs);
    const [blogPosts, setBlogPosts] = useState(initialBlogPosts);

    const handleSave = () => {
        setShowToast(true);
    };

    const quillModules = useMemo(() => ({
        toolbar: [
            [{ header: [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ list: 'ordered' }, { list: 'bullet' }],
            ['link', 'image'],
            ['clean'],
        ],
    }), []);

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-20">
            <div className="flex items-center justify-between border-b pb-6">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">Cấu hình Landing Page</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Tùy chỉnh nội dung, giảng viên và các phần hiển thị trên trang chủ</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">Xem bản nháp</Button>
                    <Button onClick={handleSave} className="gap-2 shadow-lg shadow-primary/20">
                        <Save className="w-4 h-4" /> Xuất bản ngay
                    </Button>
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
                <TabsList className="bg-slate-100 dark:bg-slate-800 p-1.5 h-auto flex-wrap gap-1">
                    <TabsTrigger value="content" className="gap-2 px-4 py-2.5">
                        <Edit3 className="w-4 h-4" /> Nội dung chính
                    </TabsTrigger>
                    <TabsTrigger value="custom-section" className="gap-2 px-4 py-2.5">
                        <Sparkles className="w-4 h-4" /> Section tùy chỉnh
                    </TabsTrigger>
                    <TabsTrigger value="courses" className="gap-2 px-4 py-2.5">
                        <BookOpen className="w-4 h-4" /> Khóa học
                    </TabsTrigger>
                    <TabsTrigger value="blog" className="gap-2 px-4 py-2.5">
                        <FileText className="w-4 h-4" /> Bài viết Blog
                    </TabsTrigger>
                    <TabsTrigger value="instructors" className="gap-2 px-4 py-2.5">
                        <Users className="w-4 h-4" /> Đội ngũ giảng viên
                    </TabsTrigger>
                    <TabsTrigger value="testimonials" className="gap-2 px-4 py-2.5">
                        <MessageSquare className="w-4 h-4" /> Cảm nhận học viên
                    </TabsTrigger>
                    <TabsTrigger value="partners" className="gap-2 px-4 py-2.5">
                        <Building2 className="w-4 h-4" /> Đối tác
                    </TabsTrigger>
                    <TabsTrigger value="faqs" className="gap-2 px-4 py-2.5">
                        <HelpCircle className="w-4 h-4" /> Câu hỏi thường gặp
                    </TabsTrigger>
                    <TabsTrigger value="seo" className="gap-2 px-4 py-2.5">
                        <Globe className="w-4 h-4" /> SEO & Footer
                    </TabsTrigger>
                </TabsList>

                {/* Main Content Tab */}
                <TabsContent value="content" className="space-y-8 animate-in fade-in duration-500">
                    <div className="grid md:grid-cols-2 gap-8">
                        <Card className="shadow-sm border-slate-200">
                            <CardHeader className="border-b bg-slate-50/50">
                                <CardTitle className="flex items-center gap-2"><Layout className="w-5 h-5 text-primary" /> Hero Section</CardTitle>
                                <CardDescription>Phần đầu trang gây ấn tượng mạnh</CardDescription>
                            </CardHeader>
                            <CardContent className="p-6 space-y-6">
                                <div className="grid gap-3">
                                    <label className="text-sm font-bold text-slate-700">Tiêu đề chính (H1)</label>
                                    <Input className="font-semibold" defaultValue="Làm chủ công nghệ BIM - Kiến tạo tương lai" />
                                </div>
                                <div className="grid gap-3">
                                    <label className="text-sm font-bold text-slate-700">Mô tả chi tiết</label>
                                    <Textarea
                                        defaultValue="Hệ thống đào tạo hàng đầu về Revit, Dynamo, Tekla và quản lý dự án xây dựng. Hơn 5000+ kỹ sư đã tốt nghiệp và thành công."
                                        rows={4}
                                        className="resize-none"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <label className="text-sm font-bold text-slate-700">Nút hành động</label>
                                        <Input defaultValue="Bắt đầu học ngay" />
                                    </div>
                                    <div className="grid gap-2">
                                        <label className="text-sm font-bold text-slate-700">Nút tìm hiểu</label>
                                        <Input defaultValue="Xem khóa học" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="space-y-8">
                            <Card className="shadow-sm border-slate-200">
                                <CardHeader className="border-b bg-slate-50/50">
                                    <CardTitle className="text-lg">Banner nổi bật</CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="grid gap-3">
                                        <label className="text-sm font-bold text-slate-700">Nội dung thông báo (Rich)</label>
                                        <Input defaultValue="🎉 Khai giảng khóa BIM Manager K15 - Đăng ký ngay!" />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="shadow-sm border-slate-200">
                                <CardHeader className="border-b bg-slate-50/50">
                                    <CardTitle className="text-lg">Thống kê ấn tượng</CardTitle>
                                </CardHeader>
                                <CardContent className="p-6 grid grid-cols-2 gap-4">
                                    <div className="p-3 bg-slate-50 rounded-xl border">
                                        <p className="text-xs font-bold text-slate-400">Học viên</p>
                                        <Input className="p-0 h-8 font-bold text-xl border-none shadow-none focus-visible:ring-0" defaultValue="5000+" />
                                    </div>
                                    <div className="p-3 bg-slate-50 rounded-xl border">
                                        <p className="text-xs font-bold text-slate-400">Khóa học</p>
                                        <Input className="p-0 h-8 font-bold text-xl border-none shadow-none focus-visible:ring-0" defaultValue="50+" />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>

                {/* Custom Rich Text Section */}
                <TabsContent value="custom-section" className="space-y-6 animate-in fade-in duration-500">
                    <Card className="shadow-lg border-slate-200 overflow-hidden">
                        <CardHeader className="bg-slate-900 text-white p-8">
                            <div className="flex justify-between items-center">
                                <div>
                                    <CardTitle className="text-2xl font-bold">Section Tùy chỉnh (Rich Content)</CardTitle>
                                    <CardDescription className="text-slate-400 mt-1">Sử dụng trình soạn thảo để thiết kế nội dung phức tạp, chèn ảnh, video hoặc bảng biểu.</CardDescription>
                                </div>
                                <Badge className="bg-primary/20 text-primary border-none">Tính năng mới</Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="h-[500px] flex flex-col">
                                <ReactQuill
                                    theme="snow"
                                    value={richText}
                                    onChange={setRichText}
                                    modules={quillModules}
                                    className="flex-1 h-full"
                                />
                            </div>
                        </CardContent>
                        <div className="p-4 bg-slate-50 border-t text-xs text-slate-500 flex items-center gap-2">
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Bạn có thể copy trực tiếp hình ảnh hoặc nội dung từ Word/Web vào đây.
                        </div>
                    </Card>
                </TabsContent>

                {/* Courses Tab */}
                <TabsContent value="courses" className="space-y-8 animate-in fade-in duration-500">
                    <div className="grid gap-8">
                        {courses.map(course => (
                            <Card key={course.id} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex flex-col lg:flex-row">
                                    <div className="w-full lg:w-80 h-64 lg:h-auto bg-slate-100 relative group">
                                        <img src={course.thumbnail} className="w-full h-full object-cover" alt={course.title} />
                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button variant="secondary" className="gap-2">
                                                <ImageIcon className="w-4 h-4" /> Thay ảnh bìa
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="flex-1 p-8 space-y-6">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <h3 className="text-2xl font-bold text-slate-900">{course.title}</h3>
                                                <div className="flex gap-2">
                                                    <Badge variant="secondary" className="bg-primary/10 text-primary">{course.level}</Badge>
                                                    <Badge variant="outline">{course.code}</Badge>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50 rounded-full">
                                                <Trash2 className="w-5 h-5" />
                                            </Button>
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-slate-700">Học phí (Hiển thị)</label>
                                                <Input type="number" defaultValue={course.price} className="font-bold text-lg text-primary" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-slate-700">Thời lượng khóa học</label>
                                                <Input defaultValue={course.duration} />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700">Giới thiệu ngắn gọn (Full Description)</label>
                                            <Textarea defaultValue={course.fullDescription} rows={4} className="resize-none" />
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full py-12 border-dashed border-2 rounded-2xl hover:bg-slate-50 gap-3 text-slate-500 font-bold">
                            <Plus className="w-6 h-6" /> Thêm khóa học mới vào Landing Page
                        </Button>
                    </div>
                </TabsContent>

                {/* Blog Tab */}
                <TabsContent value="blog" className="space-y-8 animate-in fade-in duration-500">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold">Danh sách bài viết</h2>
                        <Button className="gap-2"><Plus className="w-4 h-4" /> Viết bài mới</Button>
                    </div>
                    <div className="grid gap-6">
                        {blogPosts.map((post) => (
                            <Card key={post.id} className="overflow-hidden shadow-sm border-slate-200">
                                <div className="flex flex-col md:flex-row">
                                    <div className="w-full md:w-48 h-32 md:h-auto bg-slate-100 relative">
                                        <img src={post.thumbnail} className="w-full h-full object-cover" alt={post.title} />
                                    </div>
                                    <div className="flex-1 p-6 space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">{post.category}</Badge>
                                                <h3 className="text-lg font-bold">{post.title}</h3>
                                                <div className="flex gap-4 text-xs text-slate-400">
                                                    <span className="flex items-center gap-1"><CalendarIcon className="w-3 h-3" /> {post.date}</span>
                                                    <span className="flex items-center gap-1"><ClockIcon className="w-3 h-3" /> {post.readTime}</span>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary"><Edit3 className="w-4 h-4" /></Button>
                                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></Button>
                                            </div>
                                        </div>
                                        <p className="text-sm text-slate-500 line-clamp-2">{post.excerpt}</p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Example of Blog Editor (would be a modal or separate view usually) */}
                    <Card className="border-2 border-primary/20 shadow-xl">
                        <CardHeader className="bg-primary/5">
                            <CardTitle className="text-lg flex items-center gap-2"><Plus className="w-5 h-5" /> Soạn thảo bài viết mới</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold">Tiêu đề bài viết</label>
                                    <Input placeholder="Nhập tiêu đề hấp dẫn..." />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold">Danh mục</label>
                                    <Input placeholder="Kỹ thuật, BIM, Tin tức..." />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Mô tả ngắn (Excerpt)</label>
                                <Textarea placeholder="Tóm tắt nội dung bài viết..." rows={2} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Nội dung bài viết</label>
                                <div className="h-[400px] flex flex-col border rounded-md overflow-hidden">
                                    <ReactQuill
                                        theme="snow"
                                        modules={quillModules}
                                        className="flex-1"
                                        placeholder="Bắt đầu viết nội dung tại đây..."
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3">
                                <Button variant="outline">Lưu nháp</Button>
                                <Button>Đăng bài viết</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Instructors Tab - Advanced Details */}
                <TabsContent value="instructors" className="space-y-8 animate-in fade-in duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {users.filter(u => u.role === 'teacher').map(teacher => (
                            <Card key={teacher.id} className="shadow-sm border-slate-200">
                                <CardHeader className="pb-4">
                                    <div className="flex gap-6 items-center">
                                        <div className="relative group shrink-0">
                                            <div className="size-24 rounded-2xl overflow-hidden border-2 border-slate-100 shadow-lg">
                                                <img src={teacher.avatar} className="w-full h-full object-cover" alt={teacher.name} />
                                            </div>
                                            <Button size="icon" variant="secondary" className="absolute -bottom-2 -right-2 rounded-full size-8 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Upload className="w-3 h-3" />
                                            </Button>
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <Input className="text-xl font-bold p-0 h-auto border-none focus-visible:ring-0" defaultValue={teacher.name} />
                                            <Input className="text-sm text-slate-500 p-0 h-auto border-none focus-visible:ring-0" defaultValue="Senior BIM Coordinator" />
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6 pt-0">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                                            <GraduationCap className="w-4 h-4" /> Bằng cấp & Chứng chỉ
                                        </div>
                                        <div className="space-y-2">
                                            {teacher.education?.map((edu, idx) => (
                                                <div key={idx} className="flex gap-3 items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-bold truncate">{edu.degree}</p>
                                                        <p className="text-xs text-slate-400">{edu.school} • {edu.year}</p>
                                                    </div>
                                                    <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-300 hover:text-red-500"><Trash2 className="w-3 h-3" /></Button>
                                                </div>
                                            ))}
                                            <Button variant="ghost" className="w-full h-9 border-dashed border text-xs gap-2 text-slate-400">
                                                <Plus className="w-3 h-3" /> Thêm bằng cấp
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                                            <Briefcase className="w-4 h-4" /> Kinh nghiệm làm việc
                                        </div>
                                        <div className="space-y-2">
                                            {teacher.experience?.map((exp, idx) => (
                                                <div key={idx} className="flex gap-3 items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-bold truncate">{exp.position}</p>
                                                        <p className="text-xs text-slate-400">{exp.company} • {exp.duration}</p>
                                                    </div>
                                                    <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-300 hover:text-red-500"><Trash2 className="w-3 h-3" /></Button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid gap-2">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Giới thiệu bản thân (Bio)</label>
                                        <Textarea defaultValue={teacher.bio} className="text-sm resize-none" rows={3} />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                {/* Testimonials Tab */}
                <TabsContent value="testimonials" className="space-y-8 animate-in fade-in duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {testimonials.map((t) => (
                            <Card key={t.id} className="shadow-sm border-slate-200">
                                <CardContent className="p-6 space-y-4">
                                    <div className="flex gap-4 items-center">
                                        <div className="size-14 rounded-full overflow-hidden border shadow-sm">
                                            <img src={t.avatar} className="w-full h-full object-cover" alt={t.name} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <Input className="font-bold p-0 h-auto border-none focus-visible:ring-0" defaultValue={t.name} />
                                            <Input className="text-xs text-slate-500 p-0 h-auto border-none focus-visible:ring-0" defaultValue={t.role} />
                                        </div>
                                        <div className="flex items-center gap-1 text-yellow-500">
                                            <Star className="w-4 h-4 fill-current" />
                                            <span className="text-sm font-bold">{t.rating}</span>
                                        </div>
                                    </div>
                                    <Textarea defaultValue={t.content} rows={3} className="text-sm italic text-slate-600 resize-none" />
                                    <div className="flex justify-end">
                                        <Button variant="ghost" size="sm" className="text-red-500 gap-2 h-8 px-2">
                                            <Trash2 className="w-3.5 h-3.5" /> Xóa phản hồi
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="h-full py-12 border-dashed border-2 rounded-2xl flex-col gap-3 text-slate-400">
                            <div className="size-10 rounded-full bg-slate-100 flex items-center justify-center">
                                <Plus className="w-6 h-6" />
                            </div>
                            <span className="font-bold">Thêm cảm nhận mới</span>
                        </Button>
                    </div>
                </TabsContent>

                {/* Partners Tab */}
                <TabsContent value="partners" className="space-y-8 animate-in fade-in duration-500">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {partners.map((p) => (
                            <Card key={p.id} className="group relative overflow-hidden aspect-square flex items-center justify-center p-6 hover:border-primary transition-colors">
                                <img src={p.logo} className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all" alt={p.name} />
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="destructive" size="icon" className="size-8 rounded-full">
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </Card>
                        ))}
                        <Button variant="outline" className="aspect-square border-dashed border-2 rounded-2xl flex-col gap-2 text-slate-400">
                            <Plus className="w-6 h-6" />
                            <span className="text-xs font-bold uppercase tracking-tighter">Thêm đối tác</span>
                        </Button>
                    </div>
                </TabsContent>

                {/* FAQ Tab */}
                <TabsContent value="faqs" className="space-y-8 animate-in fade-in duration-500">
                    <Card className="shadow-sm border-slate-200">
                        <CardHeader className="border-b bg-slate-50/50">
                            <CardTitle>Quản lý Câu hỏi thường gặp (FAQs)</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            {faqs.map((f) => (
                                <div key={f.id} className="p-4 border rounded-xl space-y-3 relative group">
                                    <div className="grid gap-2">
                                        <label className="text-xs font-bold text-slate-400 uppercase">Câu hỏi</label>
                                        <Input defaultValue={f.question} className="font-bold" />
                                    </div>
                                    <div className="grid gap-2">
                                        <label className="text-xs font-bold text-slate-400 uppercase">Câu trả lời</label>
                                        <Textarea defaultValue={f.answer} rows={2} />
                                    </div>
                                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            ))}
                            <Button variant="outline" className="w-full border-dashed gap-2">
                                <Plus className="w-4 h-4" /> Thêm câu hỏi mới
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* SEO Tab */}
                <TabsContent value="seo" className="space-y-8 animate-in fade-in duration-500">
                    <div className="grid md:grid-cols-2 gap-8">
                        <Card className="shadow-sm border-slate-200">
                            <CardHeader className="border-b bg-slate-50/50">
                                <CardTitle className="text-lg">Cấu hình SEO Google</CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-6">
                                <div className="grid gap-3">
                                    <label className="text-sm font-bold text-slate-700">Meta Title</label>
                                    <Input defaultValue="Vinacon Tech - Đào tạo BIM & Công nghệ Xây dựng" />
                                </div>
                                <div className="grid gap-3">
                                    <label className="text-sm font-bold text-slate-700">Meta Description</label>
                                    <Textarea
                                        defaultValue="Học Revit, Dynamo, Tekla thực chiến tại Vinacon Tech. Đội ngũ giảng viên chuyên gia, giáo trình chuẩn quốc tế."
                                        rows={4}
                                    />
                                </div>
                                <div className="grid gap-3">
                                    <label className="text-sm font-bold text-slate-700">Từ khóa chính (Keywords)</label>
                                    <Input defaultValue="bim, revit, dynamo, tekla, đào tạo xây dựng, vinacon" />
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="shadow-sm border-slate-200">
                            <CardHeader className="border-b bg-slate-50/50">
                                <CardTitle className="text-lg">Thông tin liên hệ Footer</CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-6">
                                <div className="grid gap-3">
                                    <label className="text-sm font-bold text-slate-700">Địa chỉ trụ sở</label>
                                    <Input defaultValue="123 Lê Lợi, Quận 1, TP. Hồ Chí Minh" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <label className="text-sm font-bold text-slate-700">Email</label>
                                        <Input defaultValue="info@vinacon.edu.vn" />
                                    </div>
                                    <div className="grid gap-2">
                                        <label className="text-sm font-bold text-slate-700">Hotline</label>
                                        <Input defaultValue="0988 888 888" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>

            <Toast
                isVisible={showToast}
                onClose={() => setShowToast(false)}
                variant="success"
                title="Đã lưu thành công"
                message="Nội dung Landing Page đã được cập nhật và đồng bộ toàn hệ thống."
            />
        </div>
    );
}
