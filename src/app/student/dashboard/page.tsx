"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { classes, enrollments, getCourseById, users } from "@/lib/mock-data";
import { BookOpen, Calendar, Clock, GraduationCap, Video } from "lucide-react";

const CURRENT_STUDENT_ID = 'u1';

export default function StudentDashboard() {
    const myEnrollments = enrollments.filter(e => e.studentId === CURRENT_STUDENT_ID && e.step === 'enrolled');
    const myClasses = classes.filter(c => c.students.includes(CURRENT_STUDENT_ID));

    // Find upcoming class session
    const upcomingClass = myClasses.find(c => c.status === 'Ongoing' || c.status === 'Upcoming');
    const course = upcomingClass ? getCourseById(upcomingClass.courseId) : null;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground mt-1">Xin chào, {users.find(u => u.id === CURRENT_STUDENT_ID)?.name}</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Khóa học của tôi</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{myEnrollments.length}</div>
                        <p className="text-xs text-muted-foreground">đang tham gia</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Lớp học</CardTitle>
                        <GraduationCap className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{myClasses.filter(c => c.status === 'Ongoing').length}</div>
                        <p className="text-xs text-muted-foreground">đang diễn ra</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Điểm tích lũy</CardTitle>
                        <Clock className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-yellow-600">850</div>
                        <p className="text-xs text-muted-foreground">points</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Upcoming Class */}
                <Card>
                    <CardHeader><CardTitle>Lớp học sắp tới</CardTitle></CardHeader>
                    <CardContent>
                        {upcomingClass ? (
                            <div className="space-y-4">
                                <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="font-bold text-lg">{course?.title}</h3>
                                            <p className="text-muted-foreground">{upcomingClass.code}</p>
                                        </div>
                                        <Badge>{upcomingClass.mode}</Badge>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4 text-primary" />
                                            <span>{upcomingClass.schedule}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-primary" />
                                            <span>18:00 - 20:00 (Today)</span>
                                        </div>
                                    </div>
                                    <Button className="w-full mt-4">
                                        {upcomingClass.mode === 'Online' || upcomingClass.mode === 'Hybrid' ? (
                                            <><Video className="mr-2 h-4 w-4" /> Vào học Online</>
                                        ) : (
                                            'Xem chi tiết lớp học'
                                        )}
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <p className="text-muted-foreground py-8 text-center bg-slate-50 rounded-lg border border-dashed">Không có lớp học sắp tới.</p>
                        )}
                    </CardContent>
                </Card>

                {/* Continued Learning (Mock) */}
                <Card>
                    <CardHeader><CardTitle>Tiếp tục học</CardTitle></CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {myEnrollments.slice(0, 3).map(en => {
                                const c = getCourseById(en.courseId);
                                return (
                                    <div key={en.id} className="flex gap-4 items-center">
                                        <div className="w-16 h-10 rounded overflow-hidden bg-slate-200 shrink-0">
                                            <img src={c?.thumbnail} className="w-full h-full object-cover" alt="" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium truncate">{c?.title}</p>
                                            <div className="h-1.5 w-full bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                                                <div className="h-full bg-blue-500 w-[65%]" />
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm">Học tiếp</Button>
                                    </div>
                                );
                            })}
                            {myEnrollments.length === 0 && <p className="text-muted-foreground py-8 text-center">Chưa đăng ký khóa học nào.</p>}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
