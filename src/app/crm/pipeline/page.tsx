"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { leads } from "@/lib/mock-data";

export default function CRMPipelinePage() {
    const stages = ['New', 'Contacted', 'Interested', 'Deposit', 'Paid', 'Converted'];

    return (
        <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
            <div className="flex items-center justify-between shrink-0">
                <h1 className="text-3xl font-bold tracking-tight">Sales Pipeline</h1>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 h-full">
                {stages.map((stage) => (
                    <div key={stage} className="min-w-[280px] w-[280px] bg-muted/30 rounded-lg p-3 flex flex-col h-full">
                        <div className="font-semibold mb-3 px-2 flex justify-between items-center">
                            {stage}
                            <Badge variant="secondary" className="bg-white">
                                {leads.filter(l => l.status === stage).length}
                            </Badge>
                        </div>
                        <div className="space-y-3 overflow-y-auto flex-1 px-1">
                            {leads.filter(l => l.status === stage).length === 0 && (
                                <div className="text-center py-4 text-xs text-muted-foreground border-2 border-dashed rounded-lg">No leads</div>
                            )}
                            {leads.filter(l => l.status === stage).map(lead => (
                                <Card key={lead.id} className="cursor-move hover:shadow-md transition-shadow">
                                    <CardContent className="p-3 space-y-2">
                                        <div className="font-medium">{lead.name}</div>
                                        <div className="text-xs text-muted-foreground">{lead.courseInterest}</div>
                                        <div className="flex justify-between items-center mt-2">
                                            <Badge variant="outline" className="text-[10px] h-5">{lead.source}</Badge>
                                            <span className="text-[10px] text-muted-foreground">3d ago</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
