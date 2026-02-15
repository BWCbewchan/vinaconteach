"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { classes, getCourseById, teacherWorklogs, trialClasses } from "@/lib/mock-data";
import { Briefcase, Calendar, Clock, TrendingUp } from "lucide-react";

const CURRENT_TEACHER_ID = 'u2';

export default function TeacherWorklog() {
    const myLogs = teacherWorklogs.filter(w => w.teacherId === CURRENT_TEACHER_ID);
    const regularHours = myLogs.filter(w => w.type === 'regular').reduce((sum, w) => sum + w.hours, 0);
    const trialHours = myLogs.filter(w => w.type === 'trial').reduce((sum, w) => sum + w.hours, 0);
    const totalHours = regularHours + trialHours;
    const totalSessions = myLogs.length;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Bảng công</h1>
                <p className="text-muted-foreground mt-1">Theo dõi giờ dạy: lớp học chính thức & lớp trải nghiệm</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tổng giờ dạy</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent><div className="text-3xl font-bold">{totalHours}h</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Công lớp học</CardTitle>
                        <Briefcase className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-blue-600">{regularHours}h</div>
                        <p className="text-xs text-muted-foreground">{myLogs.filter(w => w.type === 'regular').length} buổi</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Công trải nghiệm</CardTitle>
                        <TrendingUp className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-purple-600">{trialHours}h</div>
                        <p className="text-xs text-muted-foreground">{myLogs.filter(w => w.type === 'trial').length} buổi</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tổng buổi</CardTitle>
                        <Calendar className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent><div className="text-3xl font-bold text-green-600">{totalSessions}</div></CardContent>
                </Card>
            </div>

            {/* Worklog Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Chi tiết công</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Ngày</TableHead>
                                <TableHead>Loại</TableHead>
                                <TableHead>Lớp / Buổi TN</TableHead>
                                <TableHead>Giờ</TableHead>
                                <TableHead>Mô tả</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {myLogs.sort((a, b) => b.date.localeCompare(a.date)).map(log => {
                                let className = '';
                                if (log.classId) {
                                    const cls = classes.find(c => c.id === log.classId);
                                    className = cls?.code || log.classId;
                                } else if (log.trialClassId) {
                                    const tc = trialClasses.find(t => t.id === log.trialClassId);
                                    const course = tc ? getCourseById(tc.courseId) : null;
                                    className = course ? `TN: ${course.title}` : log.trialClassId;
                                }
                                return (
                                    <TableRow key={log.id}>
                                        <TableCell>{new Date(log.date).toLocaleDateString('vi-VN')}</TableCell>
                                        <TableCell>
                                            <Badge variant={log.type === 'regular' ? 'default' : 'secondary'}>
                                                {log.type === 'regular' ? 'Lớp học' : 'Trải nghiệm'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="font-medium">{className}</TableCell>
                                        <TableCell>{log.hours}h</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{log.description}</TableCell>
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
