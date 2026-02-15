"use client";

import { cn } from "@/lib/utils";
import {
    addDays,
    addMonths,
    addWeeks,
    addYears,
    eachDayOfInterval,
    endOfMonth,
    endOfWeek,
    format,
    getDay,
    isSameDay,
    isSameMonth,
    isToday,
    startOfMonth,
    startOfWeek,
    subMonths,
    subWeeks,
    subYears,
} from "date-fns";
import { vi } from "date-fns/locale";
import { AnimatePresence, motion } from "motion/react";
import {
    Calendar,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Download,
    Plus,
} from "lucide-react";
import * as React from "react";
import { useState, useMemo, useCallback } from "react";

// ============================================================================
// TYPES
// ============================================================================

export type CalendarView = "day" | "week" | "month" | "year";

export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
    end: Date;
    color?: string;
    allDay?: boolean;
    description?: string;
}

export interface EventCalendarProps {
    /** Initial date to display */
    defaultDate?: Date;
    /** Controlled current date */
    date?: Date;
    /** Calendar events */
    events?: CalendarEvent[];
    /** Default view */
    defaultView?: CalendarView;
    /** Controlled view */
    view?: CalendarView;
    /** First day of week (0 = Sunday, 1 = Monday) */
    weekStartsOn?: 0 | 1;
    /** Show header controls */
    showHeader?: boolean;
    /** Show view toggle buttons */
    showViewToggle?: boolean;
    /** Show new event button */
    showNewButton?: boolean;
    /** Show export button */
    showExportButton?: boolean;
    /** Custom class */
    className?: string;
    /** On date change */
    onDateChange?: (date: Date) => void;
    /** On view change */
    onViewChange?: (view: CalendarView) => void;
    /** On event click */
    onEventClick?: (event: CalendarEvent) => void;
    /** On date cell click */
    onDateClick?: (date: Date) => void;
    /** On new event click */
    onNewEvent?: () => void;
    /** On export click */
    onExport?: () => void;
}

// ============================================================================
// CONSTANTS - Vietnamese localization
// ============================================================================

const WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const WEEKDAYS_FULL = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const MONTHS = [
    "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
    "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
];
const MONTHS_SHORT = [
    "Th1", "Th2", "Th3", "Th4", "Th5", "Th6",
    "Th7", "Th8", "Th9", "Th10", "Th11", "Th12"
];

const EVENT_COLORS = [
    "#1152D4", "#27AE60", "#F2994A", "#EB5757", "#9B51E0",
    "#2D9CDB", "#F2C94C", "#56CCF2", "#BB6BD9", "#219653"
];

// ============================================================================
// HELPERS
// ============================================================================

function getMonthDays(date: Date, weekStartsOn: 0 | 1 = 0): Date[] {
    const start = startOfWeek(startOfMonth(date), { weekStartsOn });
    const end = endOfWeek(endOfMonth(date), { weekStartsOn });
    return eachDayOfInterval({ start, end });
}

