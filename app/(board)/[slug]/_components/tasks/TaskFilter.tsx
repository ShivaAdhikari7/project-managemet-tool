"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

import { Column } from "@/schema/columns";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { FormSelect } from "@/components/shared/form/FormSelect";
import { FormDatePicker } from "@/components/shared/form/FormDatePicker";
import { FormMultiSelect } from "@/components/shared/form/FormMultiSelect";

export interface FilterValues {
  assignee: string[];
  start_date: string;
  end_date: string;
  priority?: "low" | "medium" | "high" | "";
  column_id?: string;
}

interface TaskFilterProps {
  open: boolean;
  setIsOpen: (open: boolean) => void;
  allColumns?: Column[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onFilteredTasks?: (tasks: any) => void;
}
export function TaskFilter({
  open,
  setIsOpen,
  allColumns,
  onFilteredTasks,
}: TaskFilterProps) {
  const allUsers = useQuery(api.users.getAllUsers);

  const [filters, setFilters] = useState<FilterValues | null>(null);

  const appliedFilteredTasks = useQuery(
    api.tasks.getFilteredTasks,
    filters ?? "skip"
  );

  const userOptions = allUsers?.map((user) => ({
    value: user.id,
    label: user.name ?? "Unknown User",
  }));

  const priorityOptions = [
    { value: "high", label: "P1" },
    { value: "medium", label: "P2" },
    { value: "low", label: "P3" },
  ];

  const columnOptions = allColumns?.map((column) => ({
    value: column.id,
    label: column.name,
  }));

  const form = useForm<FilterValues>({
    defaultValues: {
      assignee: [],
      start_date: "",
      end_date: "",
      priority: "",
      column_id: "",
    },
  });

  useEffect(() => {
    if (appliedFilteredTasks && onFilteredTasks) {
      onFilteredTasks(appliedFilteredTasks);
    }
  }, [appliedFilteredTasks, onFilteredTasks]);

  async function onSubmit(values: FilterValues) {
    const cleaned: FilterValues = {
      ...values,
      priority: values.priority || undefined,
      column_id: values.column_id || undefined,
    };

    setFilters(cleaned);
    setIsOpen(false);
    toast.success("Filters applied successfully");
  }

  function clearFilterHandler() {
    form.reset({
      assignee: [],
      start_date: "",
      end_date: "",
      priority: "",
      column_id: "",
    });
    setFilters(null);
    if (onFilteredTasks) {
      onFilteredTasks([]);
    }
    setIsOpen(false);
    toast.success("Filters cleared");
  }

  return (
    <Sheet open={open} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-xl flex flex-col">
        <SheetHeader>
          <SheetTitle className="text-xl font-bold">Filter Tasks</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col flex-1"
          >
            <ScrollArea className="h-[83vh] p-4">
              <div className="space-y-6 pb-20 px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormSelect
                    control={form.control}
                    name="priority"
                    label="Priority"
                    options={priorityOptions}
                    placeholder="Select priority"
                  />

                  {columnOptions && (
                    <FormSelect
                      control={form.control}
                      name="column_id"
                      label="Column"
                      options={columnOptions}
                      placeholder="Select column"
                    />
                  )}

                  <FormDatePicker
                    control={form.control}
                    name="start_date"
                    label="Start Date (From)"
                    placeholder="Select start date"
                  />

                  <FormDatePicker
                    control={form.control}
                    name="end_date"
                    label="End Date (To)"
                    placeholder="Select end date"
                  />
                </div>

                {userOptions && (
                  <FormMultiSelect
                    control={form.control}
                    name="assignee"
                    label="Assigned To"
                    placeholder="Select team members"
                    searchPlaceholder="Search users..."
                    options={userOptions}
                  />
                )}
              </div>
            </ScrollArea>

            <div className="p-4 border-t flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={clearFilterHandler}
              >
                Clear Filters
              </Button>
              <Button type="submit" variant="primary" className="flex-1">
                Apply Filters
              </Button>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
