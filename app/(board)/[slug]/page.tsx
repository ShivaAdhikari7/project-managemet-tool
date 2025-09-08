"use client";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { useMutation } from "convex/react";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Plus } from "lucide-react";
import Column from "./_components/columns/Columns";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Id } from "@/convex/_generated/dataModel";
import { AddColumnModal } from "./_components/columns/AddColumnModal";

const BoardPage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const params = useParams();
  const projectId = params.slug as string;
  const [hasCreatedDefaults, setHasCreatedDefaults] = useState(false);

  const allColumns = useQuery(api.columns.getAllColumns, {
    project_id: projectId,
  });

  const user = useQuery(api.users.getCurrentUser);
  const addColumn = useMutation(api.columns.addColumn);
  const defaultColumns = ["To Do", "In Progress", "Done"];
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
  }, [
    projectId,
    user?.id,
    allColumns,
    addColumn,
    hasCreatedDefaults,
    defaultColumns,
  ]);

  const handleAddColumn = async () => {
    if (!user?.id || !projectId) return;

    setIsAddModalOpen(true);
  };

  return (
    <>
      <AddColumnModal
        open={isAddModalOpen}
        setIsOpen={setIsAddModalOpen}
        project_id={projectId}
      />
      <ScrollArea className="min-h-[92vh] container mx-auto pt-10">
        <div className="flex flex-row gap-10 container mx-auto">
          {allColumns?.map((item) => (
            <Column key={item._id} name={item.name} columnId={item._id} />
          ))}

          <div
            className="w-80 shrink-0 rounded-2xl border-2 border-dashed h-15 border-gray-400 dark:border-gray-600 flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            onClick={handleAddColumn}
          >
            <div className="flex justify-center gap-2 items-center text-gray-600 dark:text-gray-300">
              <Plus className="h-6 w-6 mb-1" />
              <span className="text-sm font-medium">Add Column</span>
            </div>
          </div>
        </div>

        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </>
  );
};

export default BoardPage;
