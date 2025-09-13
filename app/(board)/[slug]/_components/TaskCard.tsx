"use client";

import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
// import { TaskCardDescription } from "./TaskCardDescription";
import { TaskDescriptionSheet } from "./TaskDescription";
import { useState } from "react";
import { Task } from "@/schema/task";
import { TUser } from "@/schema/user";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Column, ColumnWithTasks } from "@/schema/columns";
import { Id } from "@/convex/_generated/dataModel";
import { formatDate } from "@/lib/utils";

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high":
      return "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800";
    case "medium":
      return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800";
    case "low":
      return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
};

export default function SortableTask({
  task,
  projectId,
  allColumns,
}: {
  task: Task;
  projectId?: string;
  allColumns?: Column[];
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "task",
      task,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const [open, setIsOpen] = useState(false);

  const onClickTaskHandler = (data: Task) => {
    setIsOpen(true);
  };

  return (
    <>
      <TaskDescriptionSheet
        open={open}
        setIsOpen={setIsOpen}
        task={task as Task}
        allColumns={allColumns as Column[]}
      />

      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className="p-4 bg-card cursor-pointer rounded shadow-sm hover:shadow-sm transition-all duration-300 border border-border group w-full max-w-[18rem]"
        onClick={() => onClickTaskHandler(task)}
      >
        <div className="flex items-start justify-between mb-3">
          <h4 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
            {task.title}
          </h4>
          <Badge
            variant="outline"
            className={`${getPriorityColor(task.priority)} text-xs font-medium`}
          >
            {task.priority}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground mb-4 overflow-hidden line-clamp-2">
          {task.description.replace(/\n/g, " ")}
        </p>

        <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3 text-primary" />
            {formatDate(task?.created_at?.toString())}
          </div>
          <div className="flex -space-x-2">
            {task?.assignee?.map((assignee: TUser, i: number) => (
              <Avatar
                key={i}
                className="h-7 w-7 border-2 border-background ring-2 ring-primary/20"
              >
                <AvatarImage src={assignee.imageUrl ?? "/placeholder.svg"} />
                <AvatarFallback>
                  {assignee.name
                    .split(" ")
                    .map((n: string) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
