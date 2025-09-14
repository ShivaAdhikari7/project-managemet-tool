"use client";
import { useState, useRef, useEffect, useMemo } from "react";
import { Plus, MoreHorizontal, Check, X, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DeleteColumnModal } from "./DeleteColumnModal";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import { Id } from "@/convex/_generated/dataModel";
import { AddTaskModal } from "../tasks/AddTaskModal";
import { Task } from "@/schema/task";
import { Column, ColumnWithTasks } from "@/schema/columns";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useDroppable } from "@dnd-kit/core";
import SortableTask from "../tasks/TaskCard";

interface ColumnProps {
  name: string;
  columns: ColumnWithTasks;
  userId?: string;
  projectId?: string;
  allColumns?: Column[];
  searchQuery?: string;
  filteredTasks?: Task[];
}

export default function DroppableColumn({
  name,
  columns,
  userId,
  projectId,
  allColumns,
  searchQuery,
  filteredTasks,
}: ColumnProps) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(name);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const updateColumnMutation = useMutation(api.columns.updateColumn);

  // const filteredTasks = useMemo(() => {
  //   if (!columns.tasks) return;

  //   if (!searchQuery) return columns.tasks;

  //   const query = searchQuery.toLowerCase();

  //   return columns.tasks.filter(
  //     (task) =>
  //       task.title.toLowerCase().includes(query) ||
  //       task.description.toLowerCase().includes(query)
  //   );
  // }, [columns.tasks, searchQuery]);

  const getTasksToShow = (): Task[] => {
    let tasksToShow: Task[] = [];

    if (filteredTasks && filteredTasks.length > 0) {
      tasksToShow = filteredTasks.filter(
        (task) => task.column_id === columns.id
      );
    } else {
      tasksToShow = columns.tasks || [];
    }
    if (searchQuery) {
      tasksToShow = tasksToShow.filter(
        (task: Task) =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return tasksToShow;
  };

  const tasksToDisplay = getTasksToShow();
  // Sortable for column reordering
  const {
    attributes: columnAttributes,
    listeners: columnListeners,
    setNodeRef: setColumnNodeRef,
    transform: columnTransform,
    transition: columnTransition,
    isDragging: isColumnDragging,
  } = useSortable({
    id: columns.id,
    data: {
      type: "column",
      column: columns,
    },
  });

  // Droppable for task dropping
  const { setNodeRef: setDroppableNodeRef, isOver } = useDroppable({
    id: columns.id,
    data: {
      type: "column",
      accepts: ["task"],
    },
  });

  const columnStyle = {
    transform: CSS.Transform.toString(columnTransform),
    transition: columnTransition,
    opacity: isColumnDragging ? 0.5 : 1,
  };

  const onAddTaskHandler = () => {
    setIsAddTaskModalOpen(true);
  };

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    setEditedName(name);
  }, [name]);

  const handleStartEdit = () => {
    setIsEditing(true);
    setEditedName(name);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedName(name);
  };

  const handleSaveEdit = async () => {
    if (!editedName.trim()) {
      toast.error("Column name cannot be empty");
      return;
    }

    if (editedName.trim() === name) {
      setIsEditing(false);
      return;
    }

    setIsUpdating(true);
    try {
      await updateColumnMutation({
        columnId: columns.id as Id<"columns">,
        name: editedName.trim(),
        updated_by: userId || "anonymous",
      });

      setIsEditing(false);
      toast.success("Column name updated successfully");
    } catch (error) {
      console.error("Failed to update column:", error);
      toast.error("Failed to update column name. Please try again.");
      setEditedName(name);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSaveEdit();
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  return (
    <>
      <AddTaskModal
        column_id={columns.id}
        open={isAddTaskModalOpen}
        setIsOpen={setIsAddTaskModalOpen}
      />
      <DeleteColumnModal
        open={isDeleteModalOpen}
        setIsOpen={setIsDeleteModalOpen}
        name={name}
        columnId={columns.id}
      />

      <div
        ref={(node) => {
          setColumnNodeRef(node);
          setDroppableNodeRef(node);
        }}
        style={columnStyle}
        className={`shrink-0 w-80 flex flex-col rounded-xl h-[80vh] shadow-md border border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-200 ${
          isOver ? "ring-2 ring-blue-400 bg-blue-50/50 dark:bg-blue-900/20" : ""
        } ${isColumnDragging ? "rotate-3 shadow-xl" : ""}`}
      >
        <div className="p-4 flex justify-between items-center border-b border-border/50 rounded-t-xl bg-card/80">
          <div className="flex items-center gap-2 flex-1">
            <button
              {...columnAttributes}
              {...columnListeners}
              className="cursor-grab active:cursor-grabbing p-1 hover:bg-muted rounded transition-colors"
              title="Drag to reorder column"
            >
              <GripVertical className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
            </button>

            {isEditing ? (
              <div className="flex items-center gap-2 flex-1">
                <Input
                  ref={inputRef}
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="font-bold text-lg h-8 px-2 border-primary/50 focus:border-primary"
                  disabled={isUpdating}
                />
                <div className="flex items-center gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleSaveEdit}
                    disabled={isUpdating}
                    className="h-6 w-6 p-0 hover:bg-green-100 dark:hover:bg-green-900/50"
                  >
                    <Check className="h-3 w-3 text-green-600" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleCancelEdit}
                    disabled={isUpdating}
                    className="h-6 w-6 p-0 hover:bg-red-100 dark:hover:bg-red-900/50"
                  >
                    <X className="h-3 w-3 text-red-600" />
                  </Button>
                </div>
              </div>
            ) : (
              <h3
                className="font-bold text-card-foreground text-lg flex items-center gap-2 cursor-pointer hover:text-primary transition-colors rounded px-2 py-1 hover:bg-muted/50"
                onClick={handleStartEdit}
                title="Click to edit column name"
              >
                {name}
                <span className="ml-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium border border-primary/20">
                  {tasksToDisplay.length}
                </span>
              </h3>
            )}
          </div>

          {!isEditing && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 hover:bg-muted"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={handleStartEdit} className="gap-2">
                  Edit Column
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-red-600 dark:text-red-400 gap-2"
                  onClick={() => setIsDeleteModalOpen(true)}
                >
                  Delete Column
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        <div className="flex-1 overflow-hidden">
          <SortableContext
            items={tasksToDisplay.map((task) => task.id)}
            strategy={verticalListSortingStrategy}
          >
            <ScrollArea className="h-full">
              <div className="p-4 space-y-3">
                {tasksToDisplay.map((task) => (
                  <SortableTask
                    key={task.id}
                    task={task as Task}
                    projectId={projectId}
                    allColumns={allColumns}
                    searchQuery={searchQuery}
                  />
                ))}
              </div>
            </ScrollArea>
          </SortableContext>
        </div>

        <div className="p-3 border-t border-border cursor-pointer hover:text-primary hover:bg-primary/10 rounded">
          <Button
            onClick={onAddTaskHandler}
            variant="ghost"
            className="cursor-pointer w-full justify-center gap-2 text-muted-foreground hover:bg-transparent"
          >
            <Plus className="h-4 w-4" />
            Add Task
          </Button>
        </div>
      </div>
    </>
  );
}
