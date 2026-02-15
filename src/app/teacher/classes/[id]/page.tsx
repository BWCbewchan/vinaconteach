"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { classes, courses, curriculums, users } from "@/lib/mock-data";
import { BookOpen, Clock, Download, FileText, MapPin, MoreHorizontal, Phone, Users } from "lucide-react";
import Link from "next/link";
import { use, useState } from "react";

export default function TeacherClassDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const classData = classes.find(c => c.id === id);
    const course = courses.find(c => c.id === classData?.courseId);
    const curriculum = curriculums.find(c => c.courseId === course?.id);
    const studentList = users.filter(u => classData?.students.includes(u.id));

    // Mock attendance state
    const [selectedSession, setSelectedSession] = useState<string | null>(null);

    if (!classData || !course) {
        return <div>Class not found</div>;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Link href="/teacher/classes" className="text-muted-foreground hover:text-primary text-sm">My Classes</Link>
                        <span className="text-muted-foreground">/</span>
                        <span className="font-semibold">{classData.code}</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">{course.title}</h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-2">
                        <Badge variant={classData.status === 'Ongoing' ? 'default' : 'secondary'}>{classData.status}</Badge>
                        <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {classData.branch}</span>
                        <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {classData.students.length} Students</span>
                        <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {classData.schedule}</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Contact All</Button>
                    <Link href={`/teacher/grading`}>
                        <Button>Grade Assignments</Button>
                    </Link>
                </div>
            </div>

            <Tabs defaultValue="curriculum" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="curriculum">Curriculum & Sessions</TabsTrigger>
                    <TabsTrigger value="students">Students</TabsTrigger>
                    <TabsTrigger value="attendance">Attendance</TabsTrigger>
                    <TabsTrigger value="info">Class Info</TabsTrigger>
                </TabsList>

                {/* Curriculum Tab (R&D Integration) */}
                <TabsContent value="curriculum" className="space-y-4">
                    <div className="grid gap-6 md:grid-cols-3">
                        <div className="md:col-span-2 space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Session Roadmap</CardTitle>
                                    <CardDescription>Follow the R&D curriculum for this course.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {curriculum ? (
                                        <div className="relative border-l-2 border-muted ml-3 space-y-8 pl-6 py-2">
                                            {curriculum.sessions.map((session, index) => (
                                                <div key={session.id} className="relative">
                                                    <span className="absolute -left-[31px] top-1 h-6 w-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs ring-4 ring-background">
                                                        {index + 1}
                                                    </span>
                                                    <div className="mb-1 flex items-center gap-2">
                                                        <h3 className="text-lg font-semibold leading-none">{session.title}</h3>
                                                        <Badge variant="outline" className="text-xs">{session.duration}</Badge>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground mb-3">{session.description}</p>

                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                        {/* Materials */}
                                                        <div className="bg-slate-50 p-3 rounded-md border">
                                                            <div className="text-xs font-semibold uppercase text-muted-foreground mb-2 flex items-center gap-1">
                                                                <FileText className="h-3 w-3" /> Teacher Materials
                                                            </div>
                                                            {session.materials.length > 0 ? (
                                                                <ul className="space-y-1">
                                                                    {session.materials.map((m, i) => (
                                                                        <li key={i} className="text-sm flex justify-between items-center group">
                                                                            <span className="truncate">{m.title}</span>
                                                                            <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100"><Download className="h-3 w-3" /></Button>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            ) : <span className="text-xs text-muted-foreground italic">No materials</span>}
                                                        </div>

                                                        {/* Homework */}
                                                        <div className="bg-orange-50 p-3 rounded-md border border-orange-100">
                                                            <div className="text-xs font-semibold uppercase text-orange-600 mb-2 flex items-center gap-1">
                                                                <BookOpen className="h-3 w-3" /> Homework Assignment
                                                            </div>
                                                            {session.homework.length > 0 ? (
                                                                <ul className="space-y-2">
                                                                    {session.homework.map((h, i) => (
                                                                        <li key={i} className="text-sm">
                                                                            <div className="font-medium text-orange-900">{h.title}</div>
                                                                            <div className="text-xs text-orange-700/80">{h.description}</div>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            ) : <span className="text-xs text-muted-foreground italic">No homework</span>}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8 text-muted-foreground">
                                            No curriculum assigned to this course content. Please contact R&D.
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        <div className="space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Next Session</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-center py-4">
                                        <div className="text-2xl font-bold text-primary">Wed, Nov 15</div>
                                        <div className="text-muted-foreground mb-4">18:00 - 20:00</div>
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button className="w-full">Start Class & Take Attendance</Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Mark Attendance</DialogTitle>
                                                    <DialogDescription>Session: {curriculum?.sessions[0]?.title || 'Regular Session'}</DialogDescription>
                                                </DialogHeader>
                                                <div className="space-y-4 py-4">
                                                    {studentList.map(student => (
                                                        <div key={student.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                                                            <div className="flex items-center gap-3">
                                                                <Avatar className="h-8 w-8">
                                                                    <AvatarImage src={student.avatar} />
                                                                    <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                                                </Avatar>
                                                                <span className="font-medium">{student.name}</span>
                                                            </div>
                                                            <div className="flex items-center space-x-2">
                                                                <Checkbox id={`att-${student.id}`} defaultChecked />
                                                                <Label htmlFor={`att-${student.id}`}>Present</Label>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                                <DialogFooter>
                                                    <Button onClick={() => alert('Attendance Saved!')}>Save Attendance</Button>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>

                {/* Students Tab */}
                <TabsContent value="students">
                    <Card>
                        <CardHeader>
                            <CardTitle>Student List ({studentList.length})</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {studentList.map(student => (
                                    <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <Avatar>
                                                <AvatarImage src={student.avatar} />
                                                <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className="font-medium">{student.name}</div>
                                                <div className="text-sm text-muted-foreground">{student.email}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-muted-foreground hidden md:flex">
                                            <div className="flex items-center gap-1"><Phone className="h-3 w-3" /> {student.phone}</div>
                                            <div className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {student.address}</div>
                                        </div>
                                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Info Tab */}
                <TabsContent value="info">
                    <Card>
                        <CardHeader>
                            <CardTitle>Class Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm font-medium text-muted-foreground">Class Code</div>
                                    <div>{classData.code}</div>
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-muted-foreground">Course</div>
                                    <div>{course.title}</div>
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-muted-foreground">Start Date</div>
                                    <div>{classData.startDate}</div>
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-muted-foreground">End Date</div>
                                    <div>{classData.endDate}</div>
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-muted-foreground">Branch</div>
                                    <div>{classData.branch}</div>
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-muted-foreground">Mode</div>
                                    <div>{classData.mode}</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
