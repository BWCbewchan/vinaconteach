"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CRMSettingsPage() {
    return (
        <div className="space-y-6 max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight">CRM Configuration</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Pipeline Stages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-2">
                        <Label>Default Stages (Comma separated)</Label>
                        <Input defaultValue="New, Contacted, Interested, Deposit, Paid, Converted" />
                    </div>
                    <Button>Update Stages</Button>
                </CardContent>
            </Card>
        </div>
    );
}
