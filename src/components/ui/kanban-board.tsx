"use client";

import { cn } from "@/lib/utils";
import { Plus, MoreHorizontal, Calendar, User } from "lucide-react";
import * as React from "react";

// ============================================================================
// TYPES
// ============================================================================

export interface KanbanTask {
  id: string;
  title: string;
  description?: string;
  assignee?: string;
  dueDate?: string;
  priority?: "low" | "medium" | "high";
  tags?: string[];
  status: string; // References the column id
}

export interface KanbanColumn {
  id: string;
  title: string;
  taskIds: string[];
  description?: string;
  count?: number;
}

export interface KanbanBoardProps {
  /** Columns of the board */
  columns: KanbanColumn[];
  /** Tasks in the board */
  tasks: KanbanTask[];
  /** Custom class */
  className?: string;
  /** On task move handler */
  onTaskMove?: (taskId: string, fromColumnId: string, toColumnId: string) => void;
  /** On task click handler */
  onTaskClick?: (task: KanbanTask) => void;
  /** On column click handler */
  onColumnClick?: (column: KanbanColumn) => void;
  /** Allow drag and drop */
  draggable?: boolean;
  /** Show task counts */
  showTaskCounts?: boolean;
  /** Show priority indicators */
  showPriority?: boolean;
  /** Add new task callback */
  onAddTask?: (columnId: string) => void;
}

// ============================================================================
// KANBAN BOARD COMPONENT
// ============================================================================

export function KanbanBoard({
  columns,
  tasks,
  className,
  onTaskMove,
  onTaskClick,
  onColumnClick,
  draggable = true,
  showTaskCounts = true,
  showPriority = true,
  onAddTask,
}: KanbanBoardProps) {
  const [draggedTask, setDraggedTask] = React.useState<string | null>(null);
  const [hoveredColumn, setHoveredColumn] = React.useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    if (!draggable) return;
    e.dataTransfer.setData("taskId", taskId);
    setDraggedTask(taskId);
  };

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    if (!draggable) return;
    e.preventDefault();
    setHoveredColumn(columnId);
  };

  const handleDragLeave = () => {
    setHoveredColumn(null);
  };

  const handleDrop = (e: React.DragEvent, toColumnId: string) => {
    if (!draggable) return;
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    const fromColumn = columns.find(col => col.taskIds.includes(taskId));
    
    if (fromColumn && fromColumn.id !== toColumnId) {
      onTaskMove?.(taskId, fromColumn.id, toColumnId);
    }
    
    setDraggedTask(null);
    setHoveredColumn(null);
  };

  const getTasksForColumn = (columnId: string) => {
    return tasks.filter(task => task.status === columnId);
  };

  const priorityColors = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };

  return (
    <div className={cn("flex gap-4 overflow-x-auto pb-4", className)}>
      {columns.map((column) => {
        const columnTasks = getTasksForColumn(column.id);
        const isDraggingOver = hoveredColumn === column.id;
        
        return (
          <div
            key={column.id}
            className={cn(
              "flex-shrink-0 w-72 bg-gray-50 rounded-lg",
              isDraggingOver && "ring-2 ring-blue-500 ring-offset-2"
            )}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            {/* Column Header */}
            <div
              className={cn(
                "flex items-center justify-between p-3 border-b border-gray-200 cursor-pointer",
                onColumnClick ? "hover:bg-gray-100" : ""
              )}
              onClick={() => onColumnClick?.(column)}
            >
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">{column.title}</h3>
                {showTaskCounts && (
                  <span className="text-xs bg-gray-200 text-gray-700 rounded-full px-2 py-0.5 min-w-[20px] text-center">
                    {columnTasks.length}
                  </span>
                )}
              </div>
              <button
                className="p-1 rounded hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddTask?.(column.id);
                }}
              >
                <Plus className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Column Content */}
            <div className="p-2 min-h-[200px]">
              {columnTasks.map((task) => (
                <div
                  key={task.id}
                  draggable={draggable}
                  onDragStart={(e) => handleDragStart(e, task.id)}
                  className={cn(
                    "bg-white rounded-lg shadow-sm border border-gray-200 p-3 mb-2 cursor-pointer hover:shadow-md transition-shadow",
                    onTaskClick ? "hover:bg-gray-50" : "",
                    draggedTask === task.id ? "opacity-50" : ""
                  )}
                  onClick={() => onTaskClick?.(task)}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
                    <button className="p-1 rounded hover:bg-gray-100">
                      <MoreHorizontal className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  
                  {task.description && (
                    <p className="text-xs text-gray-600 mt-1">{task.description}</p>
                  )}
                  
                  <div className="flex items-center gap-2 mt-2">
                    {showPriority && task.priority && (
                      <span className={cn("text-xs px-2 py-0.5 rounded-full", priorityColors[task.priority])}>
                        {task.priority}
                      </span>
                    )}
                    
                    {task.dueDate && (
                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="w-3 h-3 mr-1" />
                        {task.dueDate}
                      </div>
                    )}
                  </div>
                  
                  {task.assignee && (
                    <div className="flex items-center mt-2">
                      <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">
                          {task.assignee.charAt(0)}
                        </div>
                      </div>
                      <span className="text-xs text-gray-600 ml-2">{task.assignee}</span>
                    </div>
                  )}
                  
                  {task.tags && task.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {task.tags.slice(0, 2).map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="text-xs bg-gray-100 text-gray-700 rounded px-1.5 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                      {task.tags.length > 2 && (
                        <span className="text-xs text-gray-500">+{task.tags.length - 2}</span>
                      )}
                    </div>
                  )}
                </div>
              ))}
              
              {columnTasks.length === 0 && (
                <div className="text-center py-8 text-gray-500 text-sm">
                  No tasks
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default KanbanBoard;