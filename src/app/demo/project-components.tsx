"use client";

import { Accordion } from "@/app/components/Accordion";
import { Alert } from "@/app/components/Alert";
import { Avatar } from "@/app/components/Avatar";
import { Badge } from "@/app/components/Badge";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { Button } from "@/app/components/Button";
import { Card, StatCard } from "@/app/components/Card";
import { Checkbox } from "@/app/components/Checkbox";
import { Divider } from "@/app/components/Divider";
import { DropdownMenu } from "@/app/components/DropdownMenu";
import { EmptyState } from "@/app/components/EmptyState";
import { FileUpload } from "@/app/components/FileUpload";
import { Input } from "@/app/components/Input";
import { Modal } from "@/app/components/Modal";
import { NumberInput } from "@/app/components/NumberInput";
import { Pagination } from "@/app/components/Pagination";
import { CircularProgress, Progress } from "@/app/components/Progress";
import { RadioGroup } from "@/app/components/RadioGroup";
import { SearchCommand } from "@/app/components/SearchCommand";
import { Select } from "@/app/components/Select";
import { Sidebar } from "@/app/components/Sidebar";
import { Skeleton } from "@/app/components/Skeleton";
import { Stepper } from "@/app/components/Stepper";
import { Switch } from "@/app/components/Switch";
import { Table } from "@/app/components/Table";
import { Tabs } from "@/app/components/Tabs";
import { Textarea } from "@/app/components/Textarea";
import { Toast } from "@/app/components/Toast";
import { Tooltip } from "@/app/components/Tooltip";
import { CommandPalette } from "@/components/ui/command-palette";
import { SimpleChart } from "@/components/ui/simple-chart";
import { OptimizedChart } from "@/components/ui/optimized-charts";
import { Timeline } from "@/components/ui/timeline";
import { KanbanBoard } from "@/components/ui/kanban-board";
import { TreeView } from "@/components/ui/tree-view";
import { ColorPicker } from "@/components/ui/color-picker";
import { RangeSlider } from "@/components/ui/range-slider";
import { Bell, CheckCircle, DollarSign, Home, Info, LogOut, Mail, Search, Settings, TriangleAlert, User as UserIcon, Users, X, XCircle } from "lucide-react";
import { useState, useMemo, useEffect } from "react";

