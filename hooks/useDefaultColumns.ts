import { useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { ColumnWithTasks } from "@/schema/columns";

export const useDefaultColumns = (
  projectId: string,
  userId: string | undefined,
  allColumns: ColumnWithTasks[]
) => {
  const [hasCreatedDefaults, setHasCreatedDefaults] = useState(false);
  const addColumn = useMutation(api.columns.addColumn);
  const defaultColumns = ["To Do", "In Progress", "Done"];

  useEffect(() => {
    const createDefaultColumns = async () => {
      if (
        !projectId ||
        !userId ||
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
            created_by: userId as Id<"users">,
          });
        }
        setHasCreatedDefaults(true);
      } catch (error) {
        console.error("Error creating default columns:", error);
      }
    };

    createDefaultColumns();
  }, [projectId, userId, allColumns, addColumn, hasCreatedDefaults]);
};
