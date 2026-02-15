"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Course, courses as initialCourses } from "@/lib/mock-data";
import { Edit, GraduationCap, Layers, Plus, Star, Trash2 } from "lucide-react";
import { useState } from "react";

export default function CoursesPage() {
    const [courseList, setCourseList] = useState<Course[]>(initialCourses);
    const [isOpen, setIsOpen] = useState(false);
    const [newCourse, setNewCourse] = useState({ title: '', code: '', description: '', level: 'Basic' as Course['level'], price: 0, duration: '', modules: 6 });

    const handleAdd = () => {
        const course: Course = {
            id: `c_${Date.now()}`, ...newCourse,
            thumbnail: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=60',
            totalStudents: 0, rating: 0,
        };
        setCourseList(prev => [...prev, course]);
        setNewCourse({ title: '', code: '', description: '', level: 'Basic', price: 0, duration: '', modules: 6 });
        setIsOpen(false);
    };

    const handleDelete = (id: string) => {
        setCourseList(prev => prev.filter(c => c.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Quản lý Bộ môn</h1>
                    <p className="text-muted-foreground mt-1">Tạo và quản lý các bộ môn / khóa học</p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2 h-4 w-4" /> Tạo Bộ môn</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Tạo Bộ môn mới</DialogTitle>
                            <DialogDescription>Điền thông tin bộ môn / khóa học.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Tên bộ môn *</Label>
                                    <Input placeholder="Revit Architecture" value={newCourse.title} onChange={e => setNewCourse(p => ({ ...p, title: e.target.value }))} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Mã *</Label>
                                    <Input placeholder="RVT" value={newCourse.code} onChange={e => setNewCourse(p => ({ ...p, code: e.target.value }))} />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Mô tả</Label>
                                <Textarea placeholder="Mô tả chi tiết..." value={newCourse.description} onChange={e => setNewCourse(p => ({ ...p, description: e.target.value }))} rows={3} />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="grid gap-2">
                                    <Label>Cấp độ</Label>
                                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newCourse.level} onChange={e => setNewCourse(p => ({ ...p, level: e.target.value as Course['level'] }))}>
                                        <option value="Basic">Basic</option>
                                        <option value="Advanced">Advanced</option>
                                        <option value="Professional">Professional</option>
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Học phí (VNĐ)</Label>
                                    <Input type="number" value={newCourse.price} onChange={e => setNewCourse(p => ({ ...p, price: Number(e.target.value) }))} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Thời lượng</Label>
                                    <Input placeholder="3 months" value={newCourse.duration} onChange={e => setNewCourse(p => ({ ...p, duration: e.target.value }))} />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Số modules</Label>
                                <Input type="number" min={1} value={newCourse.modules} onChange={e => setNewCourse(p => ({ ...p, modules: Number(e.target.value) }))} />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsOpen(false)}>Hủy</Button>
                            <Button onClick={handleAdd} disabled={!newCourse.title || !newCourse.code}>Tạo</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Course Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {courseList.map(course => (
                    <Card key={course.id} className="flex flex-col">
                        <div className="aspect-video relative overflow-hidden rounded-t-lg">
                            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                            <Badge className="absolute top-3 left-3">{course.level}</Badge>
                        </div>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <CardTitle className="text-lg">{course.title}</CardTitle>
                                <span className="font-bold text-primary whitespace-nowrap">{(course.price / 1000000).toFixed(1)}M đ</span>
                            </div>
                            <CardDescription className="line-clamp-2">{course.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1"><Layers className="h-3 w-3" /> {course.modules} modules</span>
                                <span className="flex items-center gap-1"><GraduationCap className="h-3 w-3" /> {course.totalStudents} HV</span>
                                {course.rating > 0 && <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> {course.rating}</span>}
                            </div>
                        </CardContent>
                        <CardFooter className="flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1"><Edit className="mr-1 h-3 w-3" /> Sửa</Button>
                            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDelete(course.id)}>
                                <Trash2 className="h-3 w-3" />
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
