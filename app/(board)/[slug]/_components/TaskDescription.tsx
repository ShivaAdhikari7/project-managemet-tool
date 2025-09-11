"use client";

import { useState } from "react";
import { Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";

import { TaskDescriptionBox } from "./TaskDescriptionBox";
import { Task } from "@/schema/task";
import { ColumnWithTasks } from "@/schema/columns";

const mockColumns = [
  { id: "1", title: "Todo" },
  { id: "2", title: "In Progress" },
  { id: "3", title: "Done" },
];

function formatDate(date: string) {
  return new Date(date).toLocaleDateString();
}

export function TaskDescriptionSheet({
  open,
  setIsOpen,
  task,
  projectId,
}: {
  open: boolean;
  setIsOpen: (open: boolean) => void;
  task: Task;
  projectId: string;
}) {
  const [editingTitle, setEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(task.title);

  const columns = useQuery(api.columns.getAllColumns, {
    project_id: projectId,
  });
  console.log("columns", columns);
  console.log("Tasks", task);

  const handleTitleSave = () => {
    setEditingTitle(false);
  };

  const handleDeleteTask = () => {
    setIsOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-xl">
        <SheetHeader>
          <SheetTitle className="text-xl font-bold">Task Details </SheetTitle>
        </SheetHeader>

        <div className="p-4 space-y-6 overflow-y-auto max-h-[90vh]">
          <div className="flex justify-between items-start">
            {editingTitle ? (
              <Input
                autoFocus
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={(e) => e.key === "Enter" && handleTitleSave()}
                className="text-lg font-medium"
              />
            ) : (
              <>
                <span className="text-lg font-semibold">{task.title}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setEditingTitle(true)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Status</label>
            <Select value={task.column_id} onValueChange={() => {}}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {columns?.map((c) => (
                  <SelectItem key={c._id} value={c._id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium block mb-1">Due Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start">
                  {task.end_date ? formatDate(task.end_date) : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={task.end_date ? new Date(task.end_date) : undefined}
                  onSelect={(d) => {}}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <TaskDescriptionBox value={task.description} onChange={() => {}} />

          <Separator />

          <div className="p-4 border-t flex gap-2">
            <Button variant="destructive" className="flex-1">
              <Trash2 className="h-4 w-4 mr-2" /> Delete Task
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
