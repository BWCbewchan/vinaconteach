"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { classes, getCourseById, users } from "@/lib/mock-data";
import { Calendar, Clock, MapPin, Video } from "lucide-react";

const CURRENT_STUDENT_ID = 'u1';
const DAYS_ORDER = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAY_LABELS: Record<string, string> = { Mon: 'Thứ 2', Tue: 'Thứ 3', Wed: 'Thứ 4', Thu: 'Thứ 5', Fri: 'Thứ 6', Sat: 'Thứ 7', Sun: 'CN' };

export default function StudentSchedule() {
    const myClasses = classes.filter(c => c.students.includes(CURRENT_STUDENT_ID) && c.status === 'Ongoing');

    const scheduleByDay: Record<string, typeof myClasses> = {};
    DAYS_ORDER.forEach(day => { scheduleByDay[day] = []; });

    myClasses.forEach(cls => {
        if (cls.classSchedule) {
            cls.classSchedule.daysOfWeek.forEach(day => {
                scheduleByDay[day]?.push(cls);
            });
        }
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Lịch học</h1>
                <p className="text-muted-foreground mt-1">Theo dõi thời khóa biểu hàng tuần của bạn</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {DAYS_ORDER.map(day => (
                    <Card key={day} className={`h-full ${scheduleByDay[day].length > 0 ? 'border-primary/40 bg-primary/5' : ''}`}>
                        <CardHeader className="pb-3 border-b bg-white/50">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                {DAY_LABELS[day]}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4 space-y-3">
                            {scheduleByDay[day].length > 0 ? (
                                scheduleByDay[day].map(cls => {
                                    const course = getCourseById(cls.courseId);
                                    const instructor = users.find(u => u.id === cls.instructorId);
                                    return (
                                        <div key={cls.id} className="p-3 bg-white rounded-lg border shadow-sm space-y-2">
                                            <div>
                                                <h4 className="font-semibold text-sm line-clamp-1">{course?.title}</h4>
                                                <p className="text-xs text-muted-foreground">{cls.code}</p>
                                            </div>

                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <Clock className="h-3 w-3" />
                                                <span>{cls.classSchedule?.timeSlot}</span>
                                            </div>

                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                {cls.mode === 'Offline' ? <MapPin className="h-3 w-3" /> : <Video className="h-3 w-3" />}
                                                <span>{cls.mode} — {instructor?.name}</span>
                                            </div>

                                            <Badge variant="secondary" className="w-full justify-center text-[10px] h-5">
                                                {cls.branch}
                                            </Badge>
                                        </div>
                                    );
                                })
                            ) : (
                                <p className="text-sm text-muted-foreground italic text-center py-4">Không có lớp</p>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
