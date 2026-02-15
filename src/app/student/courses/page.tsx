"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { classes, enrollments, getCourseById } from "@/lib/mock-data";
import { BookOpen, Clock, PlayCircle } from "lucide-react";

const CURRENT_STUDENT_ID = 'u1';

export default function StudentCourses() {
    const myEnrollments = enrollments.filter(e => e.studentId === CURRENT_STUDENT_ID && e.step === 'enrolled');

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Khóa học của tôi</h1>
                <p className="text-muted-foreground mt-1">Danh sách khóa học đang tham gia & đã hoàn thành</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {myEnrollments.map(en => {
                    const course = getCourseById(en.courseId);
                    const classInfo = classes.find(c => c.id === en.classId);

                    if (!course) return null;

                    return (
                        <Card key={en.id} className="flex flex-col group overflow-hidden">
                            <div className="aspect-video relative overflow-hidden bg-slate-100">
                                <img
                                    src={course.thumbnail}
                                    alt={course.title}
                                    className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <PlayCircle className="w-12 h-12 text-white" />
                                </div>
                                <Badge className="absolute top-3 right-3">{classInfo?.status || 'Active'}</Badge>
                            </div>

                            <CardHeader className="pb-3">
                                <CardTitle className="line-clamp-1 text-lg">{course.title}</CardTitle>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Badge variant="outline" className="font-normal">{classInfo?.code}</Badge>
                                </div>
                            </CardHeader>

                            <CardContent className="flex-1 pb-3">
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Tiến độ</span>
                                        <span className="font-medium text-blue-600">65%</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-600 w-[65%]" />
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                                        <div className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> {course.modules} modules</div>
                                        <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {course.duration}</div>
                                    </div>
                                </div>
                            </CardContent>

                            <CardFooter className="pt-0">
                                <Button className="w-full" variant={classInfo?.status === 'Completed' ? 'outline' : 'default'}>
                                    {classInfo?.status === 'Completed' ? 'Xem lại' : 'Tiếp tục học'}
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
                {myEnrollments.length === 0 && (
                    <div className="col-span-full text-center py-12 bg-slate-50 rounded-lg border border-dashed">
                        <BookOpen className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                        <h3 className="font-semibold text-lg">Chưa đăng ký khóa học nào</h3>
                        <p className="text-muted-foreground mb-4">Khám phá các khóa học chất lượng tại Vinacon</p>
                        <Button>Xem danh sách khóa học</Button>
                    </div>
                )}
            </div>
        </div>
    );
}
