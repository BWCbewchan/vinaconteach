"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { branches, Class, courses, getCourseById, getUserById, classes as initialClasses, users } from "@/lib/mock-data";
import { Filter, Plus, Search, Users } from "lucide-react";
import { useState } from "react";

const DAYS_OPTIONS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAY_LABELS: Record<string, string> = { Mon: 'T2', Tue: 'T3', Wed: 'T4', Thu: 'T5', Fri: 'T6', Sat: 'T7', Sun: 'CN' };

export default function ClassesPage() {
  const [classList, setClassList] = useState<Class[]>(initialClasses);
  const [isOpen, setIsOpen] = useState(false);
  const [filterBranch, setFilterBranch] = useState<string>('all');
  const [filterMode, setFilterMode] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [newClass, setNewClass] = useState({
    courseId: '', instructorId: '', branch: 'HCM' as Class['branch'], mode: 'Offline' as Class['mode'],
    startDate: '', endDate: '', daysOfWeek: [] as string[], sessionsPerWeek: 2, timeSlot: '18:00 - 20:00', minStudents: 3,
  });

  const teachers = users.filter(u => u.role === 'teacher' && u.status === 'active');

  const filtered = classList.filter(c => {
    if (filterBranch !== 'all' && c.branch !== filterBranch) return false;
    if (filterMode !== 'all' && c.mode !== filterMode) return false;
    if (searchQuery) {
      const course = getCourseById(c.courseId);
      const q = searchQuery.toLowerCase();
      if (!c.code.toLowerCase().includes(q) && !course?.title.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const toggleDay = (day: string) => {
    setNewClass(prev => ({
      ...prev,
      daysOfWeek: prev.daysOfWeek.includes(day) ? prev.daysOfWeek.filter(d => d !== day) : [...prev.daysOfWeek, day]
    }));
  };

  const handleAdd = () => {
    const course = getCourseById(newClass.courseId);
    const cls: Class = {
      id: `cl_${Date.now()}`,
      code: `${newClass.branch}-${course?.code || 'NEW'}-${Date.now().toString().slice(-4)}`,
      courseId: newClass.courseId,
      instructorId: newClass.instructorId,
      startDate: newClass.startDate,
      endDate: newClass.endDate,
      schedule: `${newClass.daysOfWeek.map(d => DAY_LABELS[d]).join('-')} ${newClass.timeSlot}`,
      classSchedule: { daysOfWeek: newClass.daysOfWeek, sessionsPerWeek: newClass.sessionsPerWeek, timeSlot: newClass.timeSlot },
      mode: newClass.mode,
      branch: newClass.branch,
      status: 'Upcoming',
      students: [],
      minStudents: newClass.minStudents,
    };
    setClassList(prev => [...prev, cls]);
    setIsOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quản lý Lớp học</h1>
          <p className="text-muted-foreground mt-1">Tạo, quản lý lớp học và lịch dạy</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> Tạo Lớp mới</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Tạo Lớp học mới</DialogTitle>
              <DialogDescription>Chọn bộ môn, giáo viên, và thiết lập lịch học.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Bộ môn *</Label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newClass.courseId} onChange={e => setNewClass(p => ({ ...p, courseId: e.target.value }))}>
                    <option value="">Chọn bộ môn</option>
                    {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>
                <div className="grid gap-2">
                  <Label>Giáo viên *</Label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newClass.instructorId} onChange={e => setNewClass(p => ({ ...p, instructorId: e.target.value }))}>
                    <option value="">Chọn GV</option>
                    {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Chi nhánh</Label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newClass.branch} onChange={e => setNewClass(p => ({ ...p, branch: e.target.value as Class['branch'] }))}>
                    {branches.map(b => <option key={b.id} value={b.code}>{b.name}</option>)}
                  </select>
                </div>
                <div className="grid gap-2">
                  <Label>Hình thức</Label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newClass.mode} onChange={e => setNewClass(p => ({ ...p, mode: e.target.value as Class['mode'] }))}>
                    <option value="Offline">Offline</option>
                    <option value="Online">Online</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Ngày bắt đầu</Label>
                  <Input type="date" value={newClass.startDate} onChange={e => setNewClass(p => ({ ...p, startDate: e.target.value }))} />
                </div>
                <div className="grid gap-2">
                  <Label>Ngày kết thúc</Label>
                  <Input type="date" value={newClass.endDate} onChange={e => setNewClass(p => ({ ...p, endDate: e.target.value }))} />
                </div>
              </div>

              {/* Schedule */}
              <div className="space-y-3 border rounded-lg p-4">
                <Label className="text-base font-semibold">Lịch học trong tuần</Label>
                <div className="flex flex-wrap gap-2">
                  {DAYS_OPTIONS.map(day => (
                    <button key={day} type="button" onClick={() => toggleDay(day)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${newClass.daysOfWeek.includes(day) ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'}`}>
                      {DAY_LABELS[day]}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Số buổi / tuần</Label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newClass.sessionsPerWeek} onChange={e => setNewClass(p => ({ ...p, sessionsPerWeek: Number(e.target.value) }))}>
                      {[1, 2, 3, 4, 5, 6, 7].map(n => <option key={n} value={n}>{n} buổi/tuần</option>)}
                    </select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Khung giờ</Label>
                    <Input value={newClass.timeSlot} onChange={e => setNewClass(p => ({ ...p, timeSlot: e.target.value }))} placeholder="18:00 - 20:00" />
                  </div>
                </div>
              </div>

              <div className="grid gap-2">
                <Label>Số HV tối thiểu mở lớp</Label>
                <Input type="number" min={1} value={newClass.minStudents} onChange={e => setNewClass(p => ({ ...p, minStudents: Number(e.target.value) }))} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsOpen(false)}>Hủy</Button>
              <Button onClick={handleAdd} disabled={!newClass.courseId || !newClass.instructorId}>Tạo lớp</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap items-center">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Tìm theo mã lớp, bộ môn..." className="pl-9" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select className="h-9 rounded-md border border-input bg-background px-3 text-sm" value={filterBranch} onChange={e => setFilterBranch(e.target.value)}>
            <option value="all">Tất cả CN</option>
            {branches.map(b => <option key={b.id} value={b.code}>{b.name}</option>)}
          </select>
          <select className="h-9 rounded-md border border-input bg-background px-3 text-sm" value={filterMode} onChange={e => setFilterMode(e.target.value)}>
            <option value="all">Tất cả HT</option>
            <option value="Offline">Offline</option>
            <option value="Online">Online</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã lớp</TableHead>
                <TableHead>Bộ môn</TableHead>
                <TableHead>Giáo viên</TableHead>
                <TableHead>Lịch học</TableHead>
                <TableHead>HV / Min</TableHead>
                <TableHead>Chi nhánh</TableHead>
                <TableHead>Hình thức</TableHead>
                <TableHead>Trạng thái</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(cls => {
                const course = getCourseById(cls.courseId);
                const instructor = getUserById(cls.instructorId);
                return (
                  <TableRow key={cls.id}>
                    <TableCell className="font-medium">{cls.code}</TableCell>
                    <TableCell>{course?.title || cls.courseId}</TableCell>
                    <TableCell>{instructor?.name || cls.instructorId}</TableCell>
                    <TableCell className="text-sm">{cls.schedule}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span className={cls.students.length >= cls.minStudents ? 'text-green-600 font-medium' : 'text-yellow-600'}>
                          {cls.students.length}
                        </span>
                        <span className="text-muted-foreground">/ {cls.minStudents}</span>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="outline">{cls.branch}</Badge></TableCell>
                    <TableCell><Badge variant="outline">{cls.mode}</Badge></TableCell>
                    <TableCell>
                      <Badge variant={cls.status === 'Ongoing' ? 'default' : cls.status === 'Completed' ? 'secondary' : cls.status === 'WaitingApproval' ? 'destructive' : 'outline'}>
                        {cls.status === 'WaitingApproval' ? 'Chờ duyệt' : cls.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          {filtered.length === 0 && <p className="text-center text-muted-foreground py-8">Không có lớp nào.</p>}
        </CardContent>
      </Card>
    </div>
  );
}
