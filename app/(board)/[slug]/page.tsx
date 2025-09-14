"use client";

import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Filter, Plus } from "lucide-react";
import DroppableColumn from "./_components/columns/Columns";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Id } from "@/convex/_generated/dataModel";
import { AddColumnModal } from "./_components/columns/AddColumnModal";
import { AppSidebar } from "./_components/AppSidebar";
import { SearchBar } from "@/components/shared/SearchBar";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { Task } from "@/schema/task";
import { Column, ColumnWithTasks } from "@/schema/columns";
import SortableTask from "./_components/tasks/TaskCard";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { TaskFilter } from "./_components/tasks/TaskFilter";

const BoardPage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const params = useParams();
  const projectId = params.slug as string;
  const [hasCreatedDefaults, setHasCreatedDefaults] = useState(false);
  const [columns, setColumns] = useState<ColumnWithTasks[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);

  // Drag and Drop state
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [activeColumn, setActiveColumn] = useState<ColumnWithTasks | null>(
    null
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const allColumns = useQuery(api.columns.getAllColumnsWithTasks, {
    project_id: projectId,
  });

  useEffect(() => {
    if (allColumns) {
      setColumns(allColumns as ColumnWithTasks[]);
    }
  }, [allColumns]);

  const user = useQuery(api.users.getCurrentUser);
  const addColumn = useMutation(api.columns.addColumn);
  const moveTask = useMutation(api.tasks.moveTask);
  // const reorderColumns = useMutation(api.columns.);

  const defaultColumns = ["To Do", "In Progress", "Done"];

  const handleFilteredTasks = (tasks: Task[]) => {
    setFilteredTasks(tasks);
  };

  const clearFilters = () => {
    setFilteredTasks([]);
  };
  useEffect(() => {
    const createDefaultColumns = async () => {
      if (
        !projectId ||
        !user?.id ||
        allColumns === undefined ||
        hasCreatedDefaults
      ) {
        return;
      }

      if (allColumns.length > 0) {
        return;
      }

      try {
        for (const columnName of defaultColumns) {
          await addColumn({
            name: columnName,
            project_id: projectId,
            created_by: user.id as Id<"users">,
          });
        }
        setHasCreatedDefaults(true);
      } catch (error) {
        console.error("Error creating default columns:", error);
      }
    };

    createDefaultColumns();
  }, [projectId, user?.id, allColumns, addColumn, hasCreatedDefaults]);

  const handleAddColumn = async () => {
    if (!user?.id || !projectId) return;
    setIsAddModalOpen(true);
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const activeId = active.id as string;

    // Check if dragging a task
    const task = columns
      .flatMap((col) => col.tasks)
      .find((task) => task.id === activeId);

    if (task) {
      setActiveTask(task as Task);
      return;
    }

    // Check if dragging a column
    const column = columns.find((col) => col.id === activeId);
    if (column) {
      setActiveColumn(column);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // If dragging a column, no need to handle drag over
    if (activeColumn) return;

    // Find the active and over tasks
    const activeTask = columns
      .flatMap((col) => col.tasks)
      .find((task) => task.id === activeId);

    if (!activeTask) return;

    // Find columns
    const activeColumnId = columns.find((col) =>
      col.tasks.some((task) => task.id === activeId)
    )?.id;

    const overColumnId =
      columns.find((col) => col.tasks.some((task) => task.id === overId))?.id ||
      overId; // overId might be column id

    if (!activeColumnId) return;

    // If dropping in the same column, handle reordering
    if (activeColumnId === overColumnId) {
      const column = columns.find((col) => col.id === activeColumnId);
      if (!column) return;

      const activeIndex = column.tasks.findIndex(
        (task) => task.id === activeId
      );
      const overIndex = column.tasks.findIndex((task) => task.id === overId);

      if (activeIndex !== overIndex && overIndex !== -1) {
        setColumns((prev) => {
          return prev.map((col) => {
            if (col.id === activeColumnId) {
              const newTasks = arrayMove(col.tasks, activeIndex, overIndex);
              return { ...col, tasks: newTasks };
            }
            return col;
          });
        });
      }
    } else {
      // Moving between columns
      const activeColumn = columns.find((col) => col.id === activeColumnId);
      const overColumn = columns.find((col) => col.id === overColumnId);

      if (!activeColumn || !overColumn) return;

      setColumns((prev) => {
        return prev.map((col) => {
          if (col.id === activeColumnId) {
            return {
              ...col,
              tasks: col.tasks.filter((task) => task.id !== activeId),
            };
          }
          if (col.id === overColumnId) {
            const overTaskIndex = col.tasks.findIndex(
              (task) => task.id === overId
            );
            const insertIndex =
              overTaskIndex >= 0 ? overTaskIndex : col.tasks.length;
            const newTasks = [...col.tasks];
            newTasks.splice(insertIndex, 0, activeTask);
            return { ...col, tasks: newTasks };
          }
          return col;
        });
      });
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveTask(null);
    setActiveColumn(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Handle column reordering
    if (activeColumn) {
      const oldIndex = columns.findIndex((col) => col.id === activeId);
      const newIndex = columns.findIndex((col) => col.id === overId);

      if (oldIndex !== newIndex && oldIndex !== -1 && newIndex !== -1) {
        const newColumns = arrayMove(columns, oldIndex, newIndex);
        setColumns(newColumns);

        // Persist column order to backend if you have the mutation
        try {
          // await reorderColumns({
          //   projectId,
          //   columnIds: newColumns.map((col) => col.id),
          // });
        } catch (error) {
          console.error("Failed to reorder columns:", error);
        }
      }
      return;
    }

    // Handle task movement
    const activeTask = columns
      .flatMap((col) => col.tasks)
      .find((task) => task.id === activeId);

    if (!activeTask) return;

    const sourceColumn = columns.find((col) =>
      col.tasks.some((task) => task.id === activeId)
    );

    // Check if dropping on a column directly
    const targetColumn =
      columns.find((col) => col.id === overId) ||
      columns.find((col) => col.tasks.some((task) => task.id === overId));

    if (!sourceColumn || !targetColumn) return;

    const sourceTaskIndex = sourceColumn.tasks.findIndex(
      (task) => task.id === activeId
    );
    const targetTaskIndex = targetColumn.tasks.findIndex(
      (task) => task.id === overId
    );

    const newOrder =
      targetTaskIndex >= 0 ? targetTaskIndex : targetColumn.tasks.length;

    try {
      await moveTask({
        taskId: activeId,
        newColumnId: targetColumn.id,
        newOrder: newOrder,
      });
    } catch (error) {
      console.error("Failed to move task:", error);

      setColumns(allColumns as ColumnWithTasks[]);
    }
  };

  return (
    <>
      <TaskFilter
        allColumns={allColumns as ColumnWithTasks[]}
        open={isFilterSheetOpen}
        setIsOpen={setIsFilterSheetOpen}
        onFilteredTasks={handleFilteredTasks}
      />
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />

            <Separator orientation="vertical" className="mr-2 h-1" />
            <div className="flex items-center justify-between  w-full">
              <h3>Project Name</h3>
              <div className="w-[60%] p-10">
                <SearchBar
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  placeholder="Search Tasks by name or description"
                />
              </div>

              <Button
                variant="outline"
                className="flex gap-2 items-center"
                onClick={() => setIsFilterSheetOpen(true)}
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:block">Filter</span>
              </Button>
            </div>
          </header>
          <AddColumnModal
            open={isAddModalOpen}
            setIsOpen={setIsAddModalOpen}
            project_id={projectId}
          />

          <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
          >
            <ScrollArea className="min-h-[92vh] container mx-auto pt-10">
              <div className="flex flex-row gap-6 container mx-auto min-w-fit">
                <SortableContext
                  items={columns.map((col) => col.id)}
                  strategy={horizontalListSortingStrategy}
                >
                  {columns?.map((item) => (
                    <DroppableColumn
                      key={item.id}
                      name={item.name}
                      columns={item as ColumnWithTasks}
                      userId={user?.id}
                      allColumns={columns as Column[]}
                      searchQuery={searchQuery}
                      filteredTasks={filteredTasks}
                    />
                  ))}
                </SortableContext>

                <div
                  className="w-80 shrink-0 rounded-xl border-2 border-dashed h-16 border-gray-300 dark:border-gray-600 flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 hover:border-gray-400 dark:hover:border-gray-500"
                  onClick={handleAddColumn}
                >
                  <div className="flex justify-center gap-2 items-center text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors">
                    <Plus className="h-5 w-5" />
                    <span className="text-sm font-medium">Add Column</span>
                  </div>
                </div>
              </div>

              <ScrollBar orientation="horizontal" />
            </ScrollArea>

            <DragOverlay>
              {activeTask && (
                <div className="rotate-3 transform">
                  <SortableTask task={activeTask} />
                </div>
              )}
              {activeColumn && (
                <div className="rotate-2 transform opacity-90">
                  <DroppableColumn
                    name={activeColumn.name}
                    columns={activeColumn}
                    userId={user?.id}
                  />
                </div>
              )}
            </DragOverlay>
          </DndContext>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
};

export default BoardPage;
