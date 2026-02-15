"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getClassesByTeacher, getCourseById, tickets, users } from "@/lib/mock-data";
import { BookOpen, CalendarDays, Ticket, Users } from "lucide-react";

const CURRENT_TEACHER_ID = 'u2';

export default function TeacherDashboard() {
    const myClasses = getClassesByTeacher(CURRENT_TEACHER_ID);
    const totalStudents = myClasses.reduce((sum, c) => sum + c.students.length, 0);
    const ongoingClasses = myClasses.filter(c => c.status === 'Ongoing').length;
    const myTickets = tickets.filter(t => t.from === CURRENT_TEACHER_ID && t.status === 'pending').length;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground mt-1">Xin chào, {users.find(u => u.id === CURRENT_TEACHER_ID)?.name}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tổng lớp dạy</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{myClasses.length}</div>
                        <p className="text-xs text-muted-foreground">{ongoingClasses} đang diễn ra</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Học viên</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{totalStudents}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Lớp sắp tới</CardTitle>
                        <CalendarDays className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-blue-600">{myClasses.filter(c => c.status === 'Upcoming').length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tickets chờ</CardTitle>
                        <Ticket className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-yellow-600">{myTickets}</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Lớp học của tôi</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Mã lớp</TableHead>
                                <TableHead>Bộ môn</TableHead>
                                <TableHead>Lịch</TableHead>
                                <TableHead>HV</TableHead>
                                <TableHead>Trạng thái</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {myClasses.map(cls => {
                                const course = getCourseById(cls.courseId);
                                return (
                                    <TableRow key={cls.id}>
                                        <TableCell className="font-medium">{cls.code}</TableCell>
                                        <TableCell>{course?.title}</TableCell>
                                        <TableCell className="text-sm">{cls.schedule}</TableCell>
                                        <TableCell>{cls.students.length}</TableCell>
                                        <TableCell>
                                            <Badge variant={cls.status === 'Ongoing' ? 'default' : cls.status === 'Completed' ? 'secondary' : 'outline'}>{cls.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
