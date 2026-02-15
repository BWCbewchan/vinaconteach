"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { users } from "@/lib/mock-data";
import { Plus } from "lucide-react";

export default function AdminUsersPage() {
    const getRoleBadgeColor = (role: string) => {
        switch (role) {
            case 'admin': return 'destructive'; // Red for admin
            case 'teacher': return 'default'; // Black/standard for teacher
            case 'student': return 'secondary'; // Gray for student
            case 'sale': return 'outline';
            default: return 'outline';
        }
    };

    const UserTable = ({ roleFilter }: { roleFilter: string }) => {
        const filteredUsers = roleFilter === 'all'
            ? users
            : users.filter(u => u.role === roleFilter);

        return (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredUsers.map((user) => (
                        <TableRow key={user.id}>
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>
                                <Badge variant={getRoleBadgeColor(user.role) as any} className="capitalize">
                                    {user.role}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="sm">Edit</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                    {filteredUsers.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={4} className="h-24 text-center">
                                No users found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">User Management</h1>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button><Plus className="w-4 h-4 mr-2" /> Add User</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New User</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" placeholder="John Doe" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="john@example.com" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="role">Role</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="student">Student</SelectItem>
                                        <SelectItem value="teacher">Teacher</SelectItem>
                                        <SelectItem value="admin">Admin</SelectItem>
                                        <SelectItem value="sale">Sale Staff</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button>Create User</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="flex items-center gap-4">
                <Input placeholder="Search users by name or email..." className="max-w-md" />
            </div>

            <Tabs defaultValue="all" className="w-full">
                <TabsList>
                    <TabsTrigger value="all">All Users</TabsTrigger>
                    <TabsTrigger value="student">Students</TabsTrigger>
                    <TabsTrigger value="teacher">Teachers</TabsTrigger>
                    <TabsTrigger value="admin">Admins</TabsTrigger>
                    <TabsTrigger value="sale">Sales</TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="mt-4">
                    <Card><CardContent className="pt-6"><UserTable roleFilter="all" /></CardContent></Card>
                </TabsContent>
                <TabsContent value="student" className="mt-4">
                    <Card><CardContent className="pt-6"><UserTable roleFilter="student" /></CardContent></Card>
                </TabsContent>
                <TabsContent value="teacher" className="mt-4">
                    <Card><CardContent className="pt-6"><UserTable roleFilter="teacher" /></CardContent></Card>
                </TabsContent>
                <TabsContent value="admin" className="mt-4">
                    <Card><CardContent className="pt-6"><UserTable roleFilter="admin" /></CardContent></Card>
                </TabsContent>
                <TabsContent value="sale" className="mt-4">
                    <Card><CardContent className="pt-6"><UserTable roleFilter="sale" /></CardContent></Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
