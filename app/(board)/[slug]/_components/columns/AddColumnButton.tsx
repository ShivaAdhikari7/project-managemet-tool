import { Plus } from "lucide-react";

interface AddColumnButtonProps {
  onClick: () => void;
}

export const AddColumnButton = ({ onClick }: AddColumnButtonProps) => {
  return (
    <div
      className="w-80 shrink-0 rounded-xl border-2 border-dashed h-16 border-gray-300 dark:border-gray-600 flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 hover:border-gray-400 dark:hover:border-gray-500"
      onClick={onClick}
    >
      <div className="flex justify-center gap-2 items-center text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors">
        <Plus className="h-5 w-5" />
        <span className="text-sm font-medium">Add Column</span>
      </div>
    </div>
  );
};
