"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getUserById, tickets as initialTickets, TicketData } from "@/lib/mock-data";
import { AlertCircle, CalendarDays, Check, CheckCircle, Clock, Filter, Inbox, MessageSquare, X, XCircle } from "lucide-react";
import { useState } from "react";

const TICKET_TYPE_LABELS: Record<string, string> = {
    class_open: 'Mở lớp',
    teacher_leave: 'Xin nghỉ',
    schedule_change: 'Đổi lịch',
    general: 'Chung',
};

const TICKET_TYPE_COLORS: Record<string, string> = {
    class_open: 'bg-blue-500/10 text-blue-700',
    teacher_leave: 'bg-orange-500/10 text-orange-700',
    schedule_change: 'bg-purple-500/10 text-purple-700',
    general: 'bg-gray-500/10 text-gray-700',
};

export default function TicketsPage() {
    const [ticketList, setTicketList] = useState<TicketData[]>(initialTickets);
    const [filterType, setFilterType] = useState<string>('all');
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [selectedTicket, setSelectedTicket] = useState<TicketData | null>(null);
    const [response, setResponse] = useState('');

    const filtered = ticketList.filter(t => {
        if (filterType !== 'all' && t.type !== filterType) return false;
        if (filterStatus !== 'all' && t.status !== filterStatus) return false;
        return true;
    });

    const pendingCount = ticketList.filter(t => t.status === 'pending').length;

    const handleAction = (id: string, action: 'approved' | 'rejected') => {
        setTicketList(prev => prev.map(t =>
            t.id === id ? { ...t, status: action, respondedAt: new Date().toISOString(), response: response || (action === 'approved' ? 'Đã duyệt.' : 'Đã từ chối.') } : t
        ));
        setSelectedTicket(null);
        setResponse('');
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Ticket System</h1>
                    <p className="text-muted-foreground mt-1">Xử lý yêu cầu từ giáo viên, nhân viên bán hàng</p>
                </div>
                {pendingCount > 0 && (
                    <Badge variant="destructive" className="text-sm px-3 py-1">
                        <AlertCircle className="mr-1 h-3 w-3" /> {pendingCount} chờ xử lý
                    </Badge>
                )}
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Tổng Tickets</CardTitle>
                        <Inbox className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold">{ticketList.length}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Chờ xử lý</CardTitle>
                        <Clock className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold text-yellow-600">{pendingCount}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Đã duyệt</CardTitle>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold text-green-600">{ticketList.filter(t => t.status === 'approved').length}</div></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Từ chối</CardTitle>
                        <XCircle className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent><div className="text-2xl font-bold text-red-600">{ticketList.filter(t => t.status === 'rejected').length}</div></CardContent>
                </Card>
            </div>

            {/* Filters */}
            <div className="flex gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Loại:</span>
                    {['all', 'class_open', 'teacher_leave', 'schedule_change', 'general'].map(type => (
                        <Button key={type} variant={filterType === type ? 'default' : 'outline'} size="sm" onClick={() => setFilterType(type)}>
                            {type === 'all' ? 'Tất cả' : TICKET_TYPE_LABELS[type]}
                        </Button>
                    ))}
                </div>
                <div className="flex items-center gap-2 ml-4">
                    <span className="text-sm text-muted-foreground">TT:</span>
                    {['all', 'pending', 'approved', 'rejected'].map(status => (
                        <Button key={status} variant={filterStatus === status ? 'default' : 'outline'} size="sm" onClick={() => setFilterStatus(status)}>
                            {status === 'all' ? 'Tất cả' : status === 'pending' ? 'Chờ' : status === 'approved' ? 'Duyệt' : 'Từ chối'}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Ticket List */}
            <div className="space-y-3">
                {filtered.map(ticket => {
                    const fromUser = getUserById(ticket.from);
                    return (
                        <Card key={ticket.id} className={`cursor-pointer hover:shadow-md transition-shadow ${ticket.status === 'pending' ? 'border-yellow-200 bg-yellow-50/30' : ''}`}
                            onClick={() => { setSelectedTicket(ticket); setResponse(ticket.response || ''); }}>
                            <CardContent className="p-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-3 flex-1">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-sm shrink-0">
                                            {fromUser?.name.split(' ').pop()?.[0] || '?'}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-semibold">{fromUser?.name || ticket.from}</span>
                                                <Badge variant="outline" className="text-xs">{ticket.fromRole}</Badge>
                                                <span className={`text-xs px-2 py-0.5 rounded-full ${TICKET_TYPE_COLORS[ticket.type]}`}>
                                                    {TICKET_TYPE_LABELS[ticket.type]}
                                                </span>
                                            </div>
                                            <p className="font-medium text-sm">{ticket.subject}</p>
                                            <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">{ticket.message}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1 ml-4">
                                        <Badge variant={ticket.status === 'pending' ? 'default' : ticket.status === 'approved' ? 'default' : 'secondary'}
                                            className={ticket.status === 'pending' ? 'bg-yellow-500' : ticket.status === 'approved' ? 'bg-green-500' : 'bg-red-500'}>
                                            {ticket.status === 'pending' ? 'Chờ' : ticket.status === 'approved' ? 'Duyệt' : 'Từ chối'}
                                        </Badge>
                                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                                            <CalendarDays className="h-3 w-3" />
                                            {new Date(ticket.createdAt).toLocaleDateString('vi-VN')}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
                {filtered.length === 0 && (
                    <div className="text-center text-muted-foreground py-12">
                        <Inbox className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>Không có ticket nào.</p>
                    </div>
                )}
            </div>

            {/* Detail Dialog */}
            <Dialog open={!!selectedTicket} onOpenChange={() => setSelectedTicket(null)}>
                <DialogContent className="sm:max-w-[550px]">
                    {selectedTicket && (
                        <>
                            <DialogHeader>
                                <div className="flex items-center gap-2">
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${TICKET_TYPE_COLORS[selectedTicket.type]}`}>
                                        {TICKET_TYPE_LABELS[selectedTicket.type]}
                                    </span>
                                    <Badge variant={selectedTicket.status === 'pending' ? 'default' : selectedTicket.status === 'approved' ? 'default' : 'secondary'}
                                        className={selectedTicket.status === 'pending' ? 'bg-yellow-500' : selectedTicket.status === 'approved' ? 'bg-green-500' : 'bg-red-500'}>
                                        {selectedTicket.status === 'pending' ? 'Chờ xử lý' : selectedTicket.status === 'approved' ? 'Đã duyệt' : 'Đã từ chối'}
                                    </Badge>
                                </div>
                                <DialogTitle className="text-left">{selectedTicket.subject}</DialogTitle>
                                <DialogDescription>
                                    Từ: {getUserById(selectedTicket.from)?.name || selectedTicket.from} ({selectedTicket.fromRole}) — {new Date(selectedTicket.createdAt).toLocaleString('vi-VN')}
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="bg-muted/50 rounded-lg p-4">
                                    <p className="text-sm whitespace-pre-wrap">{selectedTicket.message}</p>
                                </div>

                                {selectedTicket.status === 'pending' ? (
                                    <div className="space-y-3">
                                        <div className="grid gap-2">
                                            <Label>Phản hồi</Label>
                                            <Textarea value={response} onChange={e => setResponse(e.target.value)} placeholder="Nhập phản hồi..." rows={3} />
                                        </div>
                                        <div className="flex gap-2 justify-end">
                                            <Button variant="destructive" onClick={() => handleAction(selectedTicket.id, 'rejected')}>
                                                <X className="mr-1 h-4 w-4" /> Từ chối
                                            </Button>
                                            <Button onClick={() => handleAction(selectedTicket.id, 'approved')}>
                                                <Check className="mr-1 h-4 w-4" /> Duyệt
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    selectedTicket.response && (
                                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                            <p className="text-sm font-medium text-green-700 mb-1 flex items-center gap-1">
                                                <MessageSquare className="h-3 w-3" /> Phản hồi từ Admin
                                            </p>
                                            <p className="text-sm">{selectedTicket.response}</p>
                                            {selectedTicket.respondedAt && (
                                                <p className="text-xs text-muted-foreground mt-2">{new Date(selectedTicket.respondedAt).toLocaleString('vi-VN')}</p>
                                            )}
                                        </div>
                                    )
                                )}
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
