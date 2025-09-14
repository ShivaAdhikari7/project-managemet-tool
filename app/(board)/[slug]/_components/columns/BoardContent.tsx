import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { DragOverlay } from "@dnd-kit/core";
import DroppableColumn from "./Columns";
import SortableTask from "../tasks/TaskCard";
import { AddColumnButton } from "./AddColumnButton";
import { ColumnWithTasks, Column } from "@/schema/columns";
import { Task } from "@/schema/task";

interface BoardContentProps {
  columns: ColumnWithTasks[];
  userId: string | undefined;
  searchQuery: string;
  filteredTasks: Task[];
  activeTask: Task | null;
  activeColumn: ColumnWithTasks | null;
  onAddColumn: () => void;
}

export const BoardContent = ({
  columns,
  userId,
  searchQuery,
  filteredTasks,
  activeTask,
  activeColumn,
  onAddColumn,
}: BoardContentProps) => {
  return (
    <>
      <ScrollArea className="h-[86vh] container mx-auto pt-10">
        <div className="flex flex-row gap-6 container mx-auto min-w-fit">
          <SortableContext
            items={columns.map((col) => col.id)}
            strategy={horizontalListSortingStrategy}
          >
            {columns?.map((item) => (
              <DroppableColumn
                key={item.id}
                name={item.name}
                columns={item}
                userId={userId}
                allColumns={columns as Column[]}
                searchQuery={searchQuery}
                filteredTasks={filteredTasks}
              />
            ))}
          </SortableContext>

          <AddColumnButton onClick={onAddColumn} />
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
              userId={userId}
            />
          </div>
        )}
      </DragOverlay>
    </>
  );
};