export function ProjectComponentsTab() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [toastVisible, setToastVisible] = useState(false);
    const [activeTab, setActiveTab] = useState("tab1");
    const [currentStep, setCurrentStep] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [switchChecked, setSwitchChecked] = useState(false);
    const [radioValue, setRadioValue] = useState("vn");
    const [emailValue, setEmailValue] = useState("");
    const [passwordValue, setPasswordValue] = useState("");
    const [countryValue, setCountryValue] = useState<string[]>([]);
    const [multiSelectValue, setMultiSelectValue] = useState<string[]>([]);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [userRole, setUserRole] = useState("");
    const [bio, setBio] = useState("");
    const [searchQuery, setSearchQuery] = useState('');

    // Enhanced command groups with search functionality
    const allComponents = [
        // UI Components
        { id: "buttons", label: "Buttons", description: "Various button styles and variants", category: "UI Components", sectionId: "buttons-badges" },
        { id: "badges", label: "Badges", description: "Status indicators and labels", category: "UI Components", sectionId: "buttons-badges" },
        { id: "cards", label: "Cards", description: "Content containers with various layouts", category: "UI Components", sectionId: "data-display" },
        { id: "modals", label: "Modals", description: "Dialog boxes and popups", category: "UI Components", sectionId: "feedback-overlay" },
        { id: "toasts", label: "Toasts", description: "Notification alerts", category: "UI Components", sectionId: "feedback-overlay" },
        { id: "accordions", label: "Accordions", description: "Collapsible content sections", category: "UI Components", sectionId: "advanced-interactions" },
        { id: "tabs", label: "Tabs", description: "Tabbed interfaces", category: "UI Components", sectionId: "navigation" },
        { id: "steppers", label: "Steppers", description: "Step-by-step processes", category: "UI Components", sectionId: "navigation" },
        
        // Form Elements
        { id: "inputs", label: "Inputs", description: "Text inputs and form controls", category: "Form Elements", sectionId: "inputs-forms" },
        { id: "selects", label: "Selects", description: "Dropdown selection components", category: "Form Elements", sectionId: "inputs-forms" },
        { id: "checkboxes", label: "Checkboxes", description: "Boolean selection controls", category: "Form Elements", sectionId: "inputs-forms" },
        { id: "radios", label: "Radio Groups", description: "Single selection controls", category: "Form Elements", sectionId: "inputs-forms" },
        { id: "switches", label: "Switches", description: "Toggle switches", category: "Form Elements", sectionId: "inputs-forms" },
        { id: "textareas", label: "Text Areas", description: "Multi-line text inputs", category: "Form Elements", sectionId: "inputs-forms" },
        { id: "file-upload", label: "File Upload", description: "File selection and upload components", category: "Form Elements", sectionId: "inputs-forms" },
        
        // Navigation
        { id: "breadcrumbs", label: "Breadcrumbs", description: "Navigation path indicators", category: "Navigation", sectionId: "navigation" },
        { id: "pagination", label: "Pagination", description: "Page navigation controls", category: "Navigation", sectionId: "navigation" },
        { id: "sidebars", label: "Sidebars", description: "Navigation side panels", category: "Navigation", sectionId: "navigation" },
        { id: "dropdowns", label: "Dropdown Menus", description: "Expandable menu lists", category: "Navigation", sectionId: "feedback-overlay" },
        { id: "search-command", label: "Search Command", description: "Global command palette", category: "Navigation", sectionId: "advanced-interactions" },
        
        // Data Display
        { id: "tables", label: "Tables", description: "Structured data presentation", category: "Data Display", sectionId: "data-display" },
        { id: "avatars", label: "Avatars", description: "User profile pictures", category: "Data Display", sectionId: "data-display" },
        { id: "alerts", label: "Alerts", description: "Informational messages", category: "Data Display", sectionId: "alerts-notifications" },
        { id: "progress", label: "Progress Bars", description: "Loading and progress indicators", category: "Data Display", sectionId: "data-display" },
        { id: "charts", label: "Charts", description: "Data visualization components", category: "Data Display", sectionId: "charts-data-viz" },
        { id: "timelines", label: "Timelines", description: "Chronological event displays", category: "Data Display", sectionId: "timeline" },
        { id: "kanban", label: "Kanban Boards", description: "Task management boards", category: "Data Display", sectionId: "kanban" },
        { id: "tree-view", label: "Tree Views", description: "Hierarchical data structures", category: "Data Display", sectionId: "tree-view" },
        { id: "color-picker", label: "Color Pickers", description: "Color selection tools", category: "Data Display", sectionId: "color-picker" },
        { id: "range-slider", label: "Range Sliders", description: "Value selection ranges", category: "Data Display", sectionId: "range-slider" },
    ];

    // Debounced search query for better performance
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(searchQuery);
    
    // Debounce the search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchQuery(searchQuery);
        }, 300); // 300ms delay
        
        return () => clearTimeout(timer);
    }, [searchQuery]);
    
    // Filter items based on search query
    const filteredItems = useMemo(() => {
        if (!debouncedSearchQuery.trim()) return allComponents;
        
        const query = debouncedSearchQuery.toLowerCase().trim();
        return allComponents.filter(item => 
            item.label.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );
    }, [debouncedSearchQuery, allComponents]);
    
    // Get unique section IDs that should be visible
    const visibleSections = useMemo(() => {
        if (!debouncedSearchQuery.trim()) return null; // Show all sections
        return new Set(filteredItems.map(item => item.sectionId));
    }, [filteredItems, debouncedSearchQuery]);

    // Group filtered items by category
    const commandGroups = useMemo(() => {
        const groups: Record<string, typeof allComponents> = {};
        
        filteredItems.forEach(item => {
            if (!groups[item.category]) {
                groups[item.category] = [];
            }
            groups[item.category].push(item);
        });
        
        return Object.entries(groups).map(([category, items]) => ({
            id: category.toLowerCase().replace(/\s+/g, '-'),
            heading: category,
            items: items.map(item => ({
                id: item.id,
                label: item.label,
                description: item.description
            }))
        }));
    }, [filteredItems]);

    /*
    // Old command groups (now using filtered dynamic groups above)
        {
            id: "ui-components",
            heading: "UI Components",
            items: [
                { id: "buttons", label: "Buttons", description: "Various button styles and variants" },
                { id: "badges", label: "Badges", description: "Status indicators and labels" },
                { id: "cards", label: "Cards", description: "Content containers with various layouts" },
                { id: "modals", label: "Modals", description: "Dialog boxes and popups" },
                { id: "toasts", label: "Toasts", description: "Notification alerts" },
                { id: "accordions", label: "Accordions", description: "Collapsible content sections" },
                { id: "tabs", label: "Tabs", description: "Tabbed interfaces" },
                { id: "steppers", label: "Steppers", description: "Step-by-step processes" },
            ],
        },
        {
            id: "forms",
            heading: "Form Elements",
            items: [
                { id: "inputs", label: "Inputs", description: "Text input fields" },
                { id: "checkboxes", label: "Checkboxes", description: "Multiple selection controls" },
                { id: "radios", label: "Radio Groups", description: "Single selection controls" },
                { id: "switches", label: "Switches", description: "Toggle controls" },
                { id: "selects", label: "Select Menus", description: "Dropdown selections" },
                { id: "textareas", label: "Textareas", description: "Multi-line text inputs" },
                { id: "file-uploads", label: "File Uploads", description: "File selection and upload" },
            ],
        },
        {
            id: "navigation",
            heading: "Navigation",
            items: [
                { id: "breadcrumbs", label: "Breadcrumbs", description: "Navigation trails" },
                { id: "dropdowns", label: "Dropdowns", description: "Contextual menus" },
                { id: "pagination", label: "Pagination", description: "Page navigation controls" },
                { id: "sidebars", label: "Sidebars", description: "Vertical navigation panels" },
            ],
        },
        {
            id: "data-display",
            heading: "Data Display",
            items: [
                { id: "tables", label: "Tables", description: "Structured data presentation" },
                { id: "avatars", label: "Avatars", description: "User profile pictures" },
                { id: "alerts", label: "Alerts", description: "Informational messages" },
                { id: "progress", label: "Progress Bars", description: "Loading and progress indicators" },
                { id: "charts", label: "Charts", description: "Data visualization components" },
                { id: "timelines", label: "Timelines", description: "Chronological event displays" },
                { id: "kanban", label: "Kanban Boards", description: "Task management boards" },
                { id: "tree-view", label: "Tree Views", description: "Hierarchical data structures" },
                { id: "color-picker", label: "Color Pickers", description: "Color selection tools" },
                { id: "range-slider", label: "Range Sliders", description: "Value selection ranges" },
            ],
        },
    ];
    */

    const accordionItems = [
        { value: "item-1", title: "Accordion Item 1", content: "Content for item 1" },
        { value: "item-2", title: "Accordion Item 2", content: "Content for item 2" },
    ];

    const tableData = [
        { id: 1, name: "Product A", price: "$100", stock: "In Stock" },
        { id: 2, name: "Product B", price: "$200", stock: "Out of Stock" },
    ];

    const tableColumns = [
        { key: "id", title: "ID" },
        { key: "name", title: "Name" },
        { key: "price", title: "Price" },
        {
            key: "stock", title: "Stock", render: (_: any, row: any) => (
                <Badge variant={row.stock === "In Stock" ? "success" : "danger"}>{row.stock}</Badge>
            )
        },
    ];

    const sidebarItems = [
        { label: "Dashboard", icon: <Home className="w-5 h-5" />, href: "#", active: true },
        { label: "Users", icon: <Users className="w-5 h-5" />, href: "#", badge: "New" },
        { label: "Settings", icon: <Settings className="w-5 h-5" />, href: "#" },
    ];

    return (
        <div className="space-y-8">
            {/* Header with enhanced search */}
            <div className="space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-foreground mb-2">Project Components</h1>
                    <p className="text-muted-foreground">Browse and search through all available UI components</p>
                </div>
                
                {/* Prominent Search Section */}
                <div className="max-w-2xl mx-auto">
                    <div className="relative">
                        <Input
                            type="text"
                            placeholder="Quick search components... (e.g. button, chart, form)"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-10 py-3 text-base border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                    {searchQuery && (
                        <div className="mt-2 text-center text-sm text-muted-foreground">
                            Showing {filteredItems.length} result{filteredItems.length !== 1 ? 's' : ''} for "{searchQuery}" • 
                            <button 
                                onClick={() => setSearchQuery('')}
                                className="text-primary hover:underline ml-1"
                            >
                                Clear search
                            </button>
                        </div>
                    )}
                </div>
                
                {/* Command Palette */}
                <div className="max-w-md mx-auto">
                    <CommandPalette
                        groups={commandGroups}
                        placeholder="Or use advanced search..."
                    />
                </div>
            </div>
            <div className="space-y-12">
                {/* Search Results Summary */}
                {debouncedSearchQuery && (
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Search className="w-5 h-5 text-primary" />
                                <span className="font-medium text-primary">
                                    Search Results: {filteredItems.length} component{filteredItems.length !== 1 ? 's' : ''} found
                                </span>
                            </div>
                            <button 
                                onClick={() => setSearchQuery('')}
                                className="text-sm text-primary hover:underline flex items-center gap-1"
                            >
                                <X className="w-4 h-4" />
                                Clear
                            </button>
                        </div>
                    </div>
                )}
                    <section id="buttons-badges" className={visibleSections && !visibleSections.has('buttons-badges') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">01</span>
                    Buttons & Badges
                </h2>
                <div className="flex gap-4 flex-wrap items-center mb-6">
                    <Button variant="default">Default</Button>
                    <Button variant="primary">Primary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="success">Success</Button>
                    <Button loading>Loading</Button>
                </div>
                <div className="flex gap-4 flex-wrap">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="success" dot>Success</Badge>
                    <Badge variant="warning" dot>Warning</Badge>
                    <Badge variant="danger" dot>Danger</Badge>
                    <Badge variant="primary">Primary</Badge>
                    <Badge variant="lms">LMS</Badge>
                    <Badge variant="crm">CRM</Badge>
                </div>
                </section>

            <Divider />

            {/* 2. Inputs & Forms */}
                <section id="inputs-forms" className={visibleSections && !visibleSections.has('inputs-forms') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">02</span>
                    Inputs & Forms
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="space-y-4">
                        <Input label="Text Input" placeholder="Placeholder..." />
                        <Input label="With Icon" leftIcon={<Mail className="w-4 h-4" />} placeholder="Email address" />
                        <Input label="Error State" error="This field is required" placeholder="Error..." />
                        <Select
                            label="Select Option"
                            options={[
                                { label: "Option 1", value: "1" },
                                { label: "Option 2", value: "2" }
                            ]}
                        />
                        <NumberInput label="Number Input" min={0} max={10} value={5} />
                    </div>
                    <div className="space-y-4">
                        <Textarea label="Textarea" placeholder="Write something..." />
                        <div className="flex flex-col gap-4 p-4 border rounded-xl">
                            <Checkbox label="Checkbox Option" description="This is a checkbox description" />
                            <Switch
                                label="Switch Toggle"
                                description="Toggle me"
                                checked={switchChecked}
                                onChange={(e) => setSwitchChecked(e.target.checked)}
                            />
                            <RadioGroup
                                name="language"
                                options={[
                                    { label: "Vietnamese", value: "vn" },
                                    { label: "English", value: "en" }
                                ]}
                                value={radioValue}
                                onChange={setRadioValue}
                            />
                        </div>
                    </div>
                </div>
                <FileUpload label="File Upload" multiple />
                </section>

            <Divider />

            {/* 3. Data Display */}
                <section id="data-display" className={visibleSections && !visibleSections.has('data-display') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">03</span>
                    Data Display
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard label="Revenue" value="$45,231" icon={<DollarSign />} trend="+20%" trendDirection="up" />
                    <StatCard label="Users" value="2,350" icon={<Users />} trend="+15%" trendDirection="up" />
                    <Card className="p-4 flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold">Simple Card</h3>
                            <p className="text-sm text-muted-foreground">Just content</p>
                        </div>
                        <Button size="sm" variant="outline">Action</Button>
                    </Card>
                </div>

                <div className="space-y-8">
                    <Accordion items={accordionItems} />
                    <Table columns={tableColumns} data={tableData} />
                    <div className="flex gap-4 items-center">
                        <Avatar name="John Doe" status="online" />
                        <Avatar name="Jane Smith" status="busy" />
                        <Avatar src="https://github.com/shadcn.png" />
                    </div>
                    <div className="flex gap-8 items-center">
                        <div className="w-full max-w-xs">
                            <p className="mb-2 text-sm font-medium">Linear Progress</p>
                            <Progress value={65} showLabel />
                        </div>
                        <div>
                            <p className="mb-2 text-sm font-medium">Circular Progress</p>
                            <CircularProgress value={75} size={60} />
                        </div>
                    </div>
                </div>
                </section>

            <Divider />

            {/* 4. Navigation */}
                <section id="navigation" className={visibleSections && !visibleSections.has('navigation') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">04</span>
                    Navigation
                </h2>
                <div className="space-y-6">
                    <Breadcrumb
                        items={[
                            { label: "Home", href: "/", icon: <Home className="w-3 h-3" /> },
                            { label: "Demo", href: "/demo" },
                            { label: "Project Components" }
                        ]}
                    />

                    <Tabs
                        items={[
                            { label: "Tab 1", value: "tab1" },
                            { label: "Tab 2", value: "tab2" },
                            { label: "Tab 3", value: "tab3", disabled: true }
                        ]}
                        value={activeTab}
                        onChange={setActiveTab}
                    />

                    <Stepper
                        currentStep={currentStep}
                        onStepClick={setCurrentStep}
                        steps={[
                            { label: "Step 1", description: "Details" },
                            { label: "Step 2", description: "Payment" },
                            { label: "Step 3", description: "Confirm" }
                        ]}
                    />

                    <Pagination currentPage={currentPage} totalPages={10} onPageChange={setCurrentPage} />

                    <div className="h-[300px] border rounded-xl overflow-hidden relative flex">
                        <Sidebar items={sidebarItems} />
                        <div className="flex-1 p-6 bg-slate-50">
                            <h3 className="font-semibold mb-2">Internal Sidebar Demo</h3>
                            <p className="text-sm text-slate-500">The sidebar is contained within this div.</p>
                        </div>
                    </div>
                </div>
                </section>

            <Divider />

            {/* 5. Alerts & Notifications */}
                <section id="alerts-notifications" className={visibleSections && !visibleSections.has('alerts-notifications') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">05</span>
                    Alerts & Notifications
                </h2>
                <div className="space-y-4 mb-8">
                    <Alert variant="success" title="Success Alert" closable>
                        Your changes have been saved successfully!
                    </Alert>
                    <Alert variant="warning" title="Warning Alert">
                        Please review your information before proceeding.
                    </Alert>
                    <Alert variant="danger" title="Error Alert" closable>
                        Something went wrong. Please try again later.
                    </Alert>
                    <Alert variant="info" title="Info Alert">
                        This is an informational message for the user.
                    </Alert>
                </div>
                </section>

            <Divider />

            {/* 6. Feedback & Overlay */}
                <section id="feedback-overlay" className={visibleSections && !visibleSections.has('feedback-overlay') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">06</span>
                    Feedback & Overlay
                </h2>
                <div className="flex gap-4 flex-wrap">
                    <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                    <Button onClick={() => setToastVisible(true)}>Show Toast</Button>

                    <Tooltip content="Tooltip Text">
                        <Button variant="outline">Hover for Tooltip</Button>
                    </Tooltip>

                    <DropdownMenu
                        trigger={<Button variant="outline">Open Dropdown</Button>}
                        items={[
                            { label: "Profile", icon: <UserIcon className="w-4 h-4" /> },
                            { label: "Settings", icon: <Settings className="w-4 h-4" /> },
                            { divider: true, label: "" },
                            { label: "Logout", icon: <LogOut className="w-4 h-4" />, danger: true }
                        ]}
                    />
                </div>

                <div className="mt-8">
                    <h3 className="font-medium mb-4">Empty States</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="border rounded-xl">
                            <EmptyState preset="no-data" />
                        </div>
                        <div className="border rounded-xl">
                            <EmptyState preset="error" />
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <h3 className="font-medium mb-4">Skeletons</h3>
                    <div className="flex gap-4 items-center">
                        <Skeleton variant="circular" width={48} height={48} />
                        <div className="space-y-2 flex-1 max-w-xs">
                            <Skeleton variant="text" width="100%" />
                            <Skeleton variant="text" width="60%" />
                        </div>
                    </div>
                </div>

                <div className="mt-8 border p-4 rounded-xl">
                    <h3 className="font-medium mb-4">Search Command</h3>
                    <SearchCommand
                        className="w-full max-w-sm"
                        items={[
                            { label: "Home", group: "Pages", onSelect: () => console.log("Home") },
                            { label: "Settings", group: "Pages", onSelect: () => console.log("Settings") },
                            { label: "Search...", group: "Actions", onSelect: () => console.log("Search") }
                        ]}
                    />
                </div>
                </section>

            <Divider />

            {/* 7. Form Validation */}
                <section id="form-validation" className={visibleSections && !visibleSections.has('form-validation') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">07</span>
                    Form Validation
                </h2>
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-4 border rounded-xl">
                            <Input 
                                label="Email Address" 
                                placeholder="Enter your email"
                                error="Please enter a valid email address"
                            />
                        </div>
                        <div className="p-4 border rounded-xl">
                            <Input 
                                label="Password" 
                                type="password"
                                placeholder="Enter password"
                                helperText="Must be at least 8 characters"
                            />
                        </div>
                    </div>
                    <div className="p-4 border rounded-xl">
                        <div className="space-y-4">
                            <h4 className="font-medium">Validation States</h4>
                            <div className="flex gap-4 flex-wrap">
                                <div className="w-full max-w-xs">
                                    <Input 
                                        placeholder="Success state"
                                        className="w-full"
                                    />
                                    <p className="text-xs text-status-success mt-1">Valid input</p>
                                </div>
                                <Input 
                                    placeholder="Error state"
                                    error="Invalid input"
                                    className="w-full max-w-xs"
                                />
                                <div className="w-full max-w-xs">
                                    <Input 
                                        placeholder="Warning state"
                                        className="w-full"
                                    />
                                    <p className="text-xs text-status-warning mt-1">Potential issue</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                </section>

            <Divider />

            {/* 8. Data Visualization */}
                <section id="data-visualization" className={visibleSections && !visibleSections.has('data-visualization') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">08</span>
                    Data Visualization
                </h2>
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-4 border rounded-xl">
                            <h4 className="font-medium mb-4">Progress Indicators</h4>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm font-medium mb-2">Linear Progress</p>
                                    <Progress value={75} showLabel />
                                </div>
                                <div>
                                    <p className="text-sm font-medium mb-2">Success Progress</p>
                                    <Progress value={100} color="success" showLabel />
                                </div>
                                <div>
                                    <p className="text-sm font-medium mb-2">Warning Progress</p>
                                    <Progress value={50} color="warning" showLabel />
                                </div>
                                <div>
                                    <p className="text-sm font-medium mb-2">Error Progress</p>
                                    <Progress value={25} color="danger" showLabel />
                                </div>
                            </div>
                        </div>
                        <div className="p-4 border rounded-xl">
                            <h4 className="font-medium mb-4">Circular Progress</h4>
                            <div className="flex gap-8 flex-wrap">
                                <div className="text-center">
                                    <CircularProgress value={75} size={80} />
                                    <p className="text-sm mt-2">Default</p>
                                </div>
                                <div className="text-center">
                                    <CircularProgress value={100} size={80} color="success" />
                                    <p className="text-sm mt-2">Success</p>
                                </div>
                                <div className="text-center">
                                    <CircularProgress value={50} size={80} color="warning" />
                                    <p className="text-sm mt-2">Warning</p>
                                </div>
                                <div className="text-center">
                                    <CircularProgress value={25} size={80} color="danger" />
                                    <p className="text-sm mt-2">Error</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 border rounded-xl">
                        <h4 className="font-medium mb-4">Stat Cards</h4>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <StatCard label="Total Users" value="12,345" icon={<Users />} trend="+12%" trendDirection="up" />
                            <StatCard label="Revenue" value="$45K" icon={<DollarSign />} trend="+8%" trendDirection="up" />
                            <StatCard label="Conversion" value="3.2%" icon={<CheckCircle />} trend="+2%" trendDirection="up" />
                            <StatCard label="Bounce Rate" value="24%" icon={<TriangleAlert />} trend="-5%" trendDirection="down" />
                        </div>
                    </div>
                </div>
                </section>

            <Divider />

            {/* 9. Advanced Interactions */}
                <section id="advanced-interactions" className={visibleSections && !visibleSections.has('advanced-interactions') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">09</span>
                    Advanced Interactions
                </h2>
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-4 border rounded-xl">
                            <h4 className="font-medium mb-4">Advanced Select</h4>
                            <div className="space-y-4">
                                <Select
                                    label="Country"
                                    placeholder="Select your country"
                                    options={[ 
                                        { label: "United States", value: "us" },
                                        { label: "Canada", value: "ca" },
                                        { label: "United Kingdom", value: "uk" },
                                        { label: "Germany", value: "de" },
                                        { label: "France", value: "fr" },
                                    ]}
                                />
                                <Select
                                    label="Multi-Select"
                                    placeholder="Select multiple options"
                                    options={[ 
                                        { label: "Option 1", value: "1" },
                                        { label: "Option 2", value: "2" },
                                        { label: "Option 3", value: "3" },
                                        { label: "Option 4", value: "4" },
                                    ]}
                                    multiple
                                />
                            </div>
                        </div>
                        <div className="p-4 border rounded-xl">
                            <h4 className="font-medium mb-4">Search Command</h4>
                            <div className="space-y-4">
                                <SearchCommand
                                    className="w-full"
                                    placeholder="Search commands..."
                                    items={[
                                        { label: "Dashboard", group: "Navigation", icon: <Home className="w-4 h-4" />, onSelect: () => console.log("Dashboard") },
                                        { label: "Settings", group: "Navigation", icon: <Settings className="w-4 h-4" />, onSelect: () => console.log("Settings") },
                                        { label: "Users", group: "Management", icon: <Users className="w-4 h-4" />, onSelect: () => console.log("Users") },
                                        { label: "Billing", group: "Account", icon: <DollarSign className="w-4 h-4" />, onSelect: () => console.log("Billing") },
                                    ]}
                                />
                                <p className="text-sm text-muted-foreground">Press '/' to open search command anywhere</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 border rounded-xl">
                        <h4 className="font-medium mb-4">File Upload</h4>
                        <div className="space-y-4">
                            <FileUpload 
                                label="Upload Documents"
                                helperText="Supports PDF, DOC, JPG, PNG up to 10MB"
                                accept=".pdf,.doc,.jpg,.png"
                            />
                            <FileUpload 
                                label="Multiple Files"
                                multiple
                                maxSize={5} // 5MB
                            />
                        </div>
                    </div>
                </div>
                </section>

            <Divider />

            {/* 10. Component Compositions */}
                <section id="component-compositions" className={visibleSections && !visibleSections.has('component-compositions') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">10</span>
                    Component Compositions
                </h2>
                <div className="space-y-6">
                    <div className="p-4 border rounded-xl">
                        <h4 className="font-medium mb-4">Form Layout</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="First Name" placeholder="Enter first name" />
                            <Input label="Last Name" placeholder="Enter last name" />
                            <Input label="Email" type="email" placeholder="Enter email" />
                            <Select
                                label="Role"
                                options={[ 
                                    { label: "Admin", value: "admin" },
                                    { label: "Editor", value: "editor" },
                                    { label: "Viewer", value: "viewer" },
                                ]}
                            />
                            <div className="md:col-span-2">
                                <Textarea label="Bio" placeholder="Tell us about yourself" rows={4} />
                            </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <Button variant="primary">Save Changes</Button>
                            <Button variant="outline">Cancel</Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-4 border rounded-xl">
                            <h4 className="font-medium mb-4">Data Table with Controls</h4>
                            <div className="space-y-4">
                                <div className="flex gap-2">
                                    <Input placeholder="Search..." className="max-w-xs" />
                                    <Button variant="outline" size="sm">Filter</Button>
                                </div>
                                <Table 
                                    columns={tableColumns} 
                                    data={tableData} 
                                    striped
                                />
                            </div>
                        </div>
                        <div className="p-4 border rounded-xl">
                            <h4 className="font-medium mb-4">Card with Actions</h4>
                            <Card className="p-6">
                                <div className="flex items-start gap-4">
                                    <Avatar name="John Doe" size="lg" />
                                    <div className="flex-1">
                                        <h3 className="font-semibold">John Doe</h3>
                                        <p className="text-sm text-muted-foreground">john@example.com</p>
                                        <div className="flex gap-2 mt-3">
                                            <Badge variant="primary">Active</Badge>
                                            <Badge variant="default">Premium</Badge>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button size="sm" variant="outline">Edit</Button>
                                        <Button size="sm" variant="danger">Remove</Button>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
                </section>

            <Divider />

            {/* 11. Charts & Data Visualization */}
                <section id="charts-data-viz" className={visibleSections && !visibleSections.has('charts-data-viz') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">11</span>
                    Charts & Data Visualization
                </h2>
                
                {/* Row 1: Basic Charts */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="p-6 border rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-lg transition-shadow duration-300">
                        <h4 className="font-semibold text-lg mb-4 text-gray-800">Bar Chart</h4>
                        <OptimizedChart
                            type="bar"
                            data={[
                                { name: "Q1", value: 4500 },
                                { name: "Q2", value: 5200 },
                                { name: "Q3", value: 4800 },
                                { name: "Q4", value: 6100 },
                            ]}
                            dataKeys={["value"]}
                            width={280}
                            height={250}
                            colors={["#3B82F6", "#10B981", "#F59E0B", "#EF4444"]}
                            showTooltip={true}
                            showLegend={false}
                            animationDuration={500}
                        />
                    </div>
                    
                    <div className="p-6 border rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-shadow duration-300">
                        <h4 className="font-semibold text-lg mb-4 text-gray-800">Line Chart</h4>
                        <OptimizedChart
                            type="line"
                            data={[
                                { name: "Jan", revenue: 1200 },
                                { name: "Feb", revenue: 1900 },
                                { name: "Mar", revenue: 1500 },
                                { name: "Apr", revenue: 1800 },
                                { name: "May", revenue: 2100 },
                                { name: "Jun", revenue: 2400 },
                            ]}
                            dataKeys={["revenue"]}
                            width={280}
                            height={250}
                            colors={["#3B82F6"]}
                            showTooltip={true}
                            showLegend={false}
                            animationDuration={500}
                        />
                    </div>
                    
                    <div className="p-6 border rounded-2xl bg-gradient-to-br from-purple-50 to-violet-50 hover:shadow-lg transition-shadow duration-300">
                        <h4 className="font-semibold text-lg mb-4 text-gray-800">Pie Chart</h4>
                        <OptimizedChart
                            type="pie"
                            data={[
                                { name: "Desktop", value: 65 },
                                { name: "Mobile", value: 30 },
                                { name: "Tablet", value: 5 },
                            ]}
                            dataKeys={["value"]}
                            width={250}
                            height={250}
                            colors={["#3B82F6", "#10B981", "#F59E0B"]}
                            showTooltip={true}
                            showLegend={true}
                            animationDuration={500}
                        />
                    </div>
                </div>
                
                {/* Row 2: Advanced Charts */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="p-6 border rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 hover:shadow-lg transition-shadow duration-300">
                        <h4 className="font-semibold text-lg mb-4 text-gray-800">Area Chart</h4>
                        <OptimizedChart
                            type="line"
                            data={[
                                { name: "Mon", sales: 120 },
                                { name: "Tue", sales: 190 },
                                { name: "Wed", sales: 150 },
                                { name: "Thu", sales: 180 },
                                { name: "Fri", sales: 210 },
                                { name: "Sat", sales: 240 },
                                { name: "Sun", sales: 200 },
                            ]}
                            dataKeys={["sales"]}
                            width={280}
                            height={250}
                            colors={["#3B82F6"]}
                            showTooltip={true}
                            showLegend={false}
                            animationDuration={500}
                        />
                    </div>
                    
                    <div className="p-6 border rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 hover:shadow-lg transition-shadow duration-300">
                        <h4 className="font-semibold text-lg mb-4 text-gray-800">Doughnut Chart</h4>
                        <OptimizedChart
                            type="doughnut"
                            data={[
                                { name: "Direct", value: 45 },
                                { name: "Social", value: 25 },
                                { name: "Referral", value: 20 },
                                { name: "Organic", value: 10 },
                            ]}
                            dataKeys={["value"]}
                            width={250}
                            height={250}
                            colors={["#3B82F6", "#10B981", "#F59E0B", "#EF4444"]}
                            showTooltip={true}
                            showLegend={true}
                            animationDuration={500}
                        />
                    </div>
                    
                    <div className="p-6 border rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 hover:shadow-lg transition-shadow duration-300">
                        <h4 className="font-semibold text-lg mb-4 text-gray-800">Radar Chart</h4>
                        <div className="text-center text-gray-500 py-16">
                          <p>Radar Chart</p>
                          <p className="text-sm mt-2">Coming soon with advanced features</p>
                        </div>
                    </div>
                </div>
                
                {/* Row 3: Specialized Charts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="p-6 border rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 hover:shadow-lg transition-shadow duration-300">
                        <h4 className="font-semibold text-lg mb-4 text-gray-800">Scatter Plot</h4>
                        <div className="text-center text-gray-500 py-16">
                          <p>Scatter Plot</p>
                          <p className="text-sm mt-2">Coming soon with advanced features</p>
                        </div>
                    </div>
                    
                    <div className="p-6 border rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 hover:shadow-lg transition-shadow duration-300">
                        <h4 className="font-semibold text-lg mb-4 text-gray-800">Combination Chart</h4>
                        <div className="text-center text-gray-500 py-16">
                          <p>Combination Chart</p>
                          <p className="text-sm mt-2">Coming soon with advanced features</p>
                        </div>
                    </div>
                </div>
                
                {/* Full Width Advanced Chart */}
                <div className="p-6 border rounded-2xl bg-gradient-to-br from-slate-50 to-gray-100 hover:shadow-lg transition-shadow duration-300">
                    <h4 className="font-semibold text-lg mb-4 text-gray-800">Multi-Series Dashboard Chart</h4>
                    <OptimizedChart
                        type="line"
                        data={[
                            { name: "Page A", uv: 4000, pv: 2400, amt: 2400 },
                            { name: "Page B", uv: 3000, pv: 1398, amt: 2210 },
                            { name: "Page C", uv: 2000, pv: 9800, amt: 2290 },
                            { name: "Page D", uv: 2780, pv: 3908, amt: 2000 },
                            { name: "Page E", uv: 1890, pv: 4800, amt: 2181 },
                            { name: "Page F", uv: 2390, pv: 3800, amt: 2500 },
                            { name: "Page G", uv: 3490, pv: 4300, amt: 2100 },
                        ]}
                        dataKeys={["uv", "pv", "amt"]}
                        width={800}
                        height={400}
                        colors={["#3B82F6", "#10B981", "#F59E0B"]}
                        showTooltip={true}
                        showLegend={true}
                        animationDuration={500}
                    />
                </div>
                </section>

            <Divider />

            {/* 12. Timeline */}
                <section id="timeline" className={visibleSections && !visibleSections.has('timeline') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">12</span>
                    Timeline
                </h2>
                <div className="p-4 border rounded-xl">
                    <Timeline
                        items={[
                            {
                                id: "1",
                                title: "Project Started",
                                description: "Initial project kickoff meeting",
                                date: "Jan 10, 2024",
                                status: "completed",
                            },
                            {
                                id: "2",
                                title: "Design Phase",
                                description: "UI/UX design completed",
                                date: "Feb 15, 2024",
                                status: "completed",
                            },
                            {
                                id: "3",
                                title: "Development",
                                description: "Frontend and backend development",
                                date: "Mar 1, 2024",
                                status: "in-progress",
                            },
                            {
                                id: "4",
                                title: "Testing",
                                description: "QA and user acceptance testing",
                                date: "Apr 15, 2024",
                                status: "pending",
                            },
                            {
                                id: "5",
                                title: "Launch",
                                description: "Production deployment",
                                date: "May 1, 2024",
                                status: "pending",
                            },
                        ]}
                        interactive={true}
                    />
                </div>
                </section>

            <Divider />

            {/* 13. Kanban Board */}
                <section id="kanban" className={visibleSections && !visibleSections.has('kanban') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">13</span>
                    Kanban Board
                </h2>
                <div className="p-4 border rounded-xl bg-gray-50">
                    <KanbanBoard
                        columns={[
                            {
                                id: "todo",
                                title: "To Do",
                                taskIds: ["task1", "task2"],
                            },
                            {
                                id: "inprogress",
                                title: "In Progress",
                                taskIds: ["task3"],
                            },
                            {
                                id: "review",
                                title: "Review",
                                taskIds: ["task4"],
                            },
                            {
                                id: "done",
                                title: "Done",
                                taskIds: ["task5"],
                            },
                        ]}
                        tasks={[
                            {
                                id: "task1",
                                title: "Design Homepage",
                                description: "Create initial design mockups",
                                assignee: "John",
                                dueDate: "2024-02-20",
                                priority: "high",
                                tags: ["design", "ui"],
                                status: "todo",
                            },
                            {
                                id: "task2",
                                title: "Setup Database",
                                description: "Configure database schema",
                                assignee: "Sarah",
                                dueDate: "2024-02-15",
                                priority: "medium",
                                tags: ["backend", "db"],
                                status: "todo",
                            },
                            {
                                id: "task3",
                                title: "Implement Auth",
                                description: "Build authentication system",
                                assignee: "Mike",
                                dueDate: "2024-02-25",
                                priority: "high",
                                tags: ["auth", "security"],
                                status: "inprogress",
                            },
                            {
                                id: "task4",
                                title: "Testing",
                                description: "Perform QA testing",
                                assignee: "Emma",
                                dueDate: "2024-02-28",
                                priority: "medium",
                                tags: ["testing", "qa"],
                                status: "review",
                            },
                            {
                                id: "task5",
                                title: "Deploy",
                                description: "Deploy to production",
                                assignee: "Alex",
                                dueDate: "2024-02-10",
                                priority: "low",
                                tags: ["deploy", "ops"],
                                status: "done",
                            },
                        ]}
                    />
                </div>
                </section>

            <Divider />

            {/* 14. Tree View */}
                <section id="tree-view" className={visibleSections && !visibleSections.has('tree-view') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">14</span>
                    Tree View
                </h2>
                <div className="p-4 border rounded-xl bg-white max-w-md">
                    <TreeView
                        nodes={[
                            {
                                id: "documents",
                                label: "Documents",
                                type: "folder",
                                expanded: true,
                                children: [
                                    {
                                        id: "projects",
                                        label: "Projects",
                                        type: "folder",
                                        children: [
                                            {
                                                id: "project-a",
                                                label: "Project A",
                                                type: "folder",
                                                children: [
                                                    {
                                                        id: "report.pdf",
                                                        label: "Report.pdf",
                                                        type: "file",
                                                    },
                                                    {
                                                        id: "presentation.pptx",
                                                        label: "Presentation.pptx",
                                                        type: "file",
                                                    },
                                                ],
                                            },
                                            {
                                                id: "project-b",
                                                label: "Project B",
                                                type: "folder",
                                                children: [
                                                    {
                                                        id: "contract.docx",
                                                        label: "Contract.docx",
                                                        type: "file",
                                                    },
                                                ],
                                            },
                                        ],
                                    },
                                    {
                                        id: "personal",
                                        label: "Personal",
                                        type: "folder",
                                        children: [
                                            {
                                                id: "resume.pdf",
                                                label: "Resume.pdf",
                                                type: "file",
                                            },
                                            {
                                                id: "photos",
                                                label: "Photos",
                                                type: "folder",
                                            },
                                        ],
                                    },
                                ],
                            },
                        ]}
                    />
                </div>
                </section>

            <Divider />

            {/* 15. Color Picker */}
                <section id="color-picker" className={visibleSections && !visibleSections.has('color-picker') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">15</span>
                    Color Picker
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 border rounded-xl">
                        <h4 className="font-medium mb-4">Standard Color Picker</h4>
                        <div className="flex justify-center">
                            <ColorPicker
                                label="Select a color"
                                showInput={true}
                                showPreview={true}
                            />
                        </div>
                    </div>
                    <div className="p-4 border rounded-xl">
                        <h4 className="font-medium mb-4">Custom Palette</h4>
                        <div className="flex justify-center">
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

            <Divider />

            {/* 16. Range Slider */}
                <section id="range-slider" className={visibleSections && !visibleSections.has('range-slider') ? 'hidden' : ''}>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">16</span>
                    Range Slider
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 border rounded-xl">
                        <h4 className="font-medium mb-4">Single Value Slider</h4>
                        <RangeSlider
                            label="Opacity"
                            min={0}
                            max={100}
                            step={5}
                            value={75}
                            onChange={() => {}}
                            showValue={true}
                        />
                    </div>
                    <div className="p-4 border rounded-xl">
                        <h4 className="font-medium mb-4">Range Slider</h4>
                        <RangeSlider
                            label="Temperature Range (&#176;C)"
                            min={-10}
                            max={40}
                            step={1}
                            value={[15, 25]}
                            onChange={() => {}}
                            showValue={true}
                            valueFormatter={(value) => `${value}&#176;C`}
                        />
                    </div>
                </div>
                </section>

            <Divider />

            {/* Modals & Toasts */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Project Modal" description="This is a standard modal component from the project components library.">
                <p>Modal content goes here...</p>
                <div className="mt-6 flex justify-end gap-2">
                    <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                    <Button onClick={() => setIsModalOpen(false)}>Confirm</Button>
                </div>
            </Modal>

            <Toast
                isVisible={toastVisible}
                onClose={() => setToastVisible(false)}
                title="Notification"
                message="This is a standard toast message."
                variant="success"
            />
        </div>
    </div>
);
}
