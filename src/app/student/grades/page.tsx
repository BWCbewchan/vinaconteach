"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { assignments, getCourseById, submissions } from "@/lib/mock-data";
import { Award, Star } from "lucide-react";

const CURRENT_STUDENT_ID = 'u1';

export default function StudentGrades() {
    // Get all graded submissions for current student
    const myGrades = submissions.filter(s => s.studentId === CURRENT_STUDENT_ID && s.status === 'Graded');

    // Calculate GPA (Mock logic)
    const totalPoints = myGrades.reduce((sum, s) => sum + (s.grade || 0), 0);
    const avgScore = myGrades.length > 0 ? (totalPoints / myGrades.length).toFixed(1) : '0.0';

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Bảng điểm</h1>
                <p className="text-muted-foreground mt-1">Kết quả học tập và nhận xét của giáo viên</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Điểm trung bình</CardTitle>
                        <Award className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-purple-600">{avgScore}</div>
                        <p className="text-xs text-muted-foreground">trên thang 10</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Bài đã chấm</CardTitle>
                        <CheckCircle2Icon className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-600">{myGrades.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Xếp loại</CardTitle>
                        <Star className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-yellow-600">Giỏi</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader><CardTitle>Chi tiết điểm số</CardTitle></CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Bài tập</TableHead>
                                <TableHead>Bộ môn</TableHead>
                                <TableHead>Ngày nộp</TableHead>
                                <TableHead>Điểm số</TableHead>
                                <TableHead>Nhận xét</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {myGrades.map(sub => {
                                const assignment = assignments.find(a => a.id === sub.assignmentId);
                                const course = assignment ? getCourseById(assignment.courseId) : null;
                                return (
                                    <TableRow key={sub.id}>
                                        <TableCell className="font-medium">{assignment?.title}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline">{course?.code}</Badge>
                                                <span className="text-xs text-muted-foreground hidden sm:inline">{course?.title}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">
                                            {sub.submittedAt ? new Date(sub.submittedAt).toLocaleDateString('vi-VN') : '—'}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={sub.grade && sub.grade >= 8.0 ? 'default' : sub.grade && sub.grade >= 5.0 ? 'secondary' : 'destructive'} className="text-base px-3">
                                                {sub.grade}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm italic text-muted-foreground">
                                            "{sub.feedback}"
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                    {myGrades.length === 0 && <p className="text-center text-muted-foreground py-8">Chưa có điểm số nào.</p>}
                </CardContent>
            </Card>
        </div>
    );
}

function CheckCircle2Icon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
    )
}
