import { Plus } from "lucide-react";
import Column from "./_components/Columns";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const BoardPage = () => {
  return (
    <ScrollArea className="min-h-[92vh] container mx-auto pt-10">
      <div className="flex flex-row gap-10 container mx-auto">
        <Column />
        <Column />
        <Column />

        <div className="w-80 shrink-0 rounded-2xl border-2 border-dashed h-15 border-gray-400 dark:border-gray-600 flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition">
          <div className="flex justify-center gap-2 items-center text-gray-600 dark:text-gray-300">
            <Plus className="h-6 w-6 mb-1" />
            <span className="text-sm font-medium">Add Column</span>
          </div>
        </div>
      </div>

      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
};

export default BoardPage;
