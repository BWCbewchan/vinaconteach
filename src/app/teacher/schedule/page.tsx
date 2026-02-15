"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { classes, getCourseById } from "@/lib/mock-data";
import { Calendar, Clock } from "lucide-react";

const CURRENT_TEACHER_ID = 'u2';
const DAY_LABELS: Record<string, string> = { Mon: 'Thứ 2', Tue: 'Thứ 3', Wed: 'Thứ 4', Thu: 'Thứ 5', Fri: 'Thứ 6', Sat: 'Thứ 7', Sun: 'CN' };
const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function TeacherSchedule() {
    const myClasses = classes.filter(c => c.instructorId === CURRENT_TEACHER_ID && (c.status === 'Ongoing' || c.status === 'Upcoming'));

    const scheduleByDay: Record<string, typeof myClasses> = {};
    ALL_DAYS.forEach(day => { scheduleByDay[day] = []; });

    myClasses.forEach(cls => {
        if (cls.classSchedule) {
            cls.classSchedule.daysOfWeek.forEach(day => {
                scheduleByDay[day]?.push(cls);
            });
        } else {
            // parse from schedule string like "Mon-Wed-Fri 18:00-20:00"
            const parts = cls.schedule.split(' ')[0]?.split('-') || [];
            parts.forEach(day => {
                if (scheduleByDay[day]) scheduleByDay[day].push(cls);
            });
        }
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Lịch dạy</h1>
                <p className="text-muted-foreground mt-1">Lịch giảng dạy hàng tuần</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {ALL_DAYS.map(day => (
                    <Card key={day} className={scheduleByDay[day].length > 0 ? 'border-primary/30' : ''}>
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                {DAY_LABELS[day]}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {scheduleByDay[day].length > 0 ? (
                                <div className="space-y-3">
                                    {scheduleByDay[day].map(cls => {
                                        const course = getCourseById(cls.courseId);
                                        const timeSlot = cls.classSchedule?.timeSlot || cls.schedule.split(' ').slice(1).join(' ');
                                        return (
                                            <div key={cls.id} className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                                                <p className="font-medium text-sm">{course?.title}</p>
                                                <p className="text-xs text-muted-foreground">{cls.code}</p>
                                                <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                                                    <Clock className="h-3 w-3" /> {timeSlot}
                                                </div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <Badge variant="outline" className="text-xs">{cls.mode}</Badge>
                                                    <Badge variant="outline" className="text-xs">{cls.branch}</Badge>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground italic">Không có lớp</p>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
