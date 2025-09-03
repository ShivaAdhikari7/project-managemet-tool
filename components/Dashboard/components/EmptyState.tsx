import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onCreateProject: () => void;
}

export function EmptyState({ onCreateProject }: EmptyStateProps) {
  return (
    <div className="text-center py-16">
      <div className="bg-muted/30 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
        <Search className="h-12 w-12 text-muted-foreground/50" />
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-2">
        No projects found
      </h3>
      <p className="text-muted-foreground text-lg mb-6 max-w-md mx-auto">
        Try adjusting your search terms or create your first project to get
        started
      </p>
      <Button
        onClick={onCreateProject}
        className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
      >
        <Plus className="h-4 w-4" />
        Create Project
      </Button>
    </div>
  );
}
