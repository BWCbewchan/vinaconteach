"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { classes, courses, getCourseById, getUserById, leads, tickets, users } from "@/lib/mock-data";
import { BookOpen, Building2, DollarSign, GraduationCap, Ticket, TrendingUp, Users } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
    const studentCount = users.filter(u => u.role === 'student').length;
    const teacherCount = users.filter(u => u.role === 'teacher').length;
    const activeClasses = classes.filter(c => c.status === 'Ongoing').length;
    const pendingTickets = tickets.filter(t => t.status === 'pending').length;
    const totalRevenue = courses.reduce((sum, c) => sum + c.price * c.totalStudents, 0);
    const recentClasses = classes.slice(0, 5);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground mt-1">Tổng quan hệ thống Vinacon Institute</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Bộ môn</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{courses.length}</div>
                        <p className="text-xs text-muted-foreground">{courses.filter(c => c.level === 'Professional').length} Professional</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Lớp học</CardTitle>
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{classes.length}</div>
                        <p className="text-xs text-muted-foreground">{activeClasses} đang diễn ra</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Học viên</CardTitle>
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{studentCount}</div>
                        <p className="text-xs text-muted-foreground">{teacherCount} giáo viên</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tickets chờ</CardTitle>
                        <Ticket className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{pendingTickets}</div>
                        <Link href="/admin/tickets" className="text-xs text-primary hover:underline">Xem chi tiết →</Link>
                    </CardContent>
                </Card>
            </div>

            {/* CRM Quick Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Leads mới</CardTitle>
                        <Users className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{leads.filter(l => l.status === 'New').length}</div>
                        <p className="text-xs text-muted-foreground">tổng {leads.length} leads</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tỷ lệ chuyển đổi</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{Math.round((leads.filter(l => l.status === 'Converted').length / leads.length) * 100)}%</div>
                        <p className="text-xs text-muted-foreground">{leads.filter(l => l.status === 'Converted').length} converted</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Doanh thu ước tính</CardTitle>
                        <DollarSign className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{(totalRevenue / 1000000).toFixed(0)}M đ</div>
                        <p className="text-xs text-muted-foreground">từ {courses.length} bộ môn</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Classes */}
            <Card>
                <CardHeader>
                    <CardTitle>Lớp học gần đây</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Mã lớp</TableHead>
                                <TableHead>Bộ môn</TableHead>
                                <TableHead>Giáo viên</TableHead>
                                <TableHead>Học viên</TableHead>
                                <TableHead>Trạng thái</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentClasses.map(cls => {
                                const course = getCourseById(cls.courseId);
                                const instructor = getUserById(cls.instructorId);
                                return (
                                    <TableRow key={cls.id}>
                                        <TableCell className="font-medium">{cls.code}</TableCell>
                                        <TableCell>{course?.title || cls.courseId}</TableCell>
                                        <TableCell>{instructor?.name || cls.instructorId}</TableCell>
                                        <TableCell>{cls.students.length}</TableCell>
                                        <TableCell>
                                            <Badge variant={cls.status === 'Ongoing' ? 'default' : cls.status === 'Completed' ? 'secondary' : 'outline'}>
                                                {cls.status}
                                            </Badge>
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
