"use client";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { DndContext, closestCorners } from "@dnd-kit/core";
import { ColumnWithTasks } from "@/schema/columns";
import { Task } from "@/schema/task";
import { AddColumnModal } from "./_components/columns/AddColumnModal";
import { AppSidebar } from "./_components/AppSidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TaskFilter } from "./_components/tasks/TaskFilter";
import { BoardHeader } from "./_components/BoardHeader";
import { BoardContent } from "./_components/columns/BoardContent";
import { useDragAndDrop } from "@/hooks/useDragAndDrop";
import { useDefaultColumns } from "@/hooks/useDefaultColumns";

const BoardPage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const [columns, setColumns] = useState<ColumnWithTasks[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);

  const params = useParams();
  const projectId = params.slug as string;

  const allColumns = useQuery(api.columns.getAllColumnsWithTasks, {
    project_id: projectId,
  });

  const user = useQuery(api.users.getCurrentUser);

  useDefaultColumns(projectId, user?.id, allColumns as ColumnWithTasks[]);

  const {
    activeTask,
    activeColumn,
    sensors,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  } = useDragAndDrop(columns, setColumns);

  useEffect(() => {
    if (allColumns) {
      setColumns(allColumns as ColumnWithTasks[]);
    }
  }, [allColumns]);

  const handleFilteredTasks = (tasks: Task[]) => {
    setFilteredTasks(tasks);
  };

  const handleAddColumn = () => {
    if (!user?.id || !projectId) return;
    setIsAddModalOpen(true);
  };

  const handleFilterClick = () => {
    setIsFilterSheetOpen(true);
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
        <AppSidebar projectId={projectId} />

        <SidebarInset>
          <BoardHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onFilterClick={handleFilterClick}
          />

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
            onDragEnd={(event) =>
              handleDragEnd(event, allColumns as ColumnWithTasks[])
            }
          >
            <BoardContent
              columns={columns}
              userId={user?.id}
              searchQuery={searchQuery}
              filteredTasks={filteredTasks}
              activeTask={activeTask}
              activeColumn={activeColumn}
              onAddColumn={handleAddColumn}
            />
          </DndContext>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
};

export default BoardPage;
