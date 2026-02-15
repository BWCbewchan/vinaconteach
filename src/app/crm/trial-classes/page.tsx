"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { courses, getCourseById, getUserById, trialClasses as initial, leads, TrialClass, users } from "@/lib/mock-data";
import { BookOpen, Calendar, CheckCircle, Clock, MapPin, Plus, Users } from "lucide-react";
import { useState } from "react";

const STEPS = [
    { key: 'trial', label: '1. Trải nghiệm', color: 'bg-blue-500' },
    { key: 'consulting', label: '2. Tư vấn', color: 'bg-yellow-500' },
    { key: 'paid', label: '3. Đóng tiền', color: 'bg-green-500' },
    { key: 'enrolled', label: '4. Vào lớp', color: 'bg-purple-500' },
];

export default function TrialClassesPage() {
    const [trialList, setTrialList] = useState<TrialClass[]>(initial);
    const [isOpen, setIsOpen] = useState(false);
    const [newTrial, setNewTrial] = useState({ courseId: '', teacherId: '', date: '', time: '18:00 - 19:30', location: '', branch: 'HCM' as TrialClass['branch'] });

    const teachers = users.filter(u => u.role === 'teacher' && u.status === 'active');
    const availableLeads = leads.filter(l => l.type === 'trial');

    const handleAdd = () => {
        const tc: TrialClass = {
            id: `tc_${Date.now()}`, ...newTrial, students: [], status: 'Scheduled',
        };
        setTrialList(prev => [...prev, tc]);
        setIsOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Lớp Trải nghiệm</h1>
                    <p className="text-muted-foreground mt-1">Tạo và quản lý lớp học trải nghiệm cho leads</p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2 h-4 w-4" /> Tạo Lớp Trải nghiệm</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tạo Lớp Trải nghiệm</DialogTitle>
                            <DialogDescription>Chỉ có thể tạo lớp cho bộ môn đã được admin thiết lập.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label>Bộ môn (đã có) *</Label>
                                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newTrial.courseId} onChange={e => setNewTrial(p => ({ ...p, courseId: e.target.value }))}>
                                    <option value="">Chọn bộ môn</option>
                                    {courses.map(c => <option key={c.id} value={c.id}>{c.title} ({c.code})</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Giáo viên *</Label>
                                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newTrial.teacherId} onChange={e => setNewTrial(p => ({ ...p, teacherId: e.target.value }))}>
                                        <option value="">Chọn GV</option>
                                        {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Chi nhánh</Label>
                                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newTrial.branch} onChange={e => setNewTrial(p => ({ ...p, branch: e.target.value as TrialClass['branch'] }))}>
                                        <option value="HCM">HCM</option><option value="HN">HN</option><option value="DN">DN</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2"><Label>Ngày *</Label><Input type="date" value={newTrial.date} onChange={e => setNewTrial(p => ({ ...p, date: e.target.value }))} /></div>
                                <div className="grid gap-2"><Label>Giờ</Label><Input value={newTrial.time} onChange={e => setNewTrial(p => ({ ...p, time: e.target.value }))} /></div>
                            </div>
                            <div className="grid gap-2"><Label>Địa điểm</Label><Input placeholder="Room 101, HCM Branch" value={newTrial.location} onChange={e => setNewTrial(p => ({ ...p, location: e.target.value }))} /></div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsOpen(false)}>Hủy</Button>
                            <Button onClick={handleAdd} disabled={!newTrial.courseId || !newTrial.teacherId || !newTrial.date}>Tạo</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tổng lớp TN</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold">{trialList.length}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Sắp diễn ra</CardTitle>
                        <Clock className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold text-blue-600">{trialList.filter(t => t.status === 'Scheduled').length}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Đã hoàn thành</CardTitle>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold text-green-600">{trialList.filter(t => t.status === 'Completed').length}</div></CardContent>
                </Card>
            </div>

            {/* Pipeline Steps Legend */}
            <Card>
                <CardHeader><CardTitle className="text-base">Pipeline Chuyển đổi HV</CardTitle></CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2">
                        {STEPS.map((step, i) => (
                            <div key={step.key} className="flex items-center gap-2">
                                <div className={`h-8 px-3 rounded-full ${step.color} text-white text-xs font-medium flex items-center`}>{step.label}</div>
                                {i < STEPS.length - 1 && <span className="text-muted-foreground">→</span>}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Trial Classes Table */}
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Bộ môn</TableHead>
                                <TableHead>Giáo viên</TableHead>
                                <TableHead>Ngày & Giờ</TableHead>
                                <TableHead>Địa điểm</TableHead>
                                <TableHead>Leads tham gia</TableHead>
                                <TableHead>Trạng thái</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {trialList.map(tc => {
                                const course = getCourseById(tc.courseId);
                                const teacher = getUserById(tc.teacherId);
                                const studentLeads = tc.students.map(sid => leads.find(l => l.id === sid));
                                return (
                                    <TableRow key={tc.id}>
                                        <TableCell className="font-medium">{course?.title || tc.courseId}</TableCell>
                                        <TableCell>{teacher?.name || tc.teacherId}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1 text-sm"><Calendar className="h-3 w-3" /> {tc.date}</div>
                                            <div className="flex items-center gap-1 text-sm text-muted-foreground"><Clock className="h-3 w-3" /> {tc.time}</div>
                                        </TableCell>
                                        <TableCell><div className="flex items-center gap-1 text-sm"><MapPin className="h-3 w-3" /> {tc.location}</div></TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1">
                                                <Users className="h-3 w-3" /> {tc.students.length} leads
                                            </div>
                                            <div className="text-xs text-muted-foreground mt-0.5">
                                                {studentLeads.filter(Boolean).map(l => l!.name).join(', ') || '—'}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={tc.status === 'Scheduled' ? 'default' : tc.status === 'Completed' ? 'secondary' : 'destructive'}>
                                                {tc.status === 'Scheduled' ? 'Sắp diễn ra' : tc.status === 'Completed' ? 'Hoàn thành' : 'Hủy'}
                                            </Badge>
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
