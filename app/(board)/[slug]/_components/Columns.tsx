"use client";

import { Plus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import TaskCard from "./TaskCard";

const MOCK_TASKS = [
  {
    id: "1",
    title: "Set up CI/CD",
    description:
      "Configure GitHub Actions for automated testing and deployment.",
    priority: "high",
    createdAt: "2025-09-01",
    avatars: [
      { name: "Alice Johnson", avatar: "/diverse-woman-portrait.png" },
      { name: "Bob Smith", avatar: "/thoughtful-man.png" },
    ],
  },

  {
    id: "2",
    title: "Fix Login Bug",
    description: "Resolve issue where login fails on Safari browser.",
    priority: "critical",
    createdAt: "2025-08-30",
    avatars: [{ name: "Carol Davis" }],
  },
];

export default function Column() {
  return (
    <div className="shrink-0 w-90 flex flex-col rounded-md ">
      <div className="p-4 flex justify-between items-center border-b border-border rounded-t-2xl">
        <h3 className="font-bold text-card-foreground text-lg flex items-center gap-2">
          To Do
          <span className="ml-1 text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
            {MOCK_TASKS.length}
          </span>
        </h3>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="text-red-600 dark:text-red-400">
              Delete Column
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <ScrollArea className="flex-1 p-6 ">
        <div className="flex flex-col gap-7 h-[70vh]">
          {MOCK_TASKS.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </ScrollArea>

      <div className="p-3 border-t border-border cursor-pointer hover:text-primary hover:bg-primary/10 rounded">
        <Button
          variant="ghost"
          className="cursor-pointer w-full justify-center gap-2 text-muted-foreground hover:bg-transparent"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>
    </div>
  );
}
