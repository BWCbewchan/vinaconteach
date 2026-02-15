"use client";

import { courses } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Search, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { LandingFooter } from "@/app/components/LandingFooter";
import { LandingHeader } from "@/app/components/LandingHeader";

export default function CoursesListingPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [levelFilter, setLevelFilter] = useState("all");

    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              course.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesLevel = levelFilter === "all" || course.level === levelFilter;
        return matchesSearch && matchesLevel;
    });

    return (
        <div className="flex min-h-screen flex-col">
            <LandingHeader />

            <main className="flex-1 pt-32 pb-24">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center mb-12 space-y-4">
                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Khóa học BIM Chuyên Nghiệp</h1>
                        <p className="text-xl text-muted-foreground">
                            Nâng cao kỹ năng nghề nghiệp với các khóa học thực chiến từ cơ bản đến nâng cao.
                        </p>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-col md:flex-row gap-4 mb-12 max-w-4xl mx-auto">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                                placeholder="Tìm kiếm khóa học..." 
                                className="pl-10 h-12"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Select value={levelFilter} onValueChange={setLevelFilter}>
                            <SelectTrigger className="w-full md:w-[200px] h-12">
                                <SelectValue placeholder="Trình độ" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Tất cả trình độ</SelectItem>
                                <SelectItem value="Basic">Cơ bản (Basic)</SelectItem>
                                <SelectItem value="Advanced">Nâng cao (Advanced)</SelectItem>
                                <SelectItem value="Professional">Chuyên gia (Professional)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Course Grid */}
                    {filteredCourses.length > 0 ? (
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {filteredCourses.map(course => (
                                <Card key={course.id} className="flex flex-col group overflow-hidden border-border/50 hover:border-border transition-colors shadow-lg hover:shadow-xl duration-300">
                                    <div className="aspect-video relative overflow-hidden bg-muted">
                                        <img
                                            src={course.thumbnail}
                                            alt={course.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute top-3 right-3">
                                            <Badge className="bg-background/80 backdrop-blur text-foreground hover:bg-background/90">{course.level}</Badge>
                                        </div>
                                    </div>
                                    <CardHeader>
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-1 text-yellow-500">
                                                <Star className="w-4 h-4 fill-current" />
                                                <span className="text-sm font-medium text-foreground">{course.rating}</span>
                                            </div>
                                            <span className="font-bold text-primary text-lg">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(course.price)}</span>
                                        </div>
                                        <CardTitle className="line-clamp-2 hover:text-primary transition-colors">
                                            <Link href={`/courses/${course.id}`}>{course.title}</Link>
                                        </CardTitle>
                                        <CardDescription className="line-clamp-2">{course.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1">
                                        <div className="space-y-2 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> <span>{course.modules} Modules</span></div>
                                            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> <span>{course.totalStudents}+ Học viên</span></div>
                                            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> <span>Thời lượng {course.duration}</span></div>
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <Link href={`/courses/${course.id}`} className="w-full">
                                            <Button className="w-full" variant="secondary">Xem chi tiết</Button>
                                        </Link>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <h3 className="text-xl font-bold mb-2">Không tìm thấy khóa học phù hợp</h3>
                            <p className="text-muted-foreground">Vui lòng thử lại với từ khóa hoặc bộ lọc khác.</p>
                            <Button 
                                variant="outline" 
                                className="mt-6"
                                onClick={() => { setSearchTerm(""); setLevelFilter("all"); }}
                            >
                                Xóa bộ lọc
                            </Button>
                        </div>
                    )}
                </div>
            </main>

            <LandingFooter />
        </div>
    );
}
