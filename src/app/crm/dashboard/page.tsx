"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { enrollments, getUserById, leads, reupSales, trialClasses } from "@/lib/mock-data";
import { BookOpen, CreditCard, DollarSign, RefreshCw, TrendingUp, Users } from "lucide-react";
import Link from "next/link";

export default function CRMDashboard() {
    const newLeads = leads.filter(l => l.status === 'New').length;
    const convertedLeads = leads.filter(l => l.status === 'Converted').length;
    const paidLeads = leads.filter(l => l.status === 'Paid' || l.status === 'Converted').length;
    const conversionRate = leads.length > 0 ? Math.round((convertedLeads / leads.length) * 100) : 0;
    const trialCount = trialClasses.filter(tc => tc.status === 'Scheduled').length;
    const waitingCount = enrollments.filter(e => e.step === 'waiting').length;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">CRM Dashboard</h1>
                <p className="text-muted-foreground mt-1">Tổng quan hoạt động bán hàng & chuyển đổi</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Leads mới</CardTitle>
                        <Users className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{newLeads}</div>
                        <p className="text-xs text-muted-foreground">tổng {leads.length} leads</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tỷ lệ chuyển đổi</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-600">{conversionRate}%</div>
                        <p className="text-xs text-muted-foreground">{convertedLeads} converted</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Lớp TN sắp tới</CardTitle>
                        <BookOpen className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-purple-600">{trialCount}</div>
                        <Link href="/crm/trial-classes" className="text-xs text-primary hover:underline">Xem chi tiết →</Link>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">HV chờ mở lớp</CardTitle>
                        <CreditCard className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-orange-600">{waitingCount}</div>
                        <p className="text-xs text-muted-foreground">đã đóng tiền</p>
                    </CardContent>
                </Card>
            </div>

            {/* Re-up Stats */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Re-up Sale</CardTitle>
                        <RefreshCw className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{reupSales.length} cơ hội</div>
                        <p className="text-xs text-muted-foreground">{reupSales.filter(r => r.status === 'registered' || r.status === 'completed').length} đã chuyển đổi</p>
                        <Link href="/crm/reup-sale" className="text-xs text-primary hover:underline">Quản lý →</Link>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Đã đóng tiền</CardTitle>
                        <DollarSign className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{paidLeads}</div>
                        <p className="text-xs text-muted-foreground">leads đã thanh toán</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Leads */}
            <Card>
                <CardHeader className="flex items-center justify-between">
                    <CardTitle>Leads gần đây</CardTitle>
                    <Link href="/crm/leads"><Badge variant="outline" className="cursor-pointer">Xem tất cả</Badge></Link>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {leads.slice(0, 5).map(lead => {
                            const salesRep = getUserById(lead.salesRepId);
                            return (
                                <div key={lead.id} className="flex items-center justify-between p-3 rounded-lg border">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-sm">
                                            {lead.name.split(' ').pop()?.[0]}
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{lead.name}</p>
                                            <p className="text-xs text-muted-foreground">{lead.courseInterest} • {lead.source}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-muted-foreground">{salesRep?.name}</span>
                                        <Badge variant={lead.status === 'New' ? 'default' : lead.status === 'Converted' ? 'secondary' : 'outline'}>{lead.status}</Badge>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
