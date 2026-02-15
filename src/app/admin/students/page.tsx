"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { classes, getCourseById, UserData, users } from "@/lib/mock-data";
import { GraduationCap, Mail, Phone, Plus, Search, ToggleLeft, ToggleRight, UserCheck, UserMinus } from "lucide-react";
import { useState } from "react";

export default function StudentsPage() {
    const [studentList, setStudentList] = useState<UserData[]>(users.filter(u => u.role === 'student'));
    const [searchQuery, setSearchQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [newStudent, setNewStudent] = useState({ name: '', email: '', phone: '', address: '', facebook: '' });

    const filtered = studentList.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.phone.includes(searchQuery)
    );

    const getStudentClasses = (studentId: string) => {
        return classes.filter(c => c.students.includes(studentId)).map(c => {
            const course = getCourseById(c.courseId);
            return course ? `${course.title} (${c.code})` : c.code;
        });
    };

    const handleToggleStatus = (id: string) => {
        setStudentList(prev => prev.map(s =>
            s.id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s
        ));
    };

    const handleAdd = () => {
        const student: UserData = {
            id: `u_s_${Date.now()}`,
            ...newStudent,
            status: 'active',
            role: 'student',
            avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
        };
        setStudentList(prev => [...prev, student]);
        setNewStudent({ name: '', email: '', phone: '', address: '', facebook: '' });
        setIsOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Quản lý Học viên</h1>
                    <p className="text-muted-foreground mt-1">Quản lý thông tin, lớp học và trạng thái của học viên</p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2 h-4 w-4" /> Thêm Học viên</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Thêm Học viên mới</DialogTitle>
                            <DialogDescription>Điền đầy đủ thông tin học viên bên dưới.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label>Họ và tên *</Label>
                                <Input placeholder="Nguyễn Văn A" value={newStudent.name} onChange={e => setNewStudent(p => ({ ...p, name: e.target.value }))} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Email *</Label>
                                    <Input type="email" placeholder="email@gmail.com" value={newStudent.email} onChange={e => setNewStudent(p => ({ ...p, email: e.target.value }))} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Số điện thoại *</Label>
                                    <Input placeholder="0901234567" value={newStudent.phone} onChange={e => setNewStudent(p => ({ ...p, phone: e.target.value }))} />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Địa chỉ</Label>
                                <Input placeholder="123 Nguyễn Trãi, Q1, HCM" value={newStudent.address} onChange={e => setNewStudent(p => ({ ...p, address: e.target.value }))} />
                            </div>
                            <div className="grid gap-2">
                                <Label>Facebook cá nhân</Label>
                                <Input placeholder="fb.com/username" value={newStudent.facebook} onChange={e => setNewStudent(p => ({ ...p, facebook: e.target.value }))} />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsOpen(false)}>Hủy</Button>
                            <Button onClick={handleAdd} disabled={!newStudent.name || !newStudent.email || !newStudent.phone}>Thêm</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tổng Học viên</CardTitle>
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{studentList.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Đang học</CardTitle>
                        <UserCheck className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-600">{studentList.filter(s => s.status === 'active').length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Nghỉ học / Inactive</CardTitle>
                        <UserMinus className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-red-600">{studentList.filter(s => s.status === 'inactive').length}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Search + Table */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="relative flex-1 max-w-sm">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Tìm theo tên, email, SĐT..." className="pl-9" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Học viên</TableHead>
                                <TableHead>Liên hệ</TableHead>
                                <TableHead>Lớp đang học</TableHead>
                                <TableHead>Trạng thái</TableHead>
                                <TableHead className="text-right">Hành động</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map(student => {
                                const studentClasses = getStudentClasses(student.id);
                                return (
                                    <TableRow key={student.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-sm">
                                                    {student.name.split(' ').pop()?.[0]}
                                                </div>
                                                <div>
                                                    <p className="font-medium">{student.name}</p>
                                                    <p className="text-xs text-muted-foreground">{student.address || '—'}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-1 text-sm"><Mail className="h-3 w-3" /> {student.email}</div>
                                                <div className="flex items-center gap-1 text-sm"><Phone className="h-3 w-3" /> {student.phone}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {studentClasses.length > 0 ? (
                                                <div className="space-y-1">
                                                    {studentClasses.map((cls, i) => (
                                                        <Badge key={i} variant="outline" className="text-xs block w-fit">{cls}</Badge>
                                                    ))}
                                                </div>
                                            ) : (
                                                <span className="text-muted-foreground text-sm">Chưa có lớp</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={student.status === 'active' ? 'default' : 'secondary'}>
                                                {student.status === 'active' ? 'Active' : 'Inactive'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" onClick={() => handleToggleStatus(student.id)}>
                                                {student.status === 'active' ? <ToggleRight className="h-4 w-4 text-green-500" /> : <ToggleLeft className="h-4 w-4 text-gray-400" />}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                    {filtered.length === 0 && (
                        <p className="text-center text-muted-foreground py-8">Không tìm thấy học viên.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
