"use client";
import { useState, useRef, useEffect } from "react";
import { Plus, MoreHorizontal, Check, X } from "lucide-react";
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
import TaskCard from "../TaskCard";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import { Id } from "@/convex/_generated/dataModel";
import { AddTaskModal } from "../Tasks/AddTaskModal";
import { Task } from "@/schema/task";

interface ColumnProps {
  name: string;
  columnId: string;
  userId?: string;
}

export default function Column({ name, columnId, userId }: ColumnProps) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(name);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const updateColumnMutation = useMutation(api.columns.updateColumn);

  const allTasks = useQuery(api.tasks.getAllColumnsTask, {
    column_id: columnId as Id<"tasks">,
  });

  console.log("All tasks", allTasks);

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
        columnId: columnId as Id<"columns">,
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
        column_id={columnId}
        open={isAddTaskModalOpen}
        setIsOpen={setIsAddTaskModalOpen}
      />
      <DeleteColumnModal
        open={isDeleteModalOpen}
        setIsOpen={setIsDeleteModalOpen}
        name={name}
        columnId={columnId}
      />
      <div className="shrink-0 w-90 flex flex-col rounded-md h-[80vh] shadow-lg">
        <div className="p-4 flex justify-between items-center border-b border-border rounded-t-2xl">
          <div className="flex items-center gap-2 flex-1">
            {isEditing ? (
              <div className="flex items-center gap-2 flex-1">
                <Input
                  ref={inputRef}
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="font-bold text-lg h-8 px-2"
                  disabled={isUpdating}
                />
                <div className="flex items-center gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleSaveEdit}
                    disabled={isUpdating}
                    className="h-6 w-6 p-0 hover:bg-green-100 dark:hover:bg-green-900"
                  >
                    <Check className="h-3 w-3 text-green-600" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleCancelEdit}
                    disabled={isUpdating}
                    className="h-6 w-6 p-0 hover:bg-red-100 dark:hover:bg-red-900"
                  >
                    <X className="h-3 w-3 text-red-600" />
                  </Button>
                </div>
              </div>
            ) : (
              <h3
                className="font-bold text-card-foreground text-lg flex items-center gap-2 cursor-pointer hover:text-primary transition-colors rounded px-1 hover:bg-muted/50"
                onClick={handleStartEdit}
                title="Click to edit column name"
              >
                {name}
                <span className="ml-1 text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                  {allTasks?.length}
                </span>
              </h3>
            )}
          </div>

          {!isEditing && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleStartEdit}>
                  Edit Column
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-red-600 dark:text-red-400"
                  onClick={() => setIsDeleteModalOpen(true)}
                >
                  Delete Column
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {allTasks && (
          <ScrollArea className="flex-1 p-6 ">
            <div className="flex flex-col gap-7 h-[70vh]">
              {allTasks?.map((task) => (
                <TaskCard key={task.id} task={task as Task} />
              ))}
            </div>
          </ScrollArea>
        )}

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
