"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getClassesByTeacher, UserData, users } from "@/lib/mock-data";
import { Download, Mail, Phone, Search } from "lucide-react";
import { useState } from "react";

const CURRENT_TEACHER_ID = 'u2';

export default function TeacherStudentsPage() {
    const myClasses = getClassesByTeacher(CURRENT_TEACHER_ID);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterClass, setFilterClass] = useState('all');

    // Get all unique student IDs from teacher's classes
    const studentIds = Array.from(new Set(myClasses.flatMap(c => c.students)));

    const studentsData = studentIds.map(sid => {
        const student = users.find(u => u.id === sid);
        const enrolledClass = myClasses.find(c => c.students.includes(sid));
        return { ...student, enrolledClass } as UserData & { enrolledClass: typeof myClasses[0] | undefined };
    }).filter(s => s.id); // filter out undefined if any

    const filteredStudents = studentsData.filter(s => {
        if (filterClass !== 'all' && s.enrolledClass?.id !== filterClass) return false;
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            return s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || s.phone.includes(q);
        }
        return true;
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Danh sách Học viên</h1>
                    <p className="text-muted-foreground mt-1">Quản lý học viên trong các lớp đang dạy</p>
                </div>
                <Button variant="outline"><Download className="w-4 h-4 mr-2" /> Xuất danh sách</Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Tìm tên, email, SĐT..." className="pl-8" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                </div>
                <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={filterClass} onChange={e => setFilterClass(e.target.value)}>
                    <option value="all">Tất cả lớp</option>
                    {myClasses.map(c => <option key={c.id} value={c.id}>{c.code}</option>)}
                </select>
            </div>

            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Học viên</TableHead>
                                <TableHead>Liên hệ</TableHead>
                                <TableHead>Lớp học</TableHead>
                                <TableHead>Trạng thái</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredStudents.map((student) => (
                                <TableRow key={student.id}>
                                    <TableCell className="font-medium flex items-center gap-3">
                                        <Avatar className="w-9 h-9">
                                            <AvatarImage src={student.avatar} />
                                            <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{student.name}</p>
                                            <p className="text-xs text-muted-foreground">{student.address}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-1 text-sm"><Mail className="h-3 w-3 text-muted-foreground" /> {student.email}</div>
                                            <div className="flex items-center gap-1 text-sm"><Phone className="h-3 w-3 text-muted-foreground" /> {student.phone}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <span className="font-medium text-primary">{student.enrolledClass?.code}</span>
                                    </TableCell>
                                    <TableCell>
                                        <span className={`text-xs px-2 py-1 rounded-full ${student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                            {student.status === 'active' ? 'Đang học' : 'Bảo lưu/Nghỉ'}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" title="Gửi email"><Mail className="w-4 h-4" /></Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    {filteredStudents.length === 0 && <p className="text-center text-muted-foreground py-8">Không tìm thấy học viên.</p>}
                </CardContent>
            </Card>
        </div>
    );
}
