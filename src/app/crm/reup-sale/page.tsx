"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getCourseById, getUserById, ReupSale, reupSales } from "@/lib/mock-data";
import { ArrowRight, Phone, RefreshCw, TrendingUp, UserCheck } from "lucide-react";
import { useState } from "react";

const STATUS_LABELS: Record<string, string> = {
    suggested: 'Đề xuất',
    contacted: 'Đã liên hệ',
    consulting: 'Đang tư vấn',
    registered: 'Đã đăng ký',
    completed: 'Hoàn thành',
};

const STATUS_COLORS: Record<string, string> = {
    suggested: 'bg-gray-500',
    contacted: 'bg-blue-500',
    consulting: 'bg-yellow-500',
    registered: 'bg-green-500',
    completed: 'bg-purple-500',
};

export default function ReupSalePage() {
    const [reupList, setReupList] = useState<ReupSale[]>(reupSales);

    const updateStatus = (id: string, newStatus: ReupSale['status']) => {
        setReupList(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    };

    const nextStatus = (current: string): ReupSale['status'] | null => {
        const flow = ['suggested', 'contacted', 'consulting', 'registered', 'completed'];
        const idx = flow.indexOf(current);
        return idx < flow.length - 1 ? flow[idx + 1] as ReupSale['status'] : null;
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Re-up Sale</h1>
                <p className="text-muted-foreground mt-1">Upsell học viên sắp xong khóa sang khóa học tiếp theo</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tổng cơ hội</CardTitle>
                        <RefreshCw className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold">{reupList.length}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Đang tư vấn</CardTitle>
                        <Phone className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold text-yellow-600">{reupList.filter(r => r.status === 'consulting' || r.status === 'contacted').length}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Đã đăng ký</CardTitle>
                        <UserCheck className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold text-green-600">{reupList.filter(r => r.status === 'registered' || r.status === 'completed').length}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tỷ lệ re-up</CardTitle>
                        <TrendingUp className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{reupList.length > 0 ? Math.round((reupList.filter(r => r.status === 'registered' || r.status === 'completed').length / reupList.length) * 100) : 0}%</div>
                    </CardContent>
                </Card>
            </div>

            {/* Pipeline */}
            <Card>
                <CardHeader><CardTitle className="text-base">Pipeline Re-up</CardTitle></CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2 flex-wrap">
                        {Object.entries(STATUS_LABELS).map(([key, label], i) => (
                            <div key={key} className="flex items-center gap-2">
                                <div className="flex items-center gap-1.5">
                                    <div className={`h-3 w-3 rounded-full ${STATUS_COLORS[key]}`} />
                                    <span className="text-sm">{label}</span>
                                    <Badge variant="outline" className="text-xs">{reupList.filter(r => r.status === key).length}</Badge>
                                </div>
                                {i < Object.keys(STATUS_LABELS).length - 1 && <ArrowRight className="h-3 w-3 text-muted-foreground" />}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Table */}
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Học viên</TableHead>
                                <TableHead>Khóa hiện tại</TableHead>
                                <TableHead>Khóa đề xuất</TableHead>
                                <TableHead>Sales</TableHead>
                                <TableHead>Trạng thái</TableHead>
                                <TableHead>Ghi chú</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reupList.map(reup => {
                                const student = getUserById(reup.studentId);
                                const currentCourse = getCourseById(reup.currentCourseId);
                                const suggestedCourse = getCourseById(reup.suggestedCourseId);
                                const salesRep = getUserById(reup.salesRepId);
                                const next = nextStatus(reup.status);
                                return (
                                    <TableRow key={reup.id}>
                                        <TableCell className="font-medium">{student?.name || reup.studentId}</TableCell>
                                        <TableCell>{currentCourse?.title || reup.currentCourseId}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1">
                                                <ArrowRight className="h-3 w-3 text-primary" />
                                                <span className="text-primary font-medium">{suggestedCourse?.title || reup.suggestedCourseId}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>{salesRep?.name || reup.salesRepId}</TableCell>
                                        <TableCell>
                                            <Badge className={STATUS_COLORS[reup.status]}>{STATUS_LABELS[reup.status]}</Badge>
                                        </TableCell>
                                        <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">{reup.notes}</TableCell>
                                        <TableCell className="text-right">
                                            {next && (
                                                <Button size="sm" variant="outline" onClick={() => updateStatus(reup.id, next)}>
                                                    {STATUS_LABELS[next]} →
                                                </Button>
                                            )}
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
