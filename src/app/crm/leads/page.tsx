"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Lead, courses, getUserById, leads as initialLeads, users } from "@/lib/mock-data";
import { Filter, Mail, Phone, Plus, Search } from "lucide-react";
import { useState } from "react";

const STATUS_COLORS: Record<string, string> = {
    New: 'bg-blue-100 text-blue-800',
    Contacted: 'bg-yellow-100 text-yellow-800',
    Interested: 'bg-purple-100 text-purple-800',
    Deposit: 'bg-orange-100 text-orange-800',
    Paid: 'bg-green-100 text-green-800',
    Converted: 'bg-emerald-100 text-emerald-800',
};

export default function LeadsPage() {
    const [leadList, setLeadList] = useState<Lead[]>(initialLeads);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [filterType, setFilterType] = useState<string>('all');
    const [isOpen, setIsOpen] = useState(false);
    const [newLead, setNewLead] = useState({ name: '', email: '', phone: '', courseInterest: '', source: 'Facebook' as Lead['source'], type: 'trial' as Lead['type'], branch: 'HCM' as Lead['branch'], notes: '' });

    const salesReps = users.filter(u => u.role === 'sale');

    const filtered = leadList.filter(l => {
        if (filterStatus !== 'all' && l.status !== filterStatus) return false;
        if (filterType !== 'all' && l.type !== filterType) return false;
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            if (!l.name.toLowerCase().includes(q) && !l.email.toLowerCase().includes(q) && !l.phone.includes(q)) return false;
        }
        return true;
    });

    const handleAdd = () => {
        const lead: Lead = {
            id: `l_${Date.now()}`, ...newLead,
            status: 'New', salesRepId: salesReps[0]?.id || '',
            createdAt: new Date().toISOString(),
        };
        setLeadList(prev => [...prev, lead]);
        setNewLead({ name: '', email: '', phone: '', courseInterest: '', source: 'Facebook', type: 'trial', branch: 'HCM', notes: '' });
        setIsOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Quản lý Leads</h1>
                    <p className="text-muted-foreground mt-1">Theo dõi và chuyển đổi khách hàng tiềm năng</p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2 h-4 w-4" /> Thêm Lead</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Thêm Lead mới</DialogTitle>
                            <DialogDescription>Nhập thông tin khách hàng tiềm năng.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2"><Label>Họ tên *</Label><Input value={newLead.name} onChange={e => setNewLead(p => ({ ...p, name: e.target.value }))} /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2"><Label>Email *</Label><Input type="email" value={newLead.email} onChange={e => setNewLead(p => ({ ...p, email: e.target.value }))} /></div>
                                <div className="grid gap-2"><Label>SĐT *</Label><Input value={newLead.phone} onChange={e => setNewLead(p => ({ ...p, phone: e.target.value }))} /></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Bộ môn quan tâm</Label>
                                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newLead.courseInterest} onChange={e => setNewLead(p => ({ ...p, courseInterest: e.target.value }))}>
                                        <option value="">Chọn</option>
                                        {courses.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Hình thức</Label>
                                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newLead.type} onChange={e => setNewLead(p => ({ ...p, type: e.target.value as Lead['type'] }))}>
                                        <option value="trial">Học trải nghiệm</option>
                                        <option value="direct">Đăng ký trực tiếp</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Nguồn</Label>
                                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newLead.source} onChange={e => setNewLead(p => ({ ...p, source: e.target.value as Lead['source'] }))}>
                                        <option value="Facebook">Facebook</option><option value="Website">Website</option><option value="Referral">Referral</option><option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Chi nhánh</Label>
                                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={newLead.branch} onChange={e => setNewLead(p => ({ ...p, branch: e.target.value as Lead['branch'] }))}>
                                        <option value="HCM">HCM</option><option value="HN">HN</option><option value="DN">DN</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid gap-2"><Label>Ghi chú</Label><Textarea value={newLead.notes} onChange={e => setNewLead(p => ({ ...p, notes: e.target.value }))} rows={2} /></div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsOpen(false)}>Hủy</Button>
                            <Button onClick={handleAdd} disabled={!newLead.name || !newLead.email || !newLead.phone}>Thêm</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Filters */}
            <div className="flex gap-3 flex-wrap items-center">
                <div className="relative max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Tìm theo tên, email, SĐT..." className="pl-9" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                </div>
                <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <select className="h-9 rounded-md border border-input bg-background px-3 text-sm" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                        <option value="all">Tất cả TT</option>
                        {['New', 'Contacted', 'Interested', 'Deposit', 'Paid', 'Converted'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <select className="h-9 rounded-md border border-input bg-background px-3 text-sm" value={filterType} onChange={e => setFilterType(e.target.value)}>
                        <option value="all">Tất cả HT</option>
                        <option value="trial">Trải nghiệm</option>
                        <option value="direct">Trực tiếp</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Lead</TableHead>
                                <TableHead>Liên hệ</TableHead>
                                <TableHead>Bộ môn</TableHead>
                                <TableHead>Hình thức</TableHead>
                                <TableHead>Nguồn</TableHead>
                                <TableHead>Sales</TableHead>
                                <TableHead>Trạng thái</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map(lead => {
                                const salesRep = getUserById(lead.salesRepId);
                                return (
                                    <TableRow key={lead.id}>
                                        <TableCell>
                                            <p className="font-medium">{lead.name}</p>
                                            <p className="text-xs text-muted-foreground">{new Date(lead.createdAt).toLocaleDateString('vi-VN')}</p>
                                        </TableCell>
                                        <TableCell>
                                            <div className="space-y-0.5">
                                                <div className="flex items-center gap-1 text-sm"><Mail className="h-3 w-3" /> {lead.email}</div>
                                                <div className="flex items-center gap-1 text-sm"><Phone className="h-3 w-3" /> {lead.phone}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{lead.courseInterest}</TableCell>
                                        <TableCell>
                                            <Badge variant={lead.type === 'trial' ? 'default' : 'outline'}>
                                                {lead.type === 'trial' ? 'Trải nghiệm' : 'Trực tiếp'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell><Badge variant="outline">{lead.source}</Badge></TableCell>
                                        <TableCell>{salesRep?.name || '—'}</TableCell>
                                        <TableCell>
                                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${STATUS_COLORS[lead.status] || ''}`}>{lead.status}</span>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                    {filtered.length === 0 && <p className="text-center text-muted-foreground py-8">Không có leads.</p>}
                </CardContent>
            </Card>
        </div>
    );
}
