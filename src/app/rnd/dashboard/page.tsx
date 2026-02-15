"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { curriculums, resources } from "@/lib/mock-data";
import { BookOpen, FileText, LayoutDashboard, TrendingUp, Users, Video, AlertCircle, CheckCircle2, BarChart3 } from "lucide-react";

export default function RndDashboard() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">R&D Dashboard</h1>
                    <p className="text-muted-foreground">Content analytics and team workflow overview.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Download Report</Button>
                    <Button>New Project</Button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Content Effectiveness</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">87%</div>
                        <p className="text-xs text-muted-foreground">Avg. student score on mapped outcomes</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Resource Utilization</CardTitle>
                        <Video className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{resources.length}</div>
                        <p className="text-xs text-muted-foreground">Total assets in library</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Review Pipeline</CardTitle>
                        <AlertCircle className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3</div>
                        <p className="text-xs text-muted-foreground">Drafts waiting for approval</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Curriculums</CardTitle>
                        <BookOpen className="h-4 w-4 text-violet-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{curriculums.length}</div>
                        <p className="text-xs text-muted-foreground">Deployed to 12 classes</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-7">
                {/* Workflow / Recent Updates */}
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Development Workflow</CardTitle>
                        <CardDescription>Status of ongoing curriculum projects.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                             {curriculums.map(cur => (
                                <div key={cur.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                                            {cur.code?.substring(0,2) || 'RV'}
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium leading-none">{cur.title}</p>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <span>v{cur.version}</span>
                                                <span>•</span>
                                                <Badge variant="outline" className="text-[10px] h-4 px-1">{cur.status}</Badge>
                                                <span>•</span>
                                                <span>Updated {cur.updatedAt}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <Button size="sm" variant="ghost">Manage</Button>
                                </div>
                             ))}
                             {/* Mock Pending Item */}
                             <div className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0 opacity-70">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
                                            DY
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium leading-none">Dynamo Advanced Scripting</p>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <span>v0.8</span>
                                                <span>•</span>
                                                <Badge variant="secondary" className="text-[10px] h-4 px-1 bg-orange-100 text-orange-700">Draft</Badge>
                                                <span>•</span>
                                                <span>Updated 1 hour ago</span>
                                            </div>
                                        </div>
                                    </div>
                                    <Button size="sm" variant="ghost">Continue</Button>
                                </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Analytics Preview */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Top Performing Assets</CardTitle>
                        <CardDescription>Resources with highest engagement.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {resources.slice(0, 3).map((res, i) => (
                                <div key={res.id} className="flex items-center gap-3">
                                    <div className="font-mono text-muted-foreground w-4 text-sm font-bold">0{i + 1}</div>
                                    <div className="flex-1">
                                        <div className="text-sm font-medium truncate">{res.title}</div>
                                        <div className="text-xs text-muted-foreground flex items-center gap-2">
                                            <span className="capitalize">{res.type}</span>
                                            <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                                            <span className="text-green-600 flex items-center"><TrendingUp className="w-3 h-3 mr-0.5"/> 98% Used</span>
                                        </div>
                                    </div>
                                    <Badge variant="secondary" className="ml-auto">High Impact</Badge>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 pt-4 border-t text-center">
                            <Button variant="ghost" className="text-primary w-full">View Full Analytics</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
