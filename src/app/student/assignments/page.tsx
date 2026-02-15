"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { assignments, getCourseById, submissions } from "@/lib/mock-data";
import { Calendar, CheckCircle2, Upload } from "lucide-react";

const CURRENT_STUDENT_ID = 'u1';

export default function StudentAssignments() {
    // Determine which assignments belong to courses the student is enrolled in would require joining enrollments/classes/courses.
    // For mock purposes, we'll just show all assignments for course 'c1' (which 'u1' is enrolled in via 'cl1')

    // In a real app: Find assignments where assignment.courseId IN (student's enrolled courseIds)
    const myAssignments = assignments.filter(a => a.courseId === 'c1' || a.courseId === 'c3');

    const getStatus = (assignmentId: string) => {
        const sub = submissions.find(s => s.assignmentId === assignmentId && s.studentId === CURRENT_STUDENT_ID);
        return sub ? sub.status : 'Not Started';
    };

    const getSubmission = (assignmentId: string) => {
        return submissions.find(s => s.assignmentId === assignmentId && s.studentId === CURRENT_STUDENT_ID);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Bài tập</h1>
                <p className="text-muted-foreground mt-1">Theo dõi deadline và nộp bài tập</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Danh sách Bài tập</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Tên bài tập</TableHead>
                                <TableHead>Bộ môn</TableHead>
                                <TableHead>Hạn nộp</TableHead>
                                <TableHead>Trạng thái</TableHead>
                                <TableHead>Điểm</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {myAssignments.map(assign => {
                                const course = getCourseById(assign.courseId);
                                const status = getStatus(assign.id);
                                const sub = getSubmission(assign.id);

                                return (
                                    <TableRow key={assign.id}>
                                        <TableCell>
                                            <p className="font-medium">{assign.title}</p>
                                            <p className="text-xs text-muted-foreground truncate max-w-[200px]">{assign.description}</p>
                                        </TableCell>
                                        <TableCell>{course?.code}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1 text-sm">
                                                <Calendar className="h-3 w-3 text-muted-foreground" />
                                                {new Date(assign.dueDate).toLocaleDateString('vi-VN')}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={status === 'Graded' ? 'default' : status === 'Pending' ? 'secondary' : status === 'Not Started' ? 'outline' : 'destructive'}>
                                                {status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="font-medium">
                                            {sub?.grade !== undefined ? `${sub.grade} / ${assign.totalPoints}` : '—'}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {status === 'Not Started' || status === 'Missing' ? (
                                                <Button size="sm">
                                                    <Upload className="mr-2 h-3 w-3" /> Nộp bài
                                                </Button>
                                            ) : (
                                                <Button size="sm" variant="outline" disabled>
                                                    <CheckCircle2 className="mr-2 h-3 w-3" /> Đã nộp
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
        </div>
    );
}
