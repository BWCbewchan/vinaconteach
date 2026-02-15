"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { enrollments, leads, reupSales, trialClasses } from "@/lib/mock-data";
import { RefreshCw, Target, TrendingUp, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe', '#ede9fe'];

export default function ReportsPage() {
    // Leads by Source
    const sourceData = ['Facebook', 'Website', 'Referral', 'Other'].map(source => ({
        name: source, value: leads.filter(l => l.source === source).length
    }));

    // Conversion Funnel
    const funnelData = [
        { stage: 'Leads', count: leads.length },
        { stage: 'Contacted', count: leads.filter(l => ['Contacted', 'Interested', 'Deposit', 'Paid', 'Converted'].includes(l.status)).length },
        { stage: 'Interested', count: leads.filter(l => ['Interested', 'Deposit', 'Paid', 'Converted'].includes(l.status)).length },
        { stage: 'Paid', count: leads.filter(l => ['Paid', 'Converted'].includes(l.status)).length },
        { stage: 'Converted', count: leads.filter(l => l.status === 'Converted').length },
    ];

    // Monthly trend (mock)
    const monthlyData = [
        { month: 'T8', leads: 12, converted: 3 }, { month: 'T9', leads: 18, converted: 5 },
        { month: 'T10', leads: 22, converted: 7 }, { month: 'T11', leads: leads.length, converted: leads.filter(l => l.status === 'Converted').length },
    ];

    const conversionRate = leads.length > 0 ? ((leads.filter(l => l.status === 'Converted').length / leads.length) * 100).toFixed(1) : '0';
    const trialToEnrollRate = trialClasses.length > 0 ? ((enrollments.filter(e => e.step === 'enrolled').length / trialClasses.reduce((sum, tc) => sum + tc.students.length, 0)) * 100).toFixed(1) : '0';

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Báo cáo & Analytics</h1>
                <p className="text-muted-foreground mt-1">Phân tích hiệu quả bán hàng và chuyển đổi</p>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tổng Leads</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold">{leads.length}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tỷ lệ chuyển đổi</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold text-green-600">{conversionRate}%</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Trial → Enrolled</CardTitle>
                        <Target className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold text-blue-600">{trialToEnrollRate}%</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Re-up Rate</CardTitle>
                        <RefreshCw className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">
                            {reupSales.length > 0 ? Math.round((reupSales.filter(r => r.status === 'registered' || r.status === 'completed').length / reupSales.length) * 100) : 0}%
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Leads by Source - Pie */}
                <Card>
                    <CardHeader><CardTitle>Leads theo Nguồn</CardTitle></CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie data={sourceData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                                    {sourceData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Conversion Funnel - Bar */}
                <Card>
                    <CardHeader><CardTitle>Funnel Chuyển đổi</CardTitle></CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={funnelData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis dataKey="stage" type="category" width={80} />
                                <Tooltip />
                                <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Monthly Trend - Line */}
            <Card>
                <CardHeader><CardTitle>Xu hướng Leads theo tháng</CardTitle></CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="leads" stroke="#6366f1" name="Leads mới" strokeWidth={2} />
                            <Line type="monotone" dataKey="converted" stroke="#10b981" name="Chuyển đổi" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}
