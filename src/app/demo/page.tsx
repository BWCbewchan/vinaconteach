"use client";

import { AnimatedTable } from "@/components/ui/animated-table";
import { AnimatedToastProvider, useAnimatedToast } from "@/components/ui/animated-toast";
import { BentoGrid } from "@/components/ui/bento-grid";
import { Button } from "@/components/ui/button";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";
import { Magnetic } from "@/components/ui/magnetic";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { ScrollReveal } from "@/components/ui/scroll-text";
import SegmentedButton from "@/components/ui/segmented-button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TypewriterText } from "@/components/ui/typewritter-text";
import { VercelTabs } from "@/components/ui/vercel-tabs";
import { MagneticText } from "@/components/ui/morphing-cursor";
import { PromptInputBox } from "@/components/ui/ai-prompt-box";
import { AnimatedThemeToggle } from "@/components/ui/animated-theme-toggle";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { AnimatedCalendar, AnimatedCalendarStandalone, type DateRange } from "@/components/ui/calender";
import { EventCalendar, type CalendarEvent } from "@/components/ui/event-calendar";
import { SimpleChart } from "@/components/ui/simple-chart";
import { Timeline } from "@/components/ui/timeline";
import { KanbanBoard } from "@/components/ui/kanban-board";
import { TreeView } from "@/components/ui/tree-view";
import { ColorPicker } from "@/components/ui/color-picker";
import { RangeSlider } from "@/components/ui/range-slider";
import { CodeBlock } from "@/components/ui/code-block";
import { DateWheelPicker } from "@/components/ui/date-wheel-picker";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/dock";
import { FeedbackWidget } from "@/components/ui/feedback-widget";
import { FileTree } from "@/components/ui/file-tree";
import { GitHubStarButton as GithubStar } from "@/components/ui/github-star";
import { HoverPreviewLink, HoverPreviewProvider } from "@/components/ui/hover-preview";
import { VideoPlayer } from "@/components/ui/video-player";
import { CharacterMorph } from "@/components/ui/character-morph";
import { GlitchText } from "@/components/ui/glitch-text";
import { HighlightText } from "@/components/ui/highlight-text";
import { RotatingText } from "@/components/ui/rotate-text";
import { MorphingText } from "@/components/ui/text-morphing";
import { VelocityMorph } from "@/components/ui/velocity-morph";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
import { ImageComparison, ImageComparisonHover, ImageComparisonFade, ImageComparisonSplit } from "@/components/ui/image-comparison";
import { CommandPalette, type CommandGroup } from "@/components/ui/command-palette";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { AnimatedBeam, BeamContainer, BeamNode } from "@/components/ui/animated-beam";
import SphereImageGrid from "@/components/ui/image-sphere";
import { NumberCounter, CircularCounter, RollingCounter, StatCounter } from "@/components/ui/number-counter";
import { Home, Mail, Settings, User, Search, FileText, Zap, Palette, Globe, Command, Database, Box, ArrowRight, CalendarIcon, CalendarRange, CalendarCheck, Clock } from "lucide-react";
import { ProjectComponentsTab } from "./project-components";
import { useRef, useState } from "react";

