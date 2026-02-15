"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { roles as initialRoles, Role } from "@/lib/mock-data";
import { Edit, Plus, Shield, Trash2 } from "lucide-react";
import { useState } from "react";

const ALL_PERMISSIONS = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'courses', label: 'Quản lý Bộ môn' },
    { key: 'classes', label: 'Quản lý Lớp học' },
    { key: 'teachers', label: 'Quản lý Giáo viên' },
    { key: 'students', label: 'Quản lý Học viên' },
    { key: 'branches', label: 'Quản lý Chi nhánh' },
    { key: 'finance', label: 'Tài chính' },
    { key: 'roles', label: 'Quản lý Roles' },
    { key: 'tickets', label: 'Ticket System' },
    { key: 'settings', label: 'Cài đặt hệ thống' },
    { key: 'crm_dashboard', label: 'CRM Dashboard' },
    { key: 'leads', label: 'CRM Leads' },
    { key: 'pipeline', label: 'CRM Pipeline' },
    { key: 'trial_classes', label: 'Lớp Trải nghiệm' },
    { key: 'reup_sale', label: 'Re-up Sale' },
    { key: 'reports', label: 'Báo cáo' },
];

export default function RolesPage() {
    const [roleList, setRoleList] = useState<Role[]>(initialRoles);
    const [isOpen, setIsOpen] = useState(false);
    const [editingRole, setEditingRole] = useState<Role | null>(null);
    const [formName, setFormName] = useState('');
    const [formPerms, setFormPerms] = useState<string[]>([]);

    const openCreate = () => {
        setEditingRole(null);
        setFormName('');
        setFormPerms([]);
        setIsOpen(true);
    };

    const openEdit = (role: Role) => {
        setEditingRole(role);
        setFormName(role.name);
        setFormPerms([...role.permissions]);
        setIsOpen(true);
    };

    const togglePerm = (key: string) => {
        setFormPerms(prev => prev.includes(key) ? prev.filter(p => p !== key) : [...prev, key]);
    };

    const handleSave = () => {
        if (editingRole) {
            setRoleList(prev => prev.map(r => r.id === editingRole.id ? { ...r, name: formName, permissions: formPerms } : r));
        } else {
            setRoleList(prev => [...prev, { id: `role_${Date.now()}`, name: formName, permissions: formPerms }]);
        }
        setIsOpen(false);
    };

    const handleDelete = (id: string) => {
        setRoleList(prev => prev.filter(r => r.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Quản lý Roles</h1>
                    <p className="text-muted-foreground mt-1">Tạo và phân quyền truy cập cho các vai trò trong hệ thống</p>
                </div>
                <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" /> Tạo Role mới</Button>
            </div>

            <div className="grid gap-4">
                {roleList.map(role => (
                    <Card key={role.id}>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <Shield className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-lg">{role.name}</CardTitle>
                                    <CardDescription>{role.permissions.length} quyền truy cập</CardDescription>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => openEdit(role)}>
                                    <Edit className="mr-1 h-3 w-3" /> Sửa
                                </Button>
                                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => handleDelete(role.id)}>
                                    <Trash2 className="h-3 w-3" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {role.permissions.map(perm => {
                                    const label = ALL_PERMISSIONS.find(p => p.key === perm)?.label || perm;
                                    return <Badge key={perm} variant="outline">{label}</Badge>;
                                })}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Create/Edit Dialog */}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="sm:max-w-[550px]">
                    <DialogHeader>
                        <DialogTitle>{editingRole ? 'Chỉnh sửa Role' : 'Tạo Role mới'}</DialogTitle>
                        <DialogDescription>Đặt tên và chọn quyền truy cập cho role này.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="grid gap-2">
                            <Label>Tên Role *</Label>
                            <Input value={formName} onChange={e => setFormName(e.target.value)} placeholder="VD: Academic Manager" />
                        </div>
                        <div className="grid gap-2">
                            <Label>Quyền truy cập</Label>
                            <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto">
                                {ALL_PERMISSIONS.map(perm => (
                                    <label key={perm.key} className="flex items-center gap-2 p-2 rounded-md border cursor-pointer hover:bg-muted/50 transition-colors">
                                        <input type="checkbox" checked={formPerms.includes(perm.key)} onChange={() => togglePerm(perm.key)} className="rounded" />
                                        <span className="text-sm">{perm.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsOpen(false)}>Hủy</Button>
                        <Button onClick={handleSave} disabled={!formName}>Lưu</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
