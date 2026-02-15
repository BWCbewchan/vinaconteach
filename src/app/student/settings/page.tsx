"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { users } from "@/lib/mock-data";
import { Bell, ShieldCheck, User } from "lucide-react";
import { useState } from "react";

const CURRENT_STUDENT_ID = 'u1';

export default function StudentSettings() {
    const student = users.find(u => u.id === CURRENT_STUDENT_ID);
    const [name, setName] = useState(student?.name || '');
    const [phone, setPhone] = useState(student?.phone || '');
    const [address, setAddress] = useState(student?.address || '');

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Cài đặt tài khoản</h1>
                <p className="text-muted-foreground mt-1">Quản lý thông tin cá nhân và bảo mật</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Profile Info */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><User className="h-4 w-4" /> Thông tin cá nhân</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2"><Label>Họ và tên</Label><Input value={name} onChange={e => setName(e.target.value)} /></div>
                        <div className="grid gap-2"><Label>Email (Không thể thay đổi)</Label><Input value={student?.email} disabled /></div>
                        <div className="grid gap-2"><Label>Số điện thoại</Label><Input value={phone} onChange={e => setPhone(e.target.value)} /></div>
                        <div className="grid gap-2"><Label>Địa chỉ</Label><Input value={address} onChange={e => setAddress(e.target.value)} /></div>
                        <Button onClick={() => alert('Đã cập nhật thông tin!')}>Lưu thay đổi</Button>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    {/* Security */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Bảo mật</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2"><Label>Mật khẩu hiện tại</Label><Input type="password" /></div>
                            <div className="grid gap-2"><Label>Mật khẩu mới</Label><Input type="password" /></div>
                            <Button variant="outline">Đổi mật khẩu</Button>
                        </CardContent>
                    </Card>

                    {/* Notifications */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Bell className="h-4 w-4" /> Thông báo</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Thông báo lịch học</span>
                                <input type="checkbox" className="toggle" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Thông báo bài tập/điểm số</span>
                                <input type="checkbox" className="toggle" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Tin tức khuyến mãi</span>
                                <input type="checkbox" className="toggle" />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
