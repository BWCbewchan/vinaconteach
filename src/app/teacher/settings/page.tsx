"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { users } from "@/lib/mock-data";
import { Bell, KeyRound, Send, User } from "lucide-react";
import { useState } from "react";

const CURRENT_TEACHER_ID = 'u2';

export default function TeacherSettings() {
    const teacher = users.find(u => u.id === CURRENT_TEACHER_ID);
    const [leaveOpen, setLeaveOpen] = useState(false);
    const [leaveData, setLeaveData] = useState({ date: '', reason: '' });

    const [name, setName] = useState(teacher?.name || '');
    const [phone, setPhone] = useState(teacher?.phone || '');
    const [notifyEmail, setNotifyEmail] = useState(true);
    const [notifySms, setNotifySms] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Cài đặt</h1>
                    <p className="text-muted-foreground mt-1">Quản lý thông tin cá nhân và tùy chọn</p>
                </div>
                <Dialog open={leaveOpen} onOpenChange={setLeaveOpen}>
                    <DialogTrigger asChild>
                        <Button variant="outline"><Send className="mr-2 h-4 w-4" /> Xin nghỉ phép</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Yêu cầu nghỉ phép</DialogTitle>
                            <DialogDescription>Ticket sẽ được gửi đến Admin để duyệt.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2"><Label>Ngày nghỉ *</Label><Input type="date" value={leaveData.date} onChange={e => setLeaveData(p => ({ ...p, date: e.target.value }))} /></div>
                            <div className="grid gap-2"><Label>Lý do *</Label><Textarea rows={3} value={leaveData.reason} onChange={e => setLeaveData(p => ({ ...p, reason: e.target.value }))} /></div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setLeaveOpen(false)}>Hủy</Button>
                            <Button onClick={() => { alert('Ticket nghỉ phép đã được gửi!'); setLeaveOpen(false); }} disabled={!leaveData.date || !leaveData.reason}>Gửi yêu cầu</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Profile */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><User className="h-4 w-4" /> Thông tin cá nhân</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2"><Label>Họ tên</Label><Input value={name} onChange={e => setName(e.target.value)} /></div>
                        <div className="grid gap-2"><Label>Số điện thoại</Label><Input value={phone} onChange={e => setPhone(e.target.value)} /></div>
                    </div>
                    <div className="grid gap-2"><Label>Email</Label><Input value={teacher?.email || ''} disabled /></div>
                    <Button>Lưu thay đổi</Button>
                </CardContent>
            </Card>

            {/* Password */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><KeyRound className="h-4 w-4" /> Đổi mật khẩu</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-2"><Label>Mật khẩu hiện tại</Label><Input type="password" /></div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2"><Label>Mật khẩu mới</Label><Input type="password" /></div>
                        <div className="grid gap-2"><Label>Xác nhận mật khẩu</Label><Input type="password" /></div>
                    </div>
                    <Button variant="outline">Đổi mật khẩu</Button>
                </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Bell className="h-4 w-4" /> Thông báo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="h-4 w-4 rounded" checked={notifyEmail} onChange={e => setNotifyEmail(e.target.checked)} />
                        <span className="text-sm">Nhận thông báo qua Email</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="h-4 w-4 rounded" checked={notifySms} onChange={e => setNotifySms(e.target.checked)} />
                        <span className="text-sm">Nhận thông báo qua SMS</span>
                    </label>
                </CardContent>
            </Card>
        </div>
    );
}
