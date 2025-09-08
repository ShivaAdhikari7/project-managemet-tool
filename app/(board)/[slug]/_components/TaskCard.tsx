"use client";

import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { TaskCardDescription } from "./TaskCardDescription";
import { useState } from "react";
import { Task } from "@/schema/task";
import { TUser } from "@/schema/user";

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

export default function TaskCard({ task }: { task: Task }) {
  const [open, setOpen] = useState(false);
  const onClickTaskHandler = (data: Task) => {
    setOpen(!open);
  };
  return (
    <div
      className="p-4 bg-card cursor-pointer rounded shadow-sm hover:shadow-sm transition-all duration-300 border border-border group"
      onClick={() => onClickTaskHandler(task)}
    >
      <TaskCardDescription
        open={open}
        onOpenChange={() => onClickTaskHandler}
      />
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

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {task.description}
      </p>

      <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-3">
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3 text-primary" />
          {task.created_at}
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
  );
}
