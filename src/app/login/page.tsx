"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Lock, Mail, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
    const router = useRouter();
    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock Login
        if (role === 'admin') router.push('/admin/dashboard');
        else if (role === 'teacher') router.push('/teacher/dashboard');
        else if (role === 'crm') router.push('/crm/dashboard');
        else router.push('/student/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl">V</div>
                    </div>
                    <CardTitle className="text-2xl font-bold">Đăng nhập Vinacon</CardTitle>
                    <CardDescription>Chọn vai trò và nhập thông tin để truy cập</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="student" onValueChange={setRole} className="w-full">
                        <TabsList className="grid w-full grid-cols-4 mb-4">
                            <TabsTrigger value="student">Học viên</TabsTrigger>
                            <TabsTrigger value="teacher">Giảng viên</TabsTrigger>
                            <TabsTrigger value="crm">Sale</TabsTrigger>
                            <TabsTrigger value="admin">Admin</TabsTrigger>
                        </TabsList>
                        
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input id="email" placeholder="name@example.com" type="email" className="pl-9" value={email} onChange={e => setEmail(e.target.value)} required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Mật khẩu</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input id="password" type="password" className="pl-9" value={password} onChange={e => setPassword(e.target.value)} required />
                                </div>
                            </div>
                            <Button className="w-full" type="submit">Đăng nhập</Button>
                        </form>
                    </Tabs>
                </CardContent>
                <CardFooter className="flex flex-col gap-2 text-center text-sm">
                    <Link href="/register" className="text-primary hover:underline">Chưa có tài khoản? Đăng ký ngay</Link>
                    <Link href="#" className="text-muted-foreground hover:underline">Quên mật khẩu?</Link>
                </CardFooter>
            </Card>
        </div>
    );
}
