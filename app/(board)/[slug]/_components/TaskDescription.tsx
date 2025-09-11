"use client";

import { useState } from "react";
import { Copy, Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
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

import { ColumnWithTasks } from "@/schema/columns";

import { TaskDescriptionBox } from "./TaskDescriptionBox";

/* ---------------------- Mock Data ---------------------- */
const mockColumns = [
  { id: "1", title: "Todo" },
  { id: "2", title: "In Progress" },
  { id: "3", title: "Done" },
];

const mockTask = {
  title: "Markdown Demo Task",
  status: "Todo",
  dueDate: null as string | null,
  description: `# GitHub Markdown Example

- Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta deleniti molestiae mollitia quam, labore aperiam cum quibusdam quidem, minima at sequi suscipit laboriosam ipsa eligendi quo! Delectus fugiat numquam repellendus omnis veniam, possimus accusantium aliquid officia odit expedita! Natus sit libero unde dolor accusantium quibusdam voluptatum maxime minus eos soluta, eligendi dolores ipsum eveniet impedit voluptate ullam blanditiis quaerat ea illo necessitatibus nam eius. Aspernatur officia dolores non aut ad a, magnam quidem nemo mollitia et. Vitae natus voluptatum, voluptatibus blanditiis delectus soluta accusamus ratione quam explicabo rerum cupiditate tempore illum veritatis ipsam repellendus tenetur distinctio omnis placeat unde ea voluptas suscipit architecto at corporis. Debitis veniam maxime corporis harum. Omnis, nihil corporis sapiente cupiditate quasi corrupti quas et optio commodi placeat repellat quod ipsum veniam esse. Quidem dolorum, natus dicta consequuntur voluptatem fuga ab ipsum quos, illum sunt ducimus maxime tempora iusto molestiae amet non vel pariatur ipsam cumque. Quos, est nobis? Eaque dolores itaque quam consectetur. Autem veritatis magni laudantium? Maxime necessitatibus provident molestias repellendus praesentium quo delectus eos? Veritatis quibusdam repellat cumque placeat sequi laborum ex doloribus neque, assumenda in reiciendis amet minus numquam dicta at voluptate voluptates sapiente nisi illum ipsum molestias recusandae. Incidunt, deleniti eos.
- Item 2
- Item 3

1. First
2. Second
3. Third

- [x] Completed task
- [ ] Incomplete task

Line breaks  
work here!

| Table | Example |
|-------|--------|
| ![Alt text](/logo.svg)| ![OpenAI Logo](https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg) |
| Row 2 | Data 2 |

![Alt text](/logo.svg)
![OpenAI Logo](https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg)


\`\`\`js
console.log("Code block!");
\`\`\`
`,
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString();
}

/* ---------------------- Main Component ---------------------- */

export function TaskDescriptionSheet({
  open,
  setIsOpen,
  tasks,
}: {
  open: boolean;
  setIsOpen: (open: boolean) => void;
  tasks: ColumnWithTasks;
}) {
  const [task, setTask] = useState(mockTask);
  const [editingTitle, setEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(task.title);

  const handleTitleSave = () => {
    setTask({ ...task, title: tempTitle });
    setEditingTitle(false);
  };

  const handleDeleteTask = () => {
    setIsOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-5xl">
        <SheetHeader>
          <SheetTitle className="text-xl font-bold">Task Details </SheetTitle>
        </SheetHeader>

        {/* Scrollable content */}
        <div className="p-4 space-y-6 overflow-y-auto max-h-[90vh]">
          {/* --- Title --- */}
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

          {/* --- Status --- */}
          <div>
            <label className="text-sm font-medium block mb-1">Status</label>
            <Select
              value={task.status}
              onValueChange={(v) => setTask({ ...task, status: v })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {mockColumns.map((c) => (
                  <SelectItem key={c.id} value={c.title}>
                    {c.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* --- Due Date --- */}
          <div>
            <label className="text-sm font-medium block mb-1">Due Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start">
                  {task.dueDate ? formatDate(task.dueDate) : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={task.dueDate ? new Date(task.dueDate) : undefined}
                  onSelect={(d) =>
                    setTask({ ...task, dueDate: d ? d.toISOString() : null })
                  }
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* --- Description --- */}
          <TaskDescriptionBox
            value={tasks.description}
            onChange={(v) => setTask({ ...task, description: v })}
          />

          <Separator />

          {/* --- Footer --- */}
          <div className="p-4 border-t flex gap-2">
            <Button variant="outline" className="flex-1">
              <Copy className="h-4 w-4 mr-2" /> Mock Action
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="flex-1">
                  <Trash2 className="h-4 w-4 mr-2" /> Delete Task
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete
                    the task.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDeleteTask}>
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
