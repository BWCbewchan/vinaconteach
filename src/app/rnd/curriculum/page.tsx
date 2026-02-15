"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { courses, curriculums, learningOutcomes } from "@/lib/mock-data";
import { Archive, ArrowLeft, ArrowRight, BookOpen, Edit, FileText, Layout, Plus, Save, Target, Trash2, Video } from "lucide-react";
import { useState } from "react";

export default function RndAdvancedCurriculumPage() {
    const [selectedCurriculumId, setSelectedCurriculumId] = useState<string | null>(null);
    const selectedCur = curriculums.find(c => c.id === selectedCurriculumId);

    // Wizard State
    const [wizardOpen, setWizardOpen] = useState(false);
    const [wizardStep, setWizardStep] = useState(1);
    const [newCurriculum, setNewCurriculum] = useState({ courseId: '', version: '1.0', template: 'blank' });

    const handleNextStep = () => setWizardStep(prev => prev + 1);
    const handlePrevStep = () => setWizardStep(prev => prev - 1);
    const handleCreate = () => {
        setWizardOpen(false);
        alert("Mock: New curriculum created successfully!");
        setWizardStep(1);
    };

    return (
        <TooltipProvider>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Curriculum Design Studio</h1>
                        <p className="text-muted-foreground">Version control, learning outcomes, and advanced sequencing.</p>
                    </div>

                    <Dialog open={wizardOpen} onOpenChange={setWizardOpen}>
                        <DialogTrigger asChild>
                            <Button><Plus className="mr-2 h-4 w-4" /> New Curriculum</Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                            <DialogHeader>
                                <DialogTitle>Create New Curriculum</DialogTitle>
                                <DialogDescription>Step {wizardStep} of 3</DialogDescription>
                            </DialogHeader>

                            <div className="py-6">
                                {/* Steps Indicator */}
                                <div className="flex items-center gap-2 mb-8 justify-center">
                                    {[1, 2, 3].map(step => (
                                        <div key={step} className="flex items-center gap-2">
                                            <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${wizardStep === step ? 'bg-primary text-primary-foreground' : wizardStep > step ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'}`}>
                                                {step}
                                            </div>
                                            {step < 3 && <div className={`h-1 w-12 rounded ${wizardStep > step ? 'bg-green-500' : 'bg-muted'}`} />}
                                        </div>
                                    ))}
                                </div>

                                {wizardStep === 1 && (
                                    <div className="space-y-4">
                                        <h3 className="font-semibold text-lg">Select Target Course</h3>
                                        <p className="text-sm text-muted-foreground">Which course is this curriculum for?</p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {courses.map(course => (
                                                <div
                                                    key={course.id}
                                                    className={`border p-4 rounded-lg cursor-pointer hover:border-primary transition-all ${newCurriculum.courseId === course.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : ''}`}
                                                    onClick={() => setNewCurriculum({ ...newCurriculum, courseId: course.id })}
                                                >
                                                    <div className="font-medium">{course.title}</div>
                                                    <div className="text-xs text-muted-foreground">{course.level} • {course.duration}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {wizardStep === 2 && (
                                    <div className="space-y-4">
                                        <h3 className="font-semibold text-lg">Version & Details</h3>
                                        <div className="grid gap-4">
                                            <div className="grid gap-2">
                                                <Label>Version Number</Label>
                                                <Input
                                                    value={newCurriculum.version}
                                                    onChange={e => setNewCurriculum({ ...newCurriculum, version: e.target.value })}
                                                    placeholder="1.0"
                                                />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label>Internal Description</Label>
                                                <Textarea placeholder="Notes for R&D team..." />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {wizardStep === 3 && (
                                    <div className="space-y-4">
                                        <h3 className="font-semibold text-lg">Start from Template</h3>
                                        <div className="grid grid-cols-3 gap-4">
                                            <div
                                                className={`border p-4 rounded-lg cursor-pointer text-center hover:bg-muted ${newCurriculum.template === 'blank' ? 'border-primary bg-primary/5' : ''}`}
                                                onClick={() => setNewCurriculum({ ...newCurriculum, template: 'blank' })}
                                            >
                                                <FileText className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                                                <div className="font-medium">Blank Canvas</div>
                                            </div>
                                            <div
                                                className={`border p-4 rounded-lg cursor-pointer text-center hover:bg-muted ${newCurriculum.template === 'copy' ? 'border-primary bg-primary/5' : ''}`}
                                                onClick={() => setNewCurriculum({ ...newCurriculum, template: 'copy' })}
                                            >
                                                <BookOpen className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                                                <div className="font-medium">Copy Existing</div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <DialogFooter>
                                {wizardStep > 1 && (
                                    <Button variant="outline" onClick={handlePrevStep}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
                                )}
                                {wizardStep < 3 ? (
                                    <Button onClick={handleNextStep} disabled={wizardStep === 1 && !newCurriculum.courseId}>Next <ArrowRight className="ml-2 h-4 w-4" /></Button>
                                ) : (
                                    <Button onClick={handleCreate}>Create Curriculum</Button>
                                )}
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Sidebar List */}
                    <Card className="lg:col-span-3 h-fit">
                        <CardHeader className="px-4 py-3 border-b bg-muted/30">
                            <CardTitle className="text-sm font-semibold">Active Curriculums</CardTitle>
                        </CardHeader>
                        <div className="p-2 space-y-1 max-h-[70vh] overflow-y-auto">
                            {curriculums.map(cur => (
                                <div
                                    key={cur.id}
                                    className={`p-3 rounded-md border cursor-pointer transition-all ${selectedCurriculumId === cur.id ? 'bg-primary/5 border-primary shadow-sm' : 'hover:bg-muted'}`}
                                    onClick={() => setSelectedCurriculumId(cur.id)}
                                >
                                    <div className="font-medium text-sm line-clamp-1">{cur.title}</div>
                                    <div className="flex items-center justify-between mt-2">
                                        <Badge variant={cur.status === 'Active' ? 'default' : cur.status === 'Draft' ? 'outline' : 'secondary'} className="text-[10px] px-1.5 h-5">
                                            {cur.status} v{cur.version}
                                        </Badge>
                                        <span className="text-[10px] text-muted-foreground">{cur.updatedAt}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Main Editor */}
                    <Card className="lg:col-span-9">
                        {selectedCur ? (
                            <>
                                <div className="border-b px-6 py-4 bg-muted/10 flex justify-between items-center sticky top-0 bg-background z-10">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h2 className="text-xl font-bold">{selectedCur.title}</h2>
                                            <Badge variant="outline">v{selectedCur.version}</Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{selectedCur.description}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button variant="outline" size="sm"><Archive className="w-4 h-4 mr-2" /> Archive</Button>
                                            </TooltipTrigger>
                                            <TooltipContent>Move to archive</TooltipContent>
                                        </Tooltip>
                                        <Button size="sm"><Save className="w-4 h-4 mr-2" /> Publish Changes</Button>
                                    </div>
                                </div>

                                <CardContent className="p-6 space-y-8">
                                    {/* Learning Outcomes Mapping */}
                                    <div>
                                        <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                                            <Target className="w-5 h-5 text-green-600" /> Program Learning Outcomes
                                        </h3>
                                        <div className="bg-green-50/50 border border-green-100 rounded-lg p-4">
                                            <div className="flex flex-wrap gap-2">
                                                {learningOutcomes.map(lo => (
                                                    <div key={lo.id} className="flex items-start gap-2 bg-white border p-2 rounded text-sm w-full md:w-[48%]">
                                                        <Badge variant="secondary" className="font-mono text-xs">{lo.code}</Badge>
                                                        <div>
                                                            <div className="font-medium">{lo.description}</div>
                                                            <div className="text-xs text-muted-foreground mt-0.5">Level: {lo.bloomLevel}</div>
                                                        </div>
                                                    </div>
                                                ))}
                                                <Button variant="ghost" size="sm" className="w-full md:w-auto mt-2 border-dashed border">
                                                    <Plus className="w-3 h-3 mr-2" /> Map New Outcome
                                                </Button>
                                            </div>
                                        </div>
                                    </div>

                                    <Separator />

                                    {/* Session Sequencing */}
                                    <div>
                                        <div className="flex justify-between items-center mb-4">
                                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                                <Layout className="w-5 h-5 text-blue-600" /> Session Sequence
                                            </h3>
                                            <Button variant="secondary" size="sm"><Plus className="w-4 h-4 mr-2" /> Add Session</Button>
                                        </div>

                                        <div className="space-y-4">
                                            {selectedCur.sessions.map((session, index) => (
                                                <div key={session.id} className="border rounded-lg overflow-hidden relative group">
                                                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-500"></div>
                                                    <div className="p-4 pl-6 bg-white">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <div className="flex items-center gap-2">
                                                                <div className="size-6 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">
                                                                    {session.order}
                                                                </div>
                                                                <h4 className="font-semibold text-base">{session.title}</h4>
                                                            </div>
                                                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <Tooltip>
                                                                    <TooltipTrigger asChild>
                                                                        <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="w-4 h-4" /></Button>
                                                                    </TooltipTrigger>
                                                                    <TooltipContent>Edit Session</TooltipContent>
                                                                </Tooltip>
                                                                <Tooltip>
                                                                    <TooltipTrigger asChild>
                                                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="w-4 h-4" /></Button>
                                                                    </TooltipTrigger>
                                                                    <TooltipContent>Delete Session</TooltipContent>
                                                                </Tooltip>
                                                            </div>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground mb-4">{session.description}</p>

                                                        <div className="grid md:grid-cols-2 gap-4">
                                                            {/* Resources */}
                                                            <div className="bg-slate-50 p-3 rounded border">
                                                                <div className="text-xs font-semibold uppercase text-muted-foreground mb-2">Aligned Resources</div>
                                                                <div className="space-y-1">
                                                                    {session.materials.map((res: any, i: number) => (
                                                                        <div key={i} className="flex items-center gap-2 text-sm bg-white border p-1.5 rounded">
                                                                            {res.type === 'video' ? <Video className="w-3 h-3 text-red-500" /> : <FileText className="w-3 h-3 text-blue-500" />}
                                                                            <span className="truncate flex-1">{res.title}</span>
                                                                        </div>
                                                                    ))}
                                                                    <Button variant="ghost" size="sm" className="w-full text-xs h-7 mt-1 text-muted-foreground hover:text-primary">
                                                                        <Plus className="w-3 h-3 mr-1" /> Add Resource from Library
                                                                    </Button>
                                                                </div>
                                                            </div>

                                                            {/* Outcomes Mapping */}
                                                            <div className="bg-green-50/30 p-3 rounded border border-green-100">
                                                                <div className="text-xs font-semibold uppercase text-green-700 mb-2">Targeted Outcomes</div>
                                                                <div className="flex flex-wrap gap-1">
                                                                    {(session as any).learningOutcomes?.map((loId: string) => {
                                                                        const lo = learningOutcomes.find(l => l.id === loId);
                                                                        return lo ? <Badge key={lo.id} variant="secondary" className="bg-white border text-green-800 hover:bg-green-50">{lo.code}</Badge> : null;
                                                                    })}
                                                                    <Button variant="ghost" size="sm" className="text-xs h-6 px-2 rounded-full border-dashed border">
                                                                        <Plus className="w-3 h-3" />
                                                                    </Button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full min-h-[500px] text-muted-foreground">
                                <div className="bg-muted p-4 rounded-full mb-4">
                                    <BookOpen className="w-12 h-12 opacity-50" />
                                </div>
                                <h3 className="text-lg font-medium">Select a Curriculum</h3>
                                <p className="text-sm max-w-sm text-center mt-2">Choose a curriculum from the list or click 'New Curriculum' to start the wizard.</p>
                                <Button className="mt-4" onClick={() => setWizardOpen(true)}>Start Wizard</Button>
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </TooltipProvider>
    );
}