function DemoContent() {
    const { addToast } = useAnimatedToast();
    const [commandOpen, setCommandOpen] = useState(false);

    // Calendar state
    const [singleDate, setSingleDate] = useState<Date | undefined>(new Date());
    const [dateRange, setDateRange] = useState<DateRange | undefined>({ from: new Date(), to: undefined });
    const [multipleDates, setMultipleDates] = useState<Date[]>([new Date()]);

    // Sample events for EventCalendar
    const sampleEvents: CalendarEvent[] = [
        { id: "1", title: "Họp nhóm", start: new Date(), end: new Date(Date.now() + 3600000), color: "#1152D4" },
        { id: "2", title: "Ra mắt sản phẩm", start: new Date(Date.now() + 86400000 * 2), end: new Date(Date.now() + 86400000 * 2 + 7200000), color: "#27AE60" },
        { id: "3", title: "Review thiết kế", start: new Date(Date.now() + 86400000 * 3), end: new Date(Date.now() + 86400000 * 3 + 3600000), color: "#F2994A" },
        { id: "4", title: "Lên kế hoạch Sprint", start: new Date(Date.now() + 86400000 * 5), end: new Date(Date.now() + 86400000 * 5 + 5400000), color: "#9B51E0" },
        { id: "5", title: "Gọi khách hàng", start: new Date(Date.now() + 86400000 * 7), end: new Date(Date.now() + 86400000 * 7 + 1800000), color: "#EB5757" },
    ];

    // Refs for AnimatedBeam
    const containerRef = useRef<HTMLDivElement>(null);
    const fromRef = useRef<HTMLDivElement>(null);
    const toRef = useRef<HTMLDivElement>(null);
    const midRef = useRef<HTMLDivElement>(null);

    // Command palette groups
    const commandGroups: CommandGroup[] = [
        {
            id: "pages",
            heading: "Pages",
            items: [
                { id: "home", label: "Home", icon: Home, description: "Go to homepage", shortcut: ["⌘", "H"], onSelect: () => addToast({ message: "Navigating to Home", type: "info" }) },
                { id: "settings", label: "Settings", icon: Settings, description: "Open settings", shortcut: ["⌘", ","], onSelect: () => addToast({ message: "Opening Settings", type: "info" }) },
                { id: "search", label: "Search", icon: Search, description: "Search everything", shortcut: ["⌘", "F"], onSelect: () => addToast({ message: "Opening Search", type: "info" }) },
            ],
        },
        {
            id: "actions",
            heading: "Actions",
            items: [
                { id: "new-file", label: "New File", icon: FileText, description: "Create a new file", onSelect: () => addToast({ message: "Creating new file", type: "success" }) },
                { id: "theme", label: "Change Theme", icon: Palette, description: "Toggle theme mode", onSelect: () => addToast({ message: "Theme toggled", type: "info" }) },
            ],
        },
    ];

    // Sample images for sphere
    const sphereImages = [
        { id: "1", src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop", alt: "Abstract 1" },
        { id: "2", src: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=100&h=100&fit=crop", alt: "Abstract 2" },
        { id: "3", src: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=100&h=100&fit=crop", alt: "Abstract 3" },
        { id: "4", src: "https://images.unsplash.com/photo-1614851099511-773084f6911d?w=100&h=100&fit=crop", alt: "Abstract 4" },
        { id: "5", src: "https://images.unsplash.com/photo-1614854262318-831574f15f1f?w=100&h=100&fit=crop", alt: "Abstract 5" },
        { id: "6", src: "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=100&h=100&fit=crop", alt: "Abstract 6" },
        { id: "7", src: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=100&h=100&fit=crop", alt: "Abstract 7" },
        { id: "8", src: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=100&h=100&fit=crop", alt: "Abstract 8" },
    ];

    const hoverPreviewData = {
        "google": {
            image: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_light_color_272x92dp.png",
            title: "Google",
            subtitle: "Search Engine"
        }
    };

    const fileTreeData = [
        {
            id: "1", name: "src", type: "folder" as const, children: [
                {
                    id: "2", name: "app", type: "folder" as const, children: [
                        { id: "3", name: "page.tsx", type: "file" as const },
                        { id: "4", name: "layout.tsx", type: "file" as const }
                    ]
                },
                {
                    id: "5", name: "components", type: "folder" as const, children: [
                        {
                            id: "6", name: "ui", type: "folder" as const, children: [
                                { id: "7", name: "button.tsx", type: "file" as const }
                            ]
                        }
                    ]
                }
            ]
        },
        { id: "8", name: "package.json", type: "file" as const },
    ];

    const codeSnippet = `function Hello() {
  return <div>Hello World</div>
}`;

    return (
        <div className="min-h-screen bg-background p-8 font-sans pb-32">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <h1 className="text-4xl font-bold text-foreground">VinaconsTeach Component Gallery</h1>
                <div className="max-w-md">
                    <CommandPalette
                        groups={commandGroups}
                        placeholder="Search components..."
                    />
                </div>
            </div>

            <Tabs defaultValue="buttons" className="w-full">
                <TabsList className="mb-8 w-full justify-start overflow-x-auto">
                    <TabsTrigger value="project">Project UI</TabsTrigger>
                    <TabsTrigger value="buttons">Buttons</TabsTrigger>
                    <TabsTrigger value="creative">Creative</TabsTrigger>
                    <TabsTrigger value="data">Data Display</TabsTrigger>
                    <TabsTrigger value="feedback">Feedback</TabsTrigger>
                    <TabsTrigger value="inputs">Inputs</TabsTrigger>
                    <TabsTrigger value="navigation">Navigation</TabsTrigger>
                    <TabsTrigger value="surfaces">Surfaces</TabsTrigger>
                    <TabsTrigger value="text">Text Effects</TabsTrigger>
                    <TabsTrigger value="counters">Counters</TabsTrigger>
                    <TabsTrigger value="calendar">Calendar</TabsTrigger>
                </TabsList>

                <TabsContent value="project" className="space-y-8">
                    <ProjectComponentsTab />
                </TabsContent>

                <TabsContent value="data" className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Animated Table</h2>
                        <p className="text-muted-foreground mb-6">Interactive table with sorting and animations</p>
                        <AnimatedTable<{ id: number; name: string; email: string; role: string; status: string }>
                            data={[
                                { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active" },
                                { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Editor", status: "Active" },
                                { id: 3, name: "Bob Wilson", email: "bob@example.com", role: "Viewer", status: "Inactive" },
                                { id: 4, name: "Alice Brown", email: "alice@example.com", role: "Editor", status: "Active" },
                                { id: 5, name: "Charlie Lee", email: "charlie@example.com", role: "Admin", status: "Pending" },
                            ]}
                            columns={[
                                { id: "id", header: "ID", accessorKey: "id", sortable: true },
                                { id: "name", header: "Name", accessorKey: "name", sortable: true },
                                { id: "email", header: "Email", accessorKey: "email" },
                                { id: "role", header: "Role", accessorKey: "role", sortable: true },
                                {
                                    id: "status",
                                    header: "Status",
                                    cell: (row) => (
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            row.status === "Active" ? "bg-green-100 text-green-700" :
                                            row.status === "Inactive" ? "bg-gray-100 text-gray-700" :
                                            "bg-yellow-100 text-yellow-700"
                                        }`}>
                                            {row.status}
                                        </span>
                                    ),
                                },
                            ]}
                            striped
                            searchable
                            searchPlaceholder="Search users..."
                        />
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Bento Grid Layout</h2>
                        <p className="text-muted-foreground mb-6">Flexible grid for dashboard layouts</p>
                        <BentoGrid className="gap-4">
                            <div className="md:col-span-2 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl p-6 text-white min-h-[200px]">
                                <h3 className="font-bold text-xl mb-2">Feature Highlight</h3>
                                <p className="text-white/80">This card spans 2 columns for important content</p>
                            </div>
                            <div className="bg-gradient-to-br from-purple-500 to-pink-400 rounded-xl p-6 text-white min-h-[200px]">
                                <h3 className="font-bold text-lg mb-2">Statistics</h3>
                                <p className="text-4xl font-bold">2.4K</p>
                            </div>
                            <div className="bg-gradient-to-br from-orange-500 to-amber-400 rounded-xl p-6 text-white min-h-[100px]">
                                <h3 className="font-bold">Quick Action</h3>
                            </div>
                            <div className="bg-gradient-to-br from-green-500 to-emerald-400 rounded-xl p-6 text-white min-h-[100px]">
                                <h3 className="font-bold">Analytics</h3>
                            </div>
                            <div className="bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl p-6 text-white min-h-[100px]">
                                <h3 className="font-bold">Settings</h3>
                            </div>
                        </BentoGrid>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Code Block</h2>
                        <p className="text-muted-foreground mb-6">Syntax highlighted code with copy button</p>
                        <div className="max-w-2xl">
                            <CodeBlock
                                code={`// React Component Example
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}`}
                                language="tsx"
                            />
                        </div>
                    </section>
                </TabsContent>

                <TabsContent value="buttons" className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Standard Buttons</h2>
                        <div className="flex gap-4 flex-wrap">
                            <Button variant="default">Default</Button>
                            <Button variant="destructive">Destructive</Button>
                            <Button variant="outline">Outline</Button>
                            <Button variant="secondary">Secondary</Button>
                            <Button variant="ghost">Ghost</Button>
                            <Button variant="link">Link</Button>
                        </div>
                    </section>
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Special Buttons</h2>
                        <div className="flex gap-4 flex-wrap items-center">
                            <RainbowButton>Rainbow Button</RainbowButton>
                            <LiquidMetalButton label="Liquid Metal" />
                            <div style={{ width: 300 }}><SegmentedButton buttons={[{ id: '1', label: 'Option 1' }, { id: '2', label: 'Option 2' }]} /></div>
                        </div>
                    </section>
                </TabsContent>

                <TabsContent value="creative" className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Magnetic & 3D Effects</h2>
                        <div className="flex gap-8 flex-wrap items-center p-8 border rounded-lg">
                            <Magnetic><Button>Magnetic Button</Button></Magnetic>
                            <GithubStar owner="johuniq" repo="jolyui" />
                            <MagneticText text="CREATIVE" hoverText="EXPLORE" />
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Image Comparison</h2>
                        <p className="text-muted-foreground mb-6">Multiple ways to compare before/after images</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-sm font-medium mb-3">Slider Comparison</h3>
                                <ImageComparison
                                    beforeImage="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop"
                                    afterImage="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400&h=300&fit=crop"
                                    beforeLabel="Original"
                                    afterLabel="Edited"
                                    className="h-[250px]"
                                />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium mb-3">Hover Reveal</h3>
                                <ImageComparisonHover
                                    beforeImage="https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=300&fit=crop"
                                    afterImage="https://images.unsplash.com/photo-1614851099511-773084f6911d?w=400&h=300&fit=crop"
                                    className="h-[250px]"
                                />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium mb-3">Click to Fade</h3>
                                <ImageComparisonFade
                                    beforeImage="https://images.unsplash.com/photo-1614854262318-831574f15f1f?w=400&h=300&fit=crop"
                                    afterImage="https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=400&h=300&fit=crop"
                                    className="h-[250px]"
                                />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium mb-3">Split View</h3>
                                <ImageComparisonSplit
                                    beforeImage="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=300&fit=crop"
                                    afterImage="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop"
                                    className="h-[250px]"
                                />
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">3D Image Sphere</h2>
                        <p className="text-muted-foreground mb-6">Interactive 3D sphere with images - drag to rotate</p>
                        <div className="flex justify-center p-8 border rounded-lg bg-gradient-to-br from-slate-50 to-slate-100">
                            <SphereImageGrid
                                images={sphereImages}
                                containerSize={350}
                                autoRotate={true}
                                autoRotateSpeed={0.2}
                            />
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Animated Beam</h2>
                        <p className="text-muted-foreground mb-6">Connect elements with animated beams</p>
                        <BeamContainer ref={containerRef} className="h-[300px] border rounded-lg p-8 flex items-center justify-between">
                            <BeamNode ref={fromRef} className="w-16 h-16">
                                <Database className="w-6 h-6 text-primary" />
                            </BeamNode>
                            <BeamNode ref={midRef} className="w-16 h-16">
                                <Zap className="w-6 h-6 text-orange-500" />
                            </BeamNode>
                            <BeamNode ref={toRef} className="w-16 h-16">
                                <Globe className="w-6 h-6 text-green-500" />
                            </BeamNode>
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={fromRef}
                                toRef={midRef}
                                gradientStartColor="#1152D4"
                                gradientStopColor="#00A8E8"
                            />
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={midRef}
                                toRef={toRef}
                                gradientStartColor="#F2994A"
                                gradientStopColor="#27AE60"
                                delay={0.5}
                            />
                        </BeamContainer>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Hover Preview</h2>
                        <div className="h-[150px] border rounded-lg overflow-hidden flex items-center justify-center bg-gray-50">
                            <HoverPreviewProvider data={hoverPreviewData}>
                                <HoverPreviewLink previewKey="google">
                                    <span className="underline cursor-pointer text-blue-600 text-lg">Hover to see Google preview</span>
                                </HoverPreviewLink>
                            </HoverPreviewProvider>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Video Player</h2>
                        <div className="max-w-[800px]">
                            <VideoPlayer src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" />
                        </div>
                    </section>
                </TabsContent>

                <TabsContent value="feedback" className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Toasts & Tooltips</h2>
                        <div className="flex gap-4 flex-wrap items-center">
                            <Button onClick={() => addToast({ message: "Success! Your changes have been saved.", type: "success" })}>Success Toast</Button>
                            <Button variant="destructive" onClick={() => addToast({ message: "Error! Something went wrong.", type: "error" })}>Error Toast</Button>
                            <Button variant="outline" onClick={() => addToast({ message: "This is an info message.", type: "info" })}>Info Toast</Button>
                            <AnimatedTooltip content="This is an animated tooltip with smooth transitions">
                                <Button variant="secondary">Hover for Tooltip</Button>
                            </AnimatedTooltip>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Command Palette</h2>
                        <p className="text-muted-foreground mb-4">Press ⌘K or click the button to open</p>
                        <div className="flex gap-4">
                            <Button onClick={() => setCommandOpen(true)} variant="outline" className="gap-2">
                                <Command className="w-4 h-4" />
                                Open Command Palette
                                <kbd className="ml-2 px-2 py-0.5 bg-muted rounded text-xs">⌘K</kbd>
                            </Button>
                        </div>
                        <CommandPalette
                            open={commandOpen}
                            onOpenChange={setCommandOpen}
                            groups={commandGroups}
                            placeholder="Search commands..."
                        />
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Popover</h2>
                        <div className="flex gap-4 flex-wrap">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline">Open Popover</Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-80">
                                    <div className="space-y-4">
                                        <h4 className="font-semibold">Popover Content</h4>
                                        <p className="text-sm text-muted-foreground">This is a popover with customizable content. Perfect for forms, tooltips, and more.</p>
                                        <Button size="sm" className="w-full">Action Button</Button>
                                    </div>
                                </PopoverContent>
                            </Popover>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="secondary">Settings Popover</Button>
                                </PopoverTrigger>
                                <PopoverContent align="start">
                                    <div className="space-y-3">
                                        <h4 className="font-semibold">Quick Settings</h4>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm">Dark Mode</span>
                                            <AnimatedThemeToggle />
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Feedback Widget</h2>
                        <div className="border p-8 rounded-lg max-w-md">
                            <FeedbackWidget />
                        </div>
                    </section>
                </TabsContent>

                <TabsContent value="inputs" className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">Date Pickers</h3>
                            <p className="text-sm text-muted-foreground">See the Calendar tab for comprehensive calendar demos</p>
                            <div className="border p-4 rounded-lg w-full max-w-sm"><AnimatedCalendar placeholder="Select date" className="w-full" /></div>
                            <div className="mt-4"><DateWheelPicker onChange={() => { }} /></div>
                        </div>
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">AI Prompt & Theme</h3>
                            <div className="flex items-center gap-4">
                                <span>Theme Toggle:</span>
                                <AnimatedThemeToggle />
                            </div>
                            <div className="pt-4">
                                <PromptInputBox
                                    className="min-h-[100px]"
                                    onSend={(text) => {
                                        console.log(text);
                                        addToast({ message: text, type: "success" });
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="navigation" className="space-y-8 min-h-[500px]">
                    <section>
                        <h3 className="font-semibold text-lg mb-4">File Tree</h3>
                        <div className="w-[300px]">
                            <FileTree data={fileTreeData} />
                        </div>
                    </section>
                    <section className="mt-12">
                        <h3 className="font-semibold text-lg mb-4">Vercel Tabs</h3>
                        <VercelTabs tabs={[{ label: 'Tab 1', value: '1', content: <div className="p-4">Content 1</div> }, { label: 'Tab 2', value: '2', content: <div className="p-4">Content 2</div> }]} />
                    </section>
                    <Dock className="fixed bottom-4 left-1/2 -translate-x-1/2 mb-4">
                        <DockItem><DockIcon><Home /></DockIcon><DockLabel>Home</DockLabel></DockItem>
                        <DockItem><DockIcon><User /></DockIcon><DockLabel>Profile</DockLabel></DockItem>
                        <DockItem><DockIcon><Mail /></DockIcon><DockLabel>Messages</DockLabel></DockItem>
                        <DockItem><DockIcon><Settings /></DockIcon><DockLabel>Settings</DockLabel></DockItem>
                    </Dock>
                </TabsContent>

                <TabsContent value="surfaces" className="space-y-8">
                    <section>
                        <h3 className="font-semibold text-lg mb-4">Bento Grid</h3>
                        <BentoGrid>
                            <div className="md:col-span-1 border rounded p-4 bg-red-100 min-h-[100px]">Item 1</div>
                            <div className="md:col-span-1 border rounded p-4 bg-blue-100 min-h-[100px]">Item 2</div>
                            <div className="md:col-span-1 border rounded p-4 bg-green-100 min-h-[100px]">Item 3</div>
                        </BentoGrid>
                    </section>

                    <section>
                        <h3 className="font-semibold text-lg mb-4">Animated Table</h3>
                        <AnimatedTable
                            data={[{ id: 1, name: 'John Doe', role: 'Admin' }, { id: 2, name: 'Jane Smith', role: 'User' }]}
                            columns={[
                                { id: 'id', header: 'ID', accessorKey: 'id' },
                                { id: 'name', header: 'Name', accessorKey: 'name' },
                                { id: 'role', header: 'Role', accessorKey: 'role' }
                            ]}
                        />
                    </section>

                    <section>
                        <h3 className="font-semibold text-lg mb-4">Code Block</h3>
                        <CodeBlock code={codeSnippet} language="tsx" />
                    </section>
                </TabsContent>

                <TabsContent value="text" className="space-y-8">
                    <div className="grid gap-8">
                        <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground">Typewriter Effect</h3>
                            <div className="text-3xl font-bold">
                                <TypewriterText words={["Hello World", "Welcome", "Amazing UI"]} typingSpeed={100} deletingSpeed={50} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground">Scroll Reveal</h3>
                            <ScrollReveal><h2 className="text-3xl font-bold">Scroll Down To Reveal This Text</h2></ScrollReveal>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground">Velocity Morph</h3>
                            <div className="text-3xl font-bold">
                                <VelocityMorph texts={["Fast", "Speed", "Velocity"]} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground">Text Morphing</h3>
                            <div className="text-4xl font-bold">
                                <MorphingText words={["Hello", "World", "Morphing", "Text"]} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground">Rotating Text</h3>
                            <div className="text-2xl">
                                I am <RotatingText words={["coding", "designing", "building", "creating"]} className="bg-yellow-200 px-2 rounded" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground">Highlight Text</h3>
                            <div className="text-xl">
                                This is a <HighlightText>beautifully highlighted</HighlightText> piece of text.
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground">Gooey Text Morphing</h3>
                            <div className="h-32 flex items-center justify-center border rounded-lg bg-gradient-to-br from-slate-50 to-slate-100">
                                <GooeyText texts={["GOOEY", "EFFECT", "MORPH"]} className="h-20" textClassName="text-4xl" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground">Glitch Text</h3>
                            <div className="text-2xl font-bold">
                                <GlitchText words={["GLITCH", "ERROR", "SYSTEM", "HACK"]} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground">Character Morph</h3>
                            <div className="text-2xl font-bold">
                                <CharacterMorph texts={["Character", "Morphing", "Animation", "Effect"]} />
                            </div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="counters" className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Number Counters</h2>
                        <p className="text-muted-foreground mb-6">Animated number counters with various styles</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 border rounded-lg">
                            <div className="text-center">
                                <NumberCounter value={1234} duration={2.5} className="text-4xl font-bold text-primary" separator="," />
                                <p className="text-sm text-muted-foreground mt-2">Total Users</p>
                            </div>
                            <div className="text-center">
                                <NumberCounter value={99.9} decimals={1} duration={2} suffix="%" className="text-4xl font-bold text-green-600" />
                                <p className="text-sm text-muted-foreground mt-2">Uptime</p>
                            </div>
                            <div className="text-center">
                                <NumberCounter value={4567} prefix="$" duration={2} className="text-4xl font-bold text-orange-500" separator="," />
                                <p className="text-sm text-muted-foreground mt-2">Revenue</p>
                            </div>
                            <div className="text-center">
                                <NumberCounter value={89} suffix="+" duration={2.5} className="text-4xl font-bold text-purple-600" />
                                <p className="text-sm text-muted-foreground mt-2">Countries</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Rolling Counter</h2>
                        <p className="text-muted-foreground mb-6">Digit-by-digit rolling animation</p>
                        <div className="flex gap-8 items-center p-8 border rounded-lg">
                            <RollingCounter value={12345} className="text-5xl font-bold" />
                            <RollingCounter value={9876} prefix="$" className="text-5xl font-bold text-green-600" />
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Circular Progress Counter</h2>
                        <p className="text-muted-foreground mb-6">Animated circular progress indicators</p>
                        <div className="flex gap-8 flex-wrap items-center p-8 border rounded-lg">
                            <CircularCounter value={75} size={120} color="hsl(var(--primary))" />
                            <CircularCounter value={90} size={100} color="#27AE60" strokeWidth={6} />
                            <CircularCounter value={45} size={80} color="#F2994A" strokeWidth={5} />
                            <CircularCounter value={100} size={140} color="#9B51E0" strokeWidth={10} />
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Stat Counters</h2>
                        <p className="text-muted-foreground mb-6">Pre-styled stat cards with counters</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="p-6 border rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50">
                                <StatCounter value={2500} label="Active Users" suffix="+" className="" />
                            </div>
                            <div className="p-6 border rounded-xl bg-gradient-to-br from-green-50 to-emerald-50">
                                <StatCounter value={98.5} label="Satisfaction Rate" decimals={1} suffix="%" />
                            </div>
                            <div className="p-6 border rounded-xl bg-gradient-to-br from-orange-50 to-amber-50">
                                <StatCounter value={150} label="Projects Completed" prefix="" />
                            </div>
                            <div className="p-6 border rounded-xl bg-gradient-to-br from-purple-50 to-violet-50">
                                <StatCounter value={24} label="Countries Served" suffix="" />
                            </div>
                        </div>
                    </section>
                </TabsContent>

                {/* Calendar Tab - Comprehensive showcase like ilamy.dev */}
                <TabsContent value="calendar" className="space-y-8">
                    {/* Full Event Calendar - Like ilamy.dev */}
                    <section>
                        <h2 className="text-3xl font-bold mb-4">Lịch Sự Kiện Đầy Đủ</h2>
                        <p className="text-muted-foreground mb-6">Lịch đầy đủ tính năng với các chế độ xem Ngày, Tuần, Tháng, Năm - tương tự ilamy.dev và Google Calendar.</p>
                        <div className="h-[600px] border rounded-xl overflow-hidden">
                            <EventCalendar
                                events={sampleEvents}
                                defaultView="month"
                                onEventClick={(event) => addToast({ message: `Đã chọn: ${event.title}`, type: "info" })}
                                onDateClick={(date) => addToast({ message: `Ngày: ${date.toLocaleDateString('vi-VN')}`, type: "info" })}
                                onNewEvent={() => addToast({ message: "Thêm sự kiện mới!", type: "success" })}
                                onExport={() => addToast({ message: "Xuất file!", type: "info" })}
                            />
                        </div>
                    </section>

                    {/* Header */}
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold mb-4">Date Picker Calendar</h2>
                        <p className="text-muted-foreground">A powerful, fully-featured calendar component with multiple selection modes, date ranges, time picker, and extensive customization options.</p>
                    </div>

                    {/* Selection Modes */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2"><CalendarIcon className="w-5 h-5" /> Selection Modes</h3>
                        <p className="text-muted-foreground mb-6">Choose between single date, date range, or multiple dates selection</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="border rounded-xl p-6 space-y-4">
                                <div className="flex items-center gap-2">
                                    <CalendarIcon className="w-5 h-5 text-primary" />
                                    <h4 className="font-semibold">Single Date</h4>
                                </div>
                                <p className="text-sm text-muted-foreground">Select a single date from the calendar</p>
                                <AnimatedCalendar
                                    mode="single"
                                    value={singleDate}
                                    onChange={(date) => setSingleDate(date)}
                                    placeholder="Pick a date"
                                />
                                {singleDate && <p className="text-xs text-muted-foreground">Selected: {singleDate.toLocaleDateString()}</p>}
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <div className="flex items-center gap-2">
                                    <CalendarRange className="w-5 h-5 text-orange-500" />
                                    <h4 className="font-semibold">Date Range</h4>
                                </div>
                                <p className="text-sm text-muted-foreground">Select a start and end date range</p>
                                <AnimatedCalendar
                                    mode="range"
                                    value={dateRange}
                                    onChange={(range) => setDateRange(range)}
                                    placeholder="Select date range"
                                    showPresets
                                />
                                {dateRange?.from && <p className="text-xs text-muted-foreground">From: {dateRange.from.toLocaleDateString()} {dateRange.to && `To: ${dateRange.to.toLocaleDateString()}`}</p>}
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <div className="flex items-center gap-2">
                                    <CalendarCheck className="w-5 h-5 text-green-500" />
                                    <h4 className="font-semibold">Multiple Dates</h4>
                                </div>
                                <p className="text-sm text-muted-foreground">Select multiple individual dates</p>
                                <AnimatedCalendar
                                    mode="multiple"
                                    value={multipleDates}
                                    onChange={(dates) => setMultipleDates(dates)}
                                    placeholder="Pick multiple dates"
                                />
                                <p className="text-xs text-muted-foreground">{multipleDates.length} date(s) selected</p>
                            </div>
                        </div>
                    </section>

                    {/* Features */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2"><Clock className="w-5 h-5" /> Additional Features</h3>
                        <p className="text-muted-foreground mb-6">Time picker, week numbers, size variants, and more</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">With Time Picker</h4>
                                <p className="text-sm text-muted-foreground">Select date and time together</p>
                                <AnimatedCalendar
                                    showTime
                                    use24Hour
                                    placeholder="Date & Time"
                                    className="w-full"
                                />
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Week Numbers</h4>
                                <p className="text-sm text-muted-foreground">Display week numbers on calendar</p>
                                <AnimatedCalendar
                                    showWeekNumbers
                                    placeholder="With week numbers"
                                    className="w-full"
                                />
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Small Size</h4>
                                <p className="text-sm text-muted-foreground">Compact calendar variant</p>
                                <AnimatedCalendar
                                    size="sm"
                                    placeholder="Small calendar"
                                    className="w-full"
                                />
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Large Size</h4>
                                <p className="text-sm text-muted-foreground">Expanded calendar variant</p>
                                <AnimatedCalendar
                                    size="lg"
                                    placeholder="Large calendar"
                                    className="w-full"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Constraints */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2">Date Constraints</h3>
                        <p className="text-muted-foreground mb-6">Restrict selectable dates with various constraints</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Disable Weekends</h4>
                                <p className="text-sm text-muted-foreground">Only weekdays are selectable</p>
                                <AnimatedCalendar
                                    disableWeekends
                                    placeholder="No weekends"
                                    className="w-full"
                                />
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Disable Past Dates</h4>
                                <p className="text-sm text-muted-foreground">Only future dates are selectable</p>
                                <AnimatedCalendar
                                    disablePastDates
                                    placeholder="Future only"
                                    className="w-full"
                                />
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Min/Max Range</h4>
                                <p className="text-sm text-muted-foreground">Restrict to specific date range</p>
                                <AnimatedCalendar
                                    minDate={new Date()}
                                    maxDate={new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)}
                                    placeholder="Next 30 days"
                                    className="w-full"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Standalone Calendar */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2">Standalone Calendar</h3>
                        <p className="text-muted-foreground mb-6">Full calendar display without dropdown popover</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="border rounded-xl p-6">
                                <h4 className="font-semibold mb-4">Basic Standalone</h4>
                                <AnimatedCalendarStandalone
                                    mode="single"
                                    showTodayButton
                                />
                            </div>
                            <div className="border rounded-xl p-6">
                                <h4 className="font-semibold mb-4">Range with Presets</h4>
                                <AnimatedCalendarStandalone
                                    mode="range"
                                    showPresets
                                    showTodayButton
                                    showClearButton
                                />
                            </div>
                        </div>
                    </section>

                    {/* Highlighted Dates */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2">Highlighted Dates</h3>
                        <p className="text-muted-foreground mb-6">Mark important dates with custom colors and labels</p>
                        <div className="border rounded-xl p-6 w-full max-w-md">
                            <AnimatedCalendar
                                placeholder="Calendar with events"
                                highlightedDates={[
                                    { date: new Date(), color: "#1152D4", label: "Today" },
                                    { date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), color: "#27AE60", label: "Meeting" },
                                    { date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), color: "#F2994A", label: "Deadline" },
                                    { date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), color: "#EB5757", label: "Important" },
                                ]}
                                className="w-full"
                            />
                        </div>
                    </section>

                    {/* Charts */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-bar-chart-3 w-5 h-5">
                                <path d="M3 3v18h18" />
                                <path d="M18 17V9" />
                                <path d="M13 17V5" />
                                <path d="M8 17v-3" />
                            </svg>
                            Interactive Charts
                        </h3>
                        <p className="text-muted-foreground mb-6">Visualize data with customizable charts</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Bar Chart</h4>
                                <p className="text-sm text-muted-foreground">Compare values across categories</p>
                                <SimpleChart
                                    type="bar"
                                    data={[
                                        { name: "Jan", value: 400 },
                                        { name: "Feb", value: 300 },
                                        { name: "Mar", value: 600 },
                                        { name: "Apr", value: 800 },
                                        { name: "May", value: 500 },
                                    ]}
                                    width={300}
                                    height={200}
                                />
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Line Chart</h4>
                                <p className="text-sm text-muted-foreground">Track trends over time</p>
                                <SimpleChart
                                    type="line"
                                    data={[
                                        { name: "Mon", value: 200 },
                                        { name: "Tue", value: 400 },
                                        { name: "Wed", value: 300 },
                                        { name: "Thu", value: 600 },
                                        { name: "Fri", value: 500 },
                                        { name: "Sat", value: 700 },
                                        { name: "Sun", value: 650 },
                                    ]}
                                    width={300}
                                    height={200}
                                />
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Pie Chart</h4>
                                <p className="text-sm text-muted-foreground">Show proportional data</p>
                                <SimpleChart
                                    type="pie"
                                    data={[
                                        { name: "Marketing", value: 35, color: "#1152D4" },
                                        { name: "Sales", value: 25, color: "#27AE60" },
                                        { name: "R&D", value: 20, color: "#F2994A" },
                                        { name: "Support", value: 15, color: "#EB5757" },
                                        { name: "Operations", value: 5, color: "#9B51E0" },
                                    ]}
                                    width={250}
                                    height={200}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Timeline */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-timeline w-5 h-5">
                                <path d="M7 2h12a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5.5a1 1 0 0 1 0-2h13.5" />
                                <path d="M7 12h10a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5.5a1 1 0 0 1 0-2h10.5" />
                                <circle cx="7" cy="2" r="2" />
                                <circle cx="7" cy="12" r="2" />
                            </svg>
                            Interactive Timeline
                        </h3>
                        <p className="text-muted-foreground mb-6">Visualize events and milestones in chronological order</p>
                        <div className="border rounded-xl p-6 space-y-4">
                            <Timeline
                                items={[
                                    {
                                        id: "1",
                                        title: "Project Kickoff",
                                        description: "Team meeting to discuss project goals and timeline",
                                        date: "Jan 15, 2024",
                                        status: "completed",
                                    },
                                    {
                                        id: "2",
                                        title: "Design Phase",
                                        description: "Creating wireframes and mockups for the application",
                                        date: "Feb 1, 2024",
                                        status: "completed",
                                    },
                                    {
                                        id: "3",
                                        title: "Development Started",
                                        description: "Beginning the development of core features",
                                        date: "Mar 10, 2024",
                                        status: "in-progress",
                                    },
                                    {
                                        id: "4",
                                        title: "Testing Phase",
                                        description: "Quality assurance and bug fixes",
                                        date: "Apr 20, 2024",
                                        status: "pending",
                                    },
                                    {
                                        id: "5",
                                        title: "Launch",
                                        description: "Official release of the application",
                                        date: "May 15, 2024",
                                        status: "pending",
                                    },
                                ]}
                                interactive={true}
                            />
                        </div>
                    </section>

                    {/* Kanban Board */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-layout w-5 h-5">
                                <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                                <line x1="3" x2="21" y1="9" y2="9" />
                                <line x1="9" x2="9" y1="21" y2="9" />
                            </svg>
                            Interactive Kanban Board
                        </h3>
                        <p className="text-muted-foreground mb-6">Organize tasks in columns with drag and drop functionality</p>
                        <div className="border rounded-xl p-4 bg-gray-50">
                            <KanbanBoard
                                columns={[
                                    {
                                        id: "todo",
                                        title: "To Do",
                                        taskIds: ["task1", "task2", "task3"],
                                    },
                                    {
                                        id: "inprogress",
                                        title: "In Progress",
                                        taskIds: ["task4", "task5"],
                                    },
                                    {
                                        id: "review",
                                        title: "Review",
                                        taskIds: ["task6"],
                                    },
                                    {
                                        id: "done",
                                        title: "Done",
                                        taskIds: ["task7", "task8"],
                                    },
                                ]}
                                tasks={[
                                    {
                                        id: "task1",
                                        title: "Research competitors",
                                        description: "Analyze competitor products and features",
                                        assignee: "John",
                                        dueDate: "2024-02-15",
                                        priority: "high",
                                        tags: ["research", "analysis"],
                                        status: "todo",
                                    },
                                    {
                                        id: "task2",
                                        title: "Create wireframes",
                                        description: "Design initial wireframes for homepage",
                                        assignee: "Sarah",
                                        dueDate: "2024-02-20",
                                        priority: "medium",
                                        tags: ["design", "ui"],
                                        status: "todo",
                                    },
                                    {
                                        id: "task3",
                                        title: "Setup project",
                                        description: "Initialize project structure and dependencies",
                                        assignee: "Mike",
                                        dueDate: "2024-02-10",
                                        priority: "high",
                                        tags: ["setup", "devops"],
                                        status: "todo",
                                    },
                                    {
                                        id: "task4",
                                        title: "Implement auth",
                                        description: "Build authentication system",
                                        assignee: "Alex",
                                        dueDate: "2024-02-25",
                                        priority: "high",
                                        tags: ["auth", "security"],
                                        status: "inprogress",
                                    },
                                    {
                                        id: "task5",
                                        title: "API integration",
                                        description: "Connect frontend to backend services",
                                        assignee: "Emma",
                                        dueDate: "2024-03-01",
                                        priority: "medium",
                                        tags: ["api", "integration"],
                                        status: "inprogress",
                                    },
                                    {
                                        id: "task6",
                                        title: "UI testing",
                                        description: "Perform UI tests for new components",
                                        assignee: "David",
                                        dueDate: "2024-02-28",
                                        priority: "medium",
                                        tags: ["testing", "qa"],
                                        status: "review",
                                    },
                                    {
                                        id: "task7",
                                        title: "Homepage design",
                                        description: "Complete homepage UI design",
                                        assignee: "Lisa",
                                        dueDate: "2024-02-05",
                                        priority: "low",
                                        tags: ["design", "ui"],
                                        status: "done",
                                    },
                                    {
                                        id: "task8",
                                        title: "Database schema",
                                        description: "Design and implement database structure",
                                        assignee: "Tom",
                                        dueDate: "2024-01-30",
                                        priority: "high",
                                        tags: ["database", "schema"],
                                        status: "done",
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    {/* Tree View */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-git-branch w-5 h-5">
                                <line x1="6" x2="6" y1="3" y2="15" />
                                <circle cx="18" cy="6" r="3" />
                                <circle cx="6" cy="18" r="3" />
                                <path d="M18 9a9 9 0 0 1-9 9" />
                            </svg>
                            Interactive Tree View
                        </h3>
                        <p className="text-muted-foreground mb-6">Hierarchical data representation with expandable nodes</p>
                        <div className="border rounded-xl p-4 bg-white max-w-md">
                            <TreeView
                                nodes={[
                                    {
                                        id: "root",
                                        label: "Project Root",
                                        type: "folder",
                                        expanded: true,
                                        children: [
                                            {
                                                id: "src",
                                                label: "src",
                                                type: "folder",
                                                children: [
                                                    {
                                                        id: "components",
                                                        label: "components",
                                                        type: "folder",
                                                        children: [
                                                            {
                                                                id: "button.tsx",
                                                                label: "button.tsx",
                                                                type: "file",
                                                            },
                                                            {
                                                                id: "card.tsx",
                                                                label: "card.tsx",
                                                                type: "file",
                                                            },
                                                        ],
                                                    },
                                                    {
                                                        id: "pages",
                                                        label: "pages",
                                                        type: "folder",
                                                        children: [
                                                            {
                                                                id: "home.tsx",
                                                                label: "home.tsx",
                                                                type: "file",
                                                            },
                                                            {
                                                                id: "about.tsx",
                                                                label: "about.tsx",
                                                                type: "file",
                                                            },
                                                        ],
                                                    },
                                                ],
                                            },
                                            {
                                                id: "public",
                                                label: "public",
                                                type: "folder",
                                                children: [
                                                    {
                                                        id: "logo.svg",
                                                        label: "logo.svg",
                                                        type: "file",
                                                    },
                                                    {
                                                        id: "favicon.ico",
                                                        label: "favicon.ico",
                                                        type: "file",
                                                    },
                                                ],
                                            },
                                            {
                                                id: "package.json",
                                                label: "package.json",
                                                type: "file",
                                            },
                                            {
                                                id: "README.md",
                                                label: "README.md",
                                                type: "file",
                                            },
                                        ],
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    {/* Color Picker */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-palette w-5 h-5">
                                <circle cx="13.5" cy="6.5" r=".5" />
                                <circle cx="17.5" cy="10.5" r=".5" />
                                <circle cx="8.5" cy="7.5" r=".5" />
                                <circle cx="6.5" cy="12.5" r=".5" />
                                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.545 1.986-1.35l2.914 2.914L20 20l-2.912-2.912 2.912-2.914-2.125-2.125L15.35 13.986C14.545 14.324 14 15.046 14 15.972 14 20.4 10.4 24 6 24s-8-3.6-8-8 3.6-8 8-8 8 3.6 8 8" />
                            </svg>
                            Interactive Color Picker
                        </h3>
                        <p className="text-muted-foreground mb-6">Select colors with presets, input, and eye dropper</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Standard Color Picker</h4>
                                <p className="text-sm text-muted-foreground">Choose from predefined colors</p>
                                <div className="flex justify-center pt-4">
                                    <ColorPicker
                                        label="Select a color"
                                        showInput={true}
                                        showPreview={true}
                                    />
                                </div>
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Color Palette</h4>
                                <p className="text-sm text-muted-foreground">Custom color options</p>
                                <div className="flex justify-center pt-4">
                                    <ColorPicker
                                        label="Brand colors"
                                        colors={["#1152D4", "#27AE60", "#F2994A", "#EB5757", "#9B51E0"]}
                                        showInput={true}
                                        showPreview={true}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Range Slider */}
                    <section>
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-sliders w-5 h-5">
                                <line x1="4" x2="4" y1="21" y2="14" />
                                <line x1="4" x2="4" y1="10" y2="3" />
                                <line x1="12" x2="12" y1="21" y2="12" />
                                <line x1="12" x2="12" y1="8" y2="3" />
                                <line x1="20" x2="20" y1="21" y2="16" />
                                <line x1="20" x2="20" y1="12" y2="3" />
                                <line x1="1" x2="7" y1="14" y2="14" />
                                <line x1="9" x2="15" y1="8" y2="8" />
                                <line x1="17" x2="23" y1="16" y2="16" />
                            </svg>
                            Interactive Range Slider
                        </h3>
                        <p className="text-muted-foreground mb-6">Adjust values with precision using single or range sliders</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Single Value Slider</h4>
                                <p className="text-sm text-muted-foreground">Control a single value</p>
                                <div className="pt-4">
                                    <RangeSlider
                                        label="Volume"
                                        min={0}
                                        max={100}
                                        step={1}
                                        value={50}
                                        onChange={() => {}}
                                        showValue={true}
                                    />
                                </div>
                            </div>

                            <div className="border rounded-xl p-6 space-y-4">
                                <h4 className="font-semibold">Range Slider</h4>
                                <p className="text-sm text-muted-foreground">Select a range of values</p>
                                <div className="pt-4">
                                    <RangeSlider
                                        label="Price Range (${})"
                                        min={0}
                                        max={1000}
                                        step={10}
                                        value={[200, 800]}
                                        onChange={() => {}}
                                        showValue={true}
                                        valueFormatter={(value) => `$${value}`}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Feature Summary */}
                    <section className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8">
                        <h3 className="text-xl font-semibold mb-6 text-center">Key Features</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { title: "Multiple Views", desc: "Days, months, years, and time selection" },
                                { title: "Selection Modes", desc: "Single, range, or multiple dates" },
                                { title: "Constraints", desc: "Min/max dates, disable weekends" },
                                { title: "Accessibility", desc: "Full keyboard navigation support" },
                                { title: "Localization", desc: "Customizable locale strings" },
                                { title: "Animations", desc: "Smooth, performant transitions" },
                                { title: "Size Variants", desc: "Small, medium, and large sizes" },
                                { title: "Fully Typed", desc: "Complete TypeScript support" },
                            ].map((feature, i) => (
                                <div key={i} className="text-center">
                                    <h4 className="font-semibold text-sm">{feature.title}</h4>
                                    <p className="text-xs text-muted-foreground mt-1">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </TabsContent>
            </Tabs>
        </div>
    );
}

export default function DemoPage() {
    return (
        <AnimatedToastProvider>
            <DemoContent />
        </AnimatedToastProvider>
    );
}
