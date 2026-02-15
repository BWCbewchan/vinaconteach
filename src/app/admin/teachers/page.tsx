"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { UserData, getActiveCount, users } from "@/lib/mock-data";
import { Mail, MapPin, Phone, Plus, Search, ToggleLeft, ToggleRight, UserCheck, UserMinus, Users } from "lucide-react";
import { useState } from "react";

export default function TeachersPage() {
    const [teacherList, setTeacherList] = useState<UserData[]>(users.filter(u => u.role === 'teacher'));
    const [searchQuery, setSearchQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [newTeacher, setNewTeacher] = useState({ name: '', email: '', phone: '', address: '', facebook: '' });

    const stats = getActiveCount('teacher');
    const filtered = teacherList.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.phone.includes(searchQuery)
    );

    const handleToggleStatus = (id: string) => {
        setTeacherList(prev => prev.map(t =>
            t.id === id ? { ...t, status: t.status === 'active' ? 'inactive' : 'active' } : t
        ));
    };

    const handleAdd = () => {
        const teacher: UserData = {
            id: `u_t_${Date.now()}`,
            ...newTeacher,
            status: 'active',
            role: 'teacher',
            avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
        };
        setTeacherList(prev => [...prev, teacher]);
        setNewTeacher({ name: '', email: '', phone: '', address: '', facebook: '' });
        setIsOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Quản lý Giáo viên</h1>
                    <p className="text-muted-foreground mt-1">Quản lý thông tin, trạng thái hoạt động của giáo viên</p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2 h-4 w-4" /> Thêm Giáo viên</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Thêm Giáo viên mới</DialogTitle>
                            <DialogDescription>Điền đầy đủ thông tin giáo viên bên dưới.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label>Họ và tên *</Label>
                                <Input placeholder="Nguyễn Văn A" value={newTeacher.name} onChange={e => setNewTeacher(p => ({ ...p, name: e.target.value }))} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Email *</Label>
                                    <Input type="email" placeholder="email@vinacon.edu.vn" value={newTeacher.email} onChange={e => setNewTeacher(p => ({ ...p, email: e.target.value }))} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Số điện thoại *</Label>
                                    <Input placeholder="0901234567" value={newTeacher.phone} onChange={e => setNewTeacher(p => ({ ...p, phone: e.target.value }))} />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Địa chỉ</Label>
                                <Input placeholder="123 Nguyễn Trãi, Q1, HCM" value={newTeacher.address} onChange={e => setNewTeacher(p => ({ ...p, address: e.target.value }))} />
                            </div>
                            <div className="grid gap-2">
                                <Label>Facebook cá nhân</Label>
                                <Input placeholder="fb.com/username" value={newTeacher.facebook} onChange={e => setNewTeacher(p => ({ ...p, facebook: e.target.value }))} />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsOpen(false)}>Hủy</Button>
                            <Button onClick={handleAdd} disabled={!newTeacher.name || !newTeacher.email || !newTeacher.phone}>Thêm</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tổng Giáo viên</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{teacherList.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Đang hoạt động</CardTitle>
                        <UserCheck className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-600">{teacherList.filter(t => t.status === 'active').length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Ngừng hoạt động</CardTitle>
                        <UserMinus className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-red-600">{teacherList.filter(t => t.status === 'inactive').length}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Search + Table */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="relative flex-1 max-w-sm">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Tìm theo tên, email, SĐT..." className="pl-9" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Giáo viên</TableHead>
                                <TableHead>Liên hệ</TableHead>
                                <TableHead>Địa chỉ</TableHead>
                                <TableHead>Facebook</TableHead>
                                <TableHead>Trạng thái</TableHead>
                                <TableHead className="text-right">Hành động</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map(teacher => (
                                <TableRow key={teacher.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-sm">
                                                {teacher.name.split(' ').pop()?.[0]}
                                            </div>
                                            <div>
                                                <p className="font-medium">{teacher.name}</p>
                                                <p className="text-xs text-muted-foreground">{teacher.id}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-1 text-sm"><Mail className="h-3 w-3" /> {teacher.email}</div>
                                            <div className="flex items-center gap-1 text-sm"><Phone className="h-3 w-3" /> {teacher.phone}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1 text-sm"><MapPin className="h-3 w-3" /> {teacher.address || '—'}</div>
                                    </TableCell>
                                    <TableCell>
                                        {teacher.facebook ? (
                                            <a href={`https://${teacher.facebook}`} target="_blank" rel="noreferrer" className="text-sm text-blue-500 hover:underline">{teacher.facebook}</a>
                                        ) : '—'}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={teacher.status === 'active' ? 'default' : 'secondary'}>
                                            {teacher.status === 'active' ? 'Active' : 'Inactive'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" onClick={() => handleToggleStatus(teacher.id)} title={teacher.status === 'active' ? 'Deactivate' : 'Activate'}>
                                            {teacher.status === 'active' ? <ToggleRight className="h-4 w-4 text-green-500" /> : <ToggleLeft className="h-4 w-4 text-gray-400" />}
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    {filtered.length === 0 && (
                        <p className="text-center text-muted-foreground py-8">Không tìm thấy giáo viên.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
