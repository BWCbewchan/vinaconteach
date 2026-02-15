"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardFooter } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { folders as mockFolders, resources as mockResources } from "@/lib/mock-data";
import { ChevronRight, FileImage, FileText, Filter, Folder as FolderIcon, FolderPlus, Home, Layout, MoreHorizontal, Search, Upload, Video } from "lucide-react";
import { useState } from "react";

export default function RndResourcesPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // Breadcrumbs logic
    const getBreadcrumbs = () => {
        const crumbs = [{ id: null, name: 'Home' }];
        if (!currentFolderId) return crumbs;

        let current = mockFolders.find(f => f.id === currentFolderId);
        const path = [];
        while (current) {
            path.unshift({ id: current.id, name: current.name });
            // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
            const parentId = current.parentId;
            current = mockFolders.find(f => f.id === parentId);
        }
        return [...crumbs, ...path];
    };

    // Filter Logic
    const currentFolders = mockFolders.filter(f => f.parentId === currentFolderId);
    const currentFiles = mockResources.filter(r => r.folderId === currentFolderId);

    const filteredFiles = currentFiles.filter(res => {
        const matchesSearch = res.title.toLowerCase().includes(searchTerm.toLowerCase()) || res.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesType = typeFilter === 'all' || res.type === typeFilter;
        return matchesSearch && matchesType;
    });

    const getIcon = (type: string) => {
        switch (type) {
            case 'video': return <Video className="h-10 w-10 text-red-500" />;
            case 'pdf': return <FileText className="h-10 w-10 text-orange-500" />;
            case 'image': return <FileImage className="h-10 w-10 text-blue-500" />;
            default: return <FileText className="h-10 w-10 text-slate-500" />;
        }
    };

    return (
        <TooltipProvider>
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Resource Center</h1>
                        <p className="text-muted-foreground">Manage and organize curriculum assets.</p>
                    </div>
                    <div className="flex gap-2">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline"><FolderPlus className="mr-2 h-4 w-4" /> New Folder</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Create New Folder</DialogTitle>
                                </DialogHeader>
                                <div className="grid gap-2 py-4">
                                    <Label>Folder Name</Label>
                                    <Input placeholder="e.g. Revit 2025" />
                                </div>
                                <DialogFooter>
                                    <Button>Create Folder</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>

                        <Dialog>
                            <DialogTrigger asChild>
                                <Button><Upload className="mr-2 h-4 w-4" /> Upload Resource</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Upload Resource</DialogTitle>
                                    <DialogDescription>Add to: {getBreadcrumbs()[getBreadcrumbs().length - 1].name}</DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid gap-2">
                                        <Label>Title</Label>
                                        <Input placeholder="Resource title" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Type</Label>
                                        <Select>
                                            <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="pdf">PDF</SelectItem>
                                                <SelectItem value="video">Video</SelectItem>
                                                <SelectItem value="image">Image</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>File</Label>
                                        <Input type="file" />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button>Upload</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-1 text-sm text-muted-foreground overflow-hidden">
                        {getBreadcrumbs().map((crumb, index) => (
                            <div key={crumb.id || 'home'} className="flex items-center gap-1">
                                {index > 0 && <ChevronRight className="h-4 w-4" />}
                                <button
                                    onClick={() => setCurrentFolderId(crumb.id as string | null)}
                                    className={`hover:text-primary transition-colors hover:underline ${index === getBreadcrumbs().length - 1 ? 'font-semibold text-foreground' : ''}`}
                                >
                                    {index === 0 ? <Home className="h-4 w-4" /> : crumb.name}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:w-[250px]">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search..."
                                className="pl-8 h-9"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Select value={typeFilter} onValueChange={setTypeFilter}>
                            <SelectTrigger className="w-[130px] h-9">
                                <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
                                <SelectValue placeholder="Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Types</SelectItem>
                                <SelectItem value="pdf">PDF</SelectItem>
                                <SelectItem value="video">Video</SelectItem>
                                <SelectItem value="image">Image</SelectItem>
                            </SelectContent>
                        </Select>
                        <div className="flex items-center border rounded-md h-9 bg-background">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className={`h-8 w-8 rounded-none rounded-l-md ${viewMode === 'grid' ? 'bg-muted' : ''}`}
                                        onClick={() => setViewMode('grid')}
                                    >
                                        <Layout className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>Grid View</TooltipContent>
                            </Tooltip>
                            <Separator orientation="vertical" className="h-4" />
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className={`h-8 w-8 rounded-none rounded-r-md ${viewMode === 'list' ? 'bg-muted' : ''}`}
                                        onClick={() => setViewMode('list')}
                                    >
                                        <Layout className="h-4 w-4 rotate-90" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>List View</TooltipContent>
                            </Tooltip>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="bg-slate-50/50 border rounded-lg min-h-[500px] p-4">
                    {/* Folders Section */}
                    {currentFolders.length > 0 && !searchTerm && (
                        <div className="mb-6">
                            <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-1">Folders</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {currentFolders.map(folder => (
                                    <div
                                        key={folder.id}
                                        className="bg-white border p-3 rounded-lg flex items-center gap-3 cursor-pointer hover:shadow-md hover:border-primary/50 transition-all"
                                        onDoubleClick={() => setCurrentFolderId(folder.id)}
                                    >
                                        <FolderIcon className="h-8 w-8 text-yellow-400 fill-yellow-100" />
                                        <div className="min-w-0">
                                            <div className="font-medium text-sm truncate" title={folder.name}>{folder.name}</div>
                                            <div className="text-[10px] text-muted-foreground">{folder.createdAt}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Files Section */}
                    <div>
                        {currentFolders.length === 0 && filteredFiles.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-[400px] text-muted-foreground">
                                <div className="bg-muted/50 p-6 rounded-full mb-4">
                                    <FolderPlus className="h-12 w-12 text-muted-foreground/50" />
                                </div>
                                <h3 className="text-lg font-medium">This folder is empty</h3>
                                <p className="text-sm max-w-xs text-center mt-2">Upload resources or create sub-folders to get started.</p>
                                <Button variant="outline" className="mt-4"><Upload className="mr-2 h-4 w-4" /> Upload Now</Button>
                            </div>
                        ) : (
                            <>
                                <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-1">Files ({filteredFiles.length})</h3>
                                {viewMode === 'grid' ? (
                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                        {filteredFiles.map(res => (
                                            <Card key={res.id} className="group cursor-pointer hover:shadow-md transition-all overflow-hidden border-muted">
                                                <div className="aspect-square bg-white flex items-center justify-center relative border-b">
                                                    {getIcon(res.type)}
                                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2">
                                                        <Button variant="secondary" size="icon" className="rounded-full h-8 w-8"><Search className="h-4 w-4" /></Button>
                                                        <Button variant="secondary" size="icon" className="rounded-full h-8 w-8 text-destructive"><MoreHorizontal className="h-4 w-4" /></Button>
                                                    </div>
                                                </div>
                                                <CardFooter className="p-2.5 flex flex-col items-start gap-0.5">
                                                    <h3 className="font-medium text-xs md:text-sm line-clamp-1 w-full" title={res.title}>{res.title}</h3>
                                                    <div className="flex justify-between w-full text-[10px] text-muted-foreground mt-1">
                                                        <span className="uppercase">{res.type}</span>
                                                        <span>{res.size || '1MB'}</span>
                                                    </div>
                                                </CardFooter>
                                            </Card>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="bg-white border rounded-md divide-y">
                                        {filteredFiles.map(res => (
                                            <div key={res.id} className="flex items-center justify-between p-3 hover:bg-muted/50 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-8 w-8 flex items-center justify-center bg-slate-50 rounded">
                                                        {getIcon(res.type)}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-sm">{res.title}</div>
                                                        <div className="text-xs text-muted-foreground flex items-center gap-2">
                                                            <span className="capitalize">{res.type}</span>
                                                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                                            <span>{res.createdAt}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    {res.tags.slice(0, 2).map(t => <Badge key={t} variant="secondary" className="text-[10px] h-5">{t}</Badge>)}
                                                    <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </TooltipProvider>
    );
}
