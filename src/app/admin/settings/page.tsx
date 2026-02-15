"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function AdminSettingsPage() {
    return (
        <div className="space-y-6 max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>

            <Card>
                <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Configure basic system information.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Institute Name</Label>
                        <Input defaultValue="Vinacon Institute" />
                    </div>
                    <div className="space-y-2">
                        <Label>Support Email</Label>
                        <Input defaultValue="support@vinacon.edu.vn" />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Features</CardTitle>
                    <CardDescription>Toggle optional system modules.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="font-medium">Online Payments</div>
                            <div className="text-sm text-muted-foreground">Allow students to pay for courses online.</div>
                        </div>
                        <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="font-medium">Public Registrations</div>
                            <div className="text-sm text-muted-foreground">Allow new users to create accounts without approval.</div>
                        </div>
                        <Switch defaultChecked />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
