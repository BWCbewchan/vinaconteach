"use client";

import { cn } from "@/lib/utils";
import { ChevronRight, Folder, FolderOpen, FileText, MoreHorizontal } from "lucide-react";
import * as React from "react";

// ============================================================================
// TYPES
// ============================================================================

export interface TreeNode {
  /** Unique identifier */
  id: string;
  /** Node label */
  label: string;
  /** Node icon */
  icon?: React.ReactNode;
  /** Children nodes */
  children?: TreeNode[];
  /** Is expanded */
  expanded?: boolean;
  /** Is selected */
  selected?: boolean;
  /** Is disabled */
  disabled?: boolean;
  /** Custom data */
  data?: any;
  /** Node type */
  type?: "folder" | "file";
  /** Node path */
  path?: string;
}

export interface TreeViewProps {
  /** Tree nodes */
  nodes: TreeNode[];
  /** Custom class */
  className?: string;
  /** On node click */
  onNodeClick?: (node: TreeNode) => void;
  /** On node expand/collapse */
  onNodeToggle?: (node: TreeNode, expanded: boolean) => void;
  /** On node right-click */
  onNodeContextMenu?: (node: TreeNode, event: React.MouseEvent) => void;
  /** Show icons */
  showIcons?: boolean;
  /** Show expand/collapse icons */
  showExpandIcons?: boolean;
  /** Expand all by default */
  defaultExpanded?: boolean;
  /** Selection mode */
  selectionMode?: "none" | "single" | "multiple";
  /** Selected node IDs */
  selectedNodes?: string[];
  /** Set selected nodes */
  setSelectedNodes?: (ids: string[]) => void;
}

// ============================================================================
// TREE VIEW ITEM COMPONENT
// ============================================================================

interface TreeViewItemProps {
  node: TreeNode;
  level: number;
  onNodeClick?: (node: TreeNode) => void;
  onNodeToggle?: (node: TreeNode, expanded: boolean) => void;
  onNodeContextMenu?: (node: TreeNode, event: React.MouseEvent) => void;
  showIcons?: boolean;
  showExpandIcons?: boolean;
  defaultExpanded?: boolean;
  selectionMode?: "none" | "single" | "multiple";
  selectedNodes?: string[];
  setSelectedNodes?: (ids: string[]) => void;
}

const TreeViewItem: React.FC<TreeViewItemProps> = ({
  node,
  level,
  onNodeClick,
  onNodeToggle,
  onNodeContextMenu,
  showIcons = true,
  showExpandIcons = true,
  defaultExpanded = false,
  selectionMode = "single",
  selectedNodes = [],
  setSelectedNodes,
}) => {
  const [isExpanded, setIsExpanded] = React.useState(node.expanded ?? defaultExpanded);
  const hasChildren = node.children && node.children.length > 0;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    onNodeToggle?.(node, newExpanded);
  };

  const handleClick = () => {
    if (selectionMode !== "none") {
      if (selectionMode === "single") {
        setSelectedNodes?.([node.id]);
      } else if (selectionMode === "multiple") {
        if (selectedNodes.includes(node.id)) {
          setSelectedNodes?.(selectedNodes.filter(id => id !== node.id));
        } else {
          setSelectedNodes?.([...selectedNodes, node.id]);
        }
      }
    }
    onNodeClick?.(node);
  };

  const isSelected = selectedNodes.includes(node.id);
  const isFolder = node.type === "folder" || hasChildren;
  const isFile = node.type === "file" && !hasChildren;

  return (
    <div>
      <div
        className={cn(
          "flex items-center py-1 px-2 rounded hover:bg-gray-100 cursor-pointer transition-colors",
          isSelected && "bg-blue-100 text-blue-800",
          node.disabled && "opacity-50 cursor-not-allowed"
        )}
        style={{ paddingLeft: `${level * 20 + 8}px` }}
        onClick={handleClick}
        onContextMenu={(e) => onNodeContextMenu?.(node, e)}
      >
        {hasChildren && showExpandIcons && (
          <button
            className={cn(
              "mr-1 p-1 rounded hover:bg-gray-200 transition-transform",
              isExpanded && "rotate-90"
            )}
            onClick={handleToggle}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
        
        {!hasChildren && showExpandIcons && (
          <div className="w-6 mr-1" /> // Spacer for alignment
        )}
        
        {showIcons && (
          <div className="mr-2">
            {isFolder ? (
              isExpanded ? (
                <FolderOpen className="w-4 h-4 text-blue-500" />
              ) : (
                <Folder className="w-4 h-4 text-blue-500" />
              )
            ) : isFile ? (
              <FileText className="w-4 h-4 text-gray-500" />
            ) : (
              node.icon || <div className="w-4 h-4" />
            )}
          </div>
        )}
        
        <span className="flex-1 truncate text-sm">{node.label}</span>
        
        <button className="ml-2 p-1 rounded hover:bg-gray-200 opacity-0 group-hover:opacity-100">
          <MoreHorizontal className="w-4 h-4 text-gray-500" />
        </button>
      </div>
      
      {isExpanded && hasChildren && (
        <div>
          {node.children?.map((child) => (
            <TreeViewItem
              key={child.id}
              node={child}
              level={level + 1}
              onNodeClick={onNodeClick}
              onNodeToggle={onNodeToggle}
              onNodeContextMenu={onNodeContextMenu}
              showIcons={showIcons}
              showExpandIcons={showExpandIcons}
              defaultExpanded={defaultExpanded}
              selectionMode={selectionMode}
              selectedNodes={selectedNodes}
              setSelectedNodes={setSelectedNodes}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// TREE VIEW COMPONENT
// ============================================================================

export function TreeView({
  nodes,
  className,
  onNodeClick,
  onNodeToggle,
  onNodeContextMenu,
  showIcons = true,
  showExpandIcons = true,
  defaultExpanded = false,
  selectionMode = "single",
  selectedNodes = [],
  setSelectedNodes,
}: TreeViewProps) {
  const [internalSelectedNodes, setInternalSelectedNodes] = React.useState<string[]>(selectedNodes);

  // Sync external selectedNodes with internal state
  React.useEffect(() => {
    if (selectedNodes) {
      setInternalSelectedNodes(selectedNodes);
    }
  }, [selectedNodes]);

  const handleSetSelectedNodes = (ids: string[]) => {
    setInternalSelectedNodes(ids);
    setSelectedNodes?.(ids);
  };

  return (
    <div className={cn("bg-white border rounded-lg overflow-hidden", className)}>
      <div className="divide-y divide-gray-100">
        {nodes.map((node) => (
          <TreeViewItem
            key={node.id}
            node={node}
            level={0}
            onNodeClick={onNodeClick}
            onNodeToggle={onNodeToggle}
            onNodeContextMenu={onNodeContextMenu}
            showIcons={showIcons}
            showExpandIcons={showExpandIcons}
            defaultExpanded={defaultExpanded}
            selectionMode={selectionMode}
            selectedNodes={internalSelectedNodes}
            setSelectedNodes={handleSetSelectedNodes}
          />
        ))}
      </div>
    </div>
  );
}

export default TreeView;