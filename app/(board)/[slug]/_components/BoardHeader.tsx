import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SearchBar } from "@/components/shared/SearchBar";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

interface BoardHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onFilterClick: () => void;
  projectName?: string;
}

export const BoardHeader = ({
  searchQuery,
  onSearchChange,
  onFilterClick,
  projectName = "Project Name",
}: BoardHeaderProps) => {
  return (
    <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-1" />

      <div className="flex items-center justify-between w-full">
        <h3>{projectName}</h3>

        <div className="w-[60%] p-10">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            placeholder="Search Tasks by name or description"
          />
        </div>

        <Button
          variant="outline"
          className="flex gap-2 items-center"
          onClick={onFilterClick}
        >
          <Filter className="w-4 h-4" />
          <span className="hidden sm:block">Filter</span>
        </Button>
      </div>
    </header>
  );
};
