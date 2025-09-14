import { useState } from "react";
import {
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  useSensor,
  useSensors,
  PointerSensor,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { Task } from "@/schema/task";
import { ColumnWithTasks } from "@/schema/columns";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export const useDragAndDrop = (
  columns: ColumnWithTasks[],
  setColumns: React.Dispatch<React.SetStateAction<ColumnWithTasks[]>>
) => {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [activeColumn, setActiveColumn] = useState<ColumnWithTasks | null>(
    null
  );

  const moveTask = useMutation(api.tasks.moveTask);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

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
      overId;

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

  const handleDragEnd = async (
    event: DragEndEvent,
    allColumns: ColumnWithTasks[]
  ) => {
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
      setColumns(allColumns);
    }
  };

  return {
    activeTask,
    activeColumn,
    sensors,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  };
};