function getEventsForDate(events: CalendarEvent[], date: Date): CalendarEvent[] {
    return events.filter(event => isSameDay(event.start, date));
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

interface MonthSelectorProps {
    currentMonth: number;
    onSelect: (month: number) => void;
}

function MonthSelector({ currentMonth, onSelect }: MonthSelectorProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-accent transition-colors font-semibold text-sm"
            >
                <motion.div
                    key={currentMonth}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-1"
                >
                    {MONTHS[currentMonth]}
                </motion.div>
                <ChevronDown className="h-4 w-4" />
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -5 }}
                        className="absolute top-full left-0 mt-1 z-50 bg-popover border rounded-lg shadow-lg p-2 grid grid-cols-3 gap-1 min-w-[200px]"
                    >
                        {MONTHS.map((month, idx) => (
                            <button
                                key={month}
                                onClick={() => { onSelect(idx); setOpen(false); }}
                                className={cn(
                                    "px-2 py-1.5 text-sm rounded hover:bg-accent transition-colors",
                                    idx === currentMonth && "bg-primary text-primary-foreground"
                                )}
                            >
                                {MONTHS_SHORT[idx]}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

interface YearSelectorProps {
    currentYear: number;
    onSelect: (year: number) => void;
}

function YearSelector({ currentYear, onSelect }: YearSelectorProps) {
    const [open, setOpen] = useState(false);
    const years = useMemo(() => {
        const start = currentYear - 5;
        return Array.from({ length: 12 }, (_, i) => start + i);
    }, [currentYear]);

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-accent transition-colors font-semibold text-sm"
            >
                <motion.div
                    key={currentYear}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {currentYear}
                </motion.div>
                <ChevronDown className="h-4 w-4" />
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -5 }}
                        className="absolute top-full left-0 mt-1 z-50 bg-popover border rounded-lg shadow-lg p-2 grid grid-cols-3 gap-1 min-w-[180px]"
                    >
                        {years.map((year) => (
                            <button
                                key={year}
                                onClick={() => { onSelect(year); setOpen(false); }}
                                className={cn(
                                    "px-2 py-1.5 text-sm rounded hover:bg-accent transition-colors",
                                    year === currentYear && "bg-primary text-primary-foreground"
                                )}
                            >
                                {year}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

interface ViewToggleProps {
    view: CalendarView;
    onViewChange: (view: CalendarView) => void;
}

function ViewToggle({ view, onViewChange }: ViewToggleProps) {
    const views: { label: string; value: CalendarView }[] = [
        { label: "Ngày", value: "day" },
        { label: "Tuần", value: "week" },
        { label: "Tháng", value: "month" },
        { label: "Năm", value: "year" },
    ];

    return (
        <div className="flex gap-1">
            {views.map((v) => (
                <button
                    key={v.value}
                    onClick={() => onViewChange(v.value)}
                    className={cn(
                        "inline-flex items-center justify-center h-8 px-3 text-sm font-medium rounded-md transition-all",
                        "border shadow-xs hover:bg-accent hover:text-accent-foreground",
                        v.value === view && "bg-primary/80 text-primary-foreground border-primary hover:bg-primary/90"
                    )}
                >
                    {v.label}
                </button>
            ))}
        </div>
    );
}

interface DayCellProps {
    date: Date;
    currentMonth: Date;
    events: CalendarEvent[];
    onClick?: () => void;
    onEventClick?: (event: CalendarEvent) => void;
}

function DayCell({ date, currentMonth, events, onClick, onEventClick }: DayCellProps) {
    const isCurrentMonth = isSameMonth(date, currentMonth);
    const isCurrentDay = isToday(date);
    const dayEvents = getEventsForDate(events, date);

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            onClick={onClick}
            className={cn(
                "min-h-[100px] p-1 border-b border-r cursor-pointer transition-colors",
                "hover:bg-accent/50",
                !isCurrentMonth && "bg-muted/30 text-muted-foreground"
            )}
        >
            <div className="flex justify-between items-start mb-1">
                <span
                    className={cn(
                        "inline-flex items-center justify-center w-7 h-7 text-sm rounded-full",
                        isCurrentDay && "bg-primary text-primary-foreground font-bold"
                    )}
                >
                    {format(date, "d")}
                </span>
            </div>
            <div className="space-y-0.5">
                {dayEvents.slice(0, 3).map((event) => (
                    <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.02 }}
                        onClick={(e) => {
                            e.stopPropagation();
                            onEventClick?.(event);
                        }}
                        className="text-xs px-1.5 py-0.5 rounded truncate cursor-pointer"
                        style={{
                            backgroundColor: `${event.color || EVENT_COLORS[0]}20`,
                            borderLeft: `3px solid ${event.color || EVENT_COLORS[0]}`,
                            color: event.color || EVENT_COLORS[0]
                        }}
                    >
                        {event.title}
                    </motion.div>
                ))}
                {dayEvents.length > 3 && (
                    <span className="text-xs text-muted-foreground px-1.5">
                        +{dayEvents.length - 3} sự kiện khác
                    </span>
                )}
            </div>
        </motion.div>
    );
}

// ============================================================================
// MONTH VIEW
// ============================================================================

interface MonthViewProps {
    date: Date;
    events: CalendarEvent[];
    weekStartsOn: 0 | 1;
    onDateClick?: (date: Date) => void;
    onEventClick?: (event: CalendarEvent) => void;
}

function MonthView({ date, events, weekStartsOn, onDateClick, onEventClick }: MonthViewProps) {
    const days = useMemo(() => getMonthDays(date, weekStartsOn), [date, weekStartsOn]);
    const weekdays = weekStartsOn === 1
        ? [...WEEKDAYS.slice(1), WEEKDAYS[0]]
        : WEEKDAYS;

    return (
        <div className="flex-1 flex flex-col">
            {/* Weekday headers */}
            <div className="grid grid-cols-7 border-b">
                {weekdays.map((day) => (
                    <div
                        key={day}
                        className="py-2 text-center text-sm font-medium text-muted-foreground border-r last:border-r-0"
                    >
                        {day}
                    </div>
                ))}
            </div>
            {/* Days grid */}
            <motion.div
                key={format(date, "yyyy-MM")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 grid grid-cols-7"
            >
                {days.map((day) => (
                    <DayCell
                        key={day.toISOString()}
                        date={day}
                        currentMonth={date}
                        events={events}
                        onClick={() => onDateClick?.(day)}
                        onEventClick={onEventClick}
                    />
                ))}
            </motion.div>
        </div>
    );
}

// ============================================================================
// WEEK VIEW
// ============================================================================

interface WeekViewProps {
    date: Date;
    events: CalendarEvent[];
    weekStartsOn: 0 | 1;
    onDateClick?: (date: Date) => void;
    onEventClick?: (event: CalendarEvent) => void;
}

function WeekView({ date, events, weekStartsOn, onDateClick, onEventClick }: WeekViewProps) {
    const weekStart = startOfWeek(date, { weekStartsOn });
    const days = eachDayOfInterval({
        start: weekStart,
        end: addDays(weekStart, 6)
    });

    return (
        <div className="flex-1 flex flex-col">
            {/* Day headers */}
            <div className="grid grid-cols-7 border-b">
                {days.map((day) => (
                    <div
                        key={day.toISOString()}
                        className={cn(
                            "py-3 text-center border-r last:border-r-0",
                            isToday(day) && "bg-primary/5"
                        )}
                    >
                        <div className="text-xs text-muted-foreground">{format(day, "EEEEEE", { locale: vi })}</div>
                        <div className={cn(
                            "mt-1 inline-flex items-center justify-center w-8 h-8 rounded-full text-lg font-semibold",
                            isToday(day) && "bg-primary text-primary-foreground"
                        )}>
                            {format(day, "d")}
                        </div>
                    </div>
                ))}
            </div>
            {/* Week grid */}
            <div className="flex-1 grid grid-cols-7">
                {days.map((day) => (
                    <DayCell
                        key={day.toISOString()}
                        date={day}
                        currentMonth={date}
                        events={events}
                        onClick={() => onDateClick?.(day)}
                        onEventClick={onEventClick}
                    />
                ))}
            </div>
        </div>
    );
}

// ============================================================================
// DAY VIEW
// ============================================================================

interface DayViewProps {
    date: Date;
    events: CalendarEvent[];
    onEventClick?: (event: CalendarEvent) => void;
}

function DayView({ date, events, onEventClick }: DayViewProps) {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const dayEvents = getEventsForDate(events, date);

    return (
        <div className="flex-1 flex flex-col overflow-auto">
            {/* Day header */}
            <div className="py-4 text-center border-b bg-muted/30">
                <div className="text-sm text-muted-foreground">{format(date, "EEEE", { locale: vi })}</div>
                <div className={cn(
                    "mt-1 inline-flex items-center justify-center w-12 h-12 rounded-full text-2xl font-bold",
                    isToday(date) && "bg-primary text-primary-foreground"
                )}>
                    {format(date, "d")}
                </div>
            </div>
            {/* Hours grid */}
            <div className="flex-1">
                {hours.map((hour) => {
                    const hourEvents = dayEvents.filter(e => {
                        const eventHour = e.start.getHours();
                        return eventHour === hour;
                    });

                    return (
                        <div key={hour} className="flex border-b min-h-[60px]">
                            <div className="w-16 py-2 px-2 text-xs text-muted-foreground text-right border-r">
                                {format(new Date().setHours(hour, 0), "HH:mm")}
                            </div>
                            <div className="flex-1 p-1">
                                {hourEvents.map(event => (
                                    <motion.div
                                        key={event.id}
                                        whileHover={{ scale: 1.01 }}
                                        onClick={() => onEventClick?.(event)}
                                        className="text-sm px-2 py-1 rounded cursor-pointer"
                                        style={{
                                            backgroundColor: `${event.color || EVENT_COLORS[0]}20`,
                                            borderLeft: `3px solid ${event.color || EVENT_COLORS[0]}`,
                                            color: event.color || EVENT_COLORS[0]
                                        }}
                                    >
                                        <div className="font-medium">{event.title}</div>
                                        <div className="text-xs opacity-70">
                                            {format(event.start, "HH:mm")} - {format(event.end, "HH:mm")}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// ============================================================================
// YEAR VIEW
// ============================================================================

interface YearViewProps {
    date: Date;
    events: CalendarEvent[];
    onMonthClick: (month: number) => void;
}

function YearView({ date, events, onMonthClick }: YearViewProps) {
    const year = date.getFullYear();

    return (
        <div className="flex-1 grid grid-cols-3 md:grid-cols-4 gap-4 p-4">
            {MONTHS.map((month, idx) => {
                const monthDate = new Date(year, idx, 1);
                const monthEvents = events.filter(e =>
                    e.start.getMonth() === idx && e.start.getFullYear() === year
                );

                return (
                    <motion.div
                        key={month}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => onMonthClick(idx)}
                        className="border rounded-lg p-3 cursor-pointer hover:border-primary transition-colors"
                    >
                        <div className="font-semibold text-sm mb-2">{month}</div>
                        <div className="text-2xl font-bold text-primary">
                            {monthEvents.length}
                        </div>
                        <div className="text-xs text-muted-foreground">sự kiện</div>
                    </motion.div>
                );
            })}
        </div>
    );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function EventCalendar({
    defaultDate = new Date(),
    date: controlledDate,
    events = [],
    defaultView = "month",
    view: controlledView,
    weekStartsOn = 0,
    showHeader = true,
    showViewToggle = true,
    showNewButton = true,
    showExportButton = true,
    className,
    onDateChange,
    onViewChange,
    onEventClick,
    onDateClick,
    onNewEvent,
    onExport,
}: EventCalendarProps) {
    const [internalDate, setInternalDate] = useState(defaultDate);
    const [internalView, setInternalView] = useState<CalendarView>(defaultView);

    const currentDate = controlledDate ?? internalDate;
    const currentView = controlledView ?? internalView;

    const handleDateChange = useCallback((newDate: Date) => {
        setInternalDate(newDate);
        onDateChange?.(newDate);
    }, [onDateChange]);

    const handleViewChange = useCallback((newView: CalendarView) => {
        setInternalView(newView);
        onViewChange?.(newView);
    }, [onViewChange]);

    const handlePrev = useCallback(() => {
        let newDate: Date;
        switch (currentView) {
            case "day":
                newDate = addDays(currentDate, -1);
                break;
            case "week":
                newDate = subWeeks(currentDate, 1);
                break;
            case "month":
                newDate = subMonths(currentDate, 1);
                break;
            case "year":
                newDate = subYears(currentDate, 1);
                break;
        }
        handleDateChange(newDate);
    }, [currentDate, currentView, handleDateChange]);

    const handleNext = useCallback(() => {
        let newDate: Date;
        switch (currentView) {
            case "day":
                newDate = addDays(currentDate, 1);
                break;
            case "week":
                newDate = addWeeks(currentDate, 1);
                break;
            case "month":
                newDate = addMonths(currentDate, 1);
                break;
            case "year":
                newDate = addYears(currentDate, 1);
                break;
        }
        handleDateChange(newDate);
    }, [currentDate, currentView, handleDateChange]);

    const handleToday = useCallback(() => {
        handleDateChange(new Date());
    }, [handleDateChange]);

    const handleMonthSelect = useCallback((month: number) => {
        const newDate = new Date(currentDate);
        newDate.setMonth(month);
        handleDateChange(newDate);
    }, [currentDate, handleDateChange]);

    const handleYearSelect = useCallback((year: number) => {
        const newDate = new Date(currentDate);
        newDate.setFullYear(year);
        handleDateChange(newDate);
    }, [currentDate, handleDateChange]);

    const handleYearViewMonthClick = useCallback((month: number) => {
        handleMonthSelect(month);
        handleViewChange("month");
    }, [handleMonthSelect, handleViewChange]);

    return (
        <div className={cn("flex flex-col w-full h-full bg-card border rounded-xl shadow-sm", className)}>
            {/* Header */}
            {showHeader && (
                <div className="border-b">
                    {/* Title bar with mac-style buttons */}
                    <div className="flex items-center p-3 border-b">
                        <div className="flex space-x-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-400" />
                            <div className="w-3 h-3 rounded-full bg-yellow-400" />
                            <div className="w-3 h-3 rounded-full bg-green-400" />
                        </div>
                        <div className="mx-auto text-lg font-semibold">Lịch Sự Kiện</div>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-2 p-2">
                        {/* Left: Month/Year selectors */}
                        <div className="flex items-center gap-1">
                            <Calendar className="h-5 w-5" />
                            <MonthSelector
                                currentMonth={currentDate.getMonth()}
                                onSelect={handleMonthSelect}
                            />
                            <YearSelector
                                currentYear={currentDate.getFullYear()}
                                onSelect={handleYearSelect}
                            />
                        </div>

                        {/* Right: Navigation & Actions */}
                        <div className="flex flex-wrap items-center gap-1">
                            {/* Navigation */}
                            <button
                                onClick={handlePrev}
                                className="inline-flex items-center justify-center h-8 w-8 rounded-md border shadow-xs hover:bg-accent transition-colors"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                                onClick={handleNext}
                                className="inline-flex items-center justify-center h-8 w-8 rounded-md border shadow-xs hover:bg-accent transition-colors"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </button>

                            {/* View Toggle */}
                            {showViewToggle && (
                                <ViewToggle view={currentView} onViewChange={handleViewChange} />
                            )}

                            {/* Today button */}
                            <button
                                onClick={handleToday}
                                className="inline-flex items-center justify-center h-8 px-3 text-sm font-medium rounded-md border shadow-xs hover:bg-accent transition-colors"
                            >
                                Hôm nay
                            </button>

                            {/* New Event */}
                            {showNewButton && (
                                <button
                                    onClick={onNewEvent}
                                    className="inline-flex items-center gap-1 h-8 px-3 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                                >
                                    <Plus className="h-4 w-4" />
                                    <span className="hidden sm:inline">Thêm mới</span>
                                </button>
                            )}

                            {/* Export */}
                            {showExportButton && (
                                <button
                                    onClick={onExport}
                                    className="inline-flex items-center gap-1 h-8 px-3 text-sm font-medium rounded-md border shadow-xs hover:bg-accent transition-colors"
                                >
                                    <Download className="h-4 w-4" />
                                    <span className="hidden sm:inline">Xuất file</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Calendar Body */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {currentView === "month" && (
                    <MonthView
                        date={currentDate}
                        events={events}
                        weekStartsOn={weekStartsOn}
                        onDateClick={onDateClick}
                        onEventClick={onEventClick}
                    />
                )}
                {currentView === "week" && (
                    <WeekView
                        date={currentDate}
                        events={events}
                        weekStartsOn={weekStartsOn}
                        onDateClick={onDateClick}
                        onEventClick={onEventClick}
                    />
                )}
                {currentView === "day" && (
                    <DayView
                        date={currentDate}
                        events={events}
                        onEventClick={onEventClick}
                    />
                )}
                {currentView === "year" && (
                    <YearView
                        date={currentDate}
                        events={events}
                        onMonthClick={handleYearViewMonthClick}
                    />
                )}
            </div>
        </div>
    );
}

export default EventCalendar;
