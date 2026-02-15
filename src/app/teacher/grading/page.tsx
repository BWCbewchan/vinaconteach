"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { assignments, getCourseById, Submission, submissions, users } from "@/lib/mock-data";
import { CheckCircle2, CloudDownload } from "lucide-react";
import { useState } from "react";

export default function TeacherGradingPage() {
    const [submissionList, setSubmissionList] = useState<Submission[]>(submissions);

    const handleGrade = (id: string, grade: string) => {
        // In real app, this would be an API call
        console.log(`Grading submission ${id} with ${grade}`);
    };

    const confirmGrade = (id: string, gradeValue: string) => {
        const numGrade = parseFloat(gradeValue);
        if (isNaN(numGrade) || numGrade < 0 || numGrade > 10) return;

        setSubmissionList(prev => prev.map(s =>
            s.id === id ? { ...s, grade: numGrade, status: 'Graded' } : s
        ));
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Chấm bài</h1>
                <p className="text-muted-foreground mt-1">Quản lý và chấm điểm bài tập của học viên</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Bài nộp chờ chấm</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Học viên</TableHead>
                                <TableHead>Bài tập</TableHead>
                                <TableHead>Ngày nộp</TableHead>
                                <TableHead>File</TableHead>
                                <TableHead>Trạng thái</TableHead>
                                <TableHead>Điểm số</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {submissionList.map(sub => {
                                const student = users.find(u => u.id === sub.studentId);
                                const assignment = assignments.find(a => a.id === sub.assignmentId);
                                const course = assignment ? getCourseById(assignment.courseId) : null;
                                return (
                                    <TableRow key={sub.id}>
                                        <TableCell>
                                            <p className="font-medium">{student?.name}</p>
                                            <p className="text-xs text-muted-foreground">{course?.code}</p>
                                        </TableCell>
                                        <TableCell>{assignment?.title}</TableCell>
                                        <TableCell className="text-sm">
                                            {sub.submittedAt ? new Date(sub.submittedAt).toLocaleDateString('vi-VN') : '—'}
                                        </TableCell>
                                        <TableCell>
                                            {sub.fileUrl ? (
                                                <Button variant="ghost" size="sm" className="h-8 gap-1 text-blue-600">
                                                    <CloudDownload className="h-3 w-3" /> {sub.fileUrl}
                                                </Button>
                                            ) : (
                                                <span className="text-muted-foreground italic">Không có file</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={sub.status === 'Pending' ? 'destructive' : sub.status === 'Graded' ? 'default' : 'secondary'}>
                                                {sub.status === 'Pending' ? 'Chưa chấm' : sub.status === 'Graded' ? 'Đã chấm' : sub.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {sub.status === 'Graded' ? (
                                                <span className="font-bold text-lg">{sub.grade}</span>
                                            ) : (
                                                <div className="flex items-center gap-2">
                                                    <Input className="w-16 h-8" placeholder="0-10" id={`grade-${sub.id}`} />
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {sub.status !== 'Graded' && sub.status !== 'Missing' && (
                                                <Button size="sm" onClick={() => {
                                                    const input = document.getElementById(`grade-${sub.id}`) as HTMLInputElement;
                                                    if (input) confirmGrade(sub.id, input.value);
                                                }}>
                                                    <CheckCircle2 className="mr-1 h-3 w-3" /> Chấm điểm
                                                </Button>
                                            )}
                                            {sub.status === 'Missing' && (
                                                <Button variant="outline" size="sm" className="text-red-500 hover:text-red-600">Remind</Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                    {submissionList.length === 0 && <p className="text-center text-muted-foreground py-8">Chưa có bài nộp nào.</p>}
                </CardContent>
            </Card>
        </div>
    );
}
