"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AttendanceRecord, getClassesByTeacher, getCourseById, getUserById } from "@/lib/mock-data";
import { CheckCircle, ClipboardList, Users, XCircle } from "lucide-react";
import { useState } from "react";

const CURRENT_TEACHER_ID = 'u2';

export default function TeacherClasses() {
    const myClasses = getClassesByTeacher(CURRENT_TEACHER_ID);
    const [attendanceDialog, setAttendanceDialog] = useState<{ classId: string; students: string[] } | null>(null);
    const [records, setRecords] = useState<AttendanceRecord[]>([]);

    const openAttendance = (classId: string, students: string[]) => {
        setRecords(students.map(sid => ({ studentId: sid, present: true })));
        setAttendanceDialog({ classId, students });
    };

    const togglePresent = (studentId: string) => {
        setRecords(prev => prev.map(r => r.studentId === studentId ? { ...r, present: !r.present } : r));
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Lớp học của tôi</h1>
                <p className="text-muted-foreground mt-1">Quản lý lớp, điểm danh học viên</p>
            </div>

            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Mã lớp</TableHead>
                                <TableHead>Bộ môn</TableHead>
                                <TableHead>Lịch</TableHead>
                                <TableHead>Học viên</TableHead>
                                <TableHead>Hình thức</TableHead>
                                <TableHead>Trạng thái</TableHead>
                                <TableHead className="text-right">Hành động</TableHead>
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
                                        <TableCell>
                                            <div className="flex items-center gap-1"><Users className="h-3 w-3" /> {cls.students.length}</div>
                                        </TableCell>
                                        <TableCell><Badge variant="outline">{cls.mode}</Badge></TableCell>
                                        <TableCell>
                                            <Badge variant={cls.status === 'Ongoing' ? 'default' : cls.status === 'Completed' ? 'secondary' : 'outline'}>{cls.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {cls.status === 'Ongoing' && (
                                                <Button size="sm" variant="outline" onClick={() => openAttendance(cls.id, cls.students)}>
                                                    <ClipboardList className="mr-1 h-3 w-3" /> Điểm danh
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Attendance Dialog */}
            <Dialog open={!!attendanceDialog} onOpenChange={() => setAttendanceDialog(null)}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Điểm danh buổi học</DialogTitle>
                        <DialogDescription>Ngày: {new Date().toLocaleDateString('vi-VN')} — Lớp: {attendanceDialog?.classId}</DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Học viên</TableHead>
                                    <TableHead className="text-center">Có mặt</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {records.map(rec => {
                                    const student = getUserById(rec.studentId);
                                    return (
                                        <TableRow key={rec.studentId}>
                                            <TableCell className="font-medium">{student?.name || rec.studentId}</TableCell>
                                            <TableCell className="text-center">
                                                <Button variant="ghost" size="sm" onClick={() => togglePresent(rec.studentId)}>
                                                    {rec.present ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-400" />}
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setAttendanceDialog(null)}>Hủy</Button>
                        <Button onClick={() => setAttendanceDialog(null)}>Lưu điểm danh</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
