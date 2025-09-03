import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "./ProjectCard";
import { Project } from "./types";

interface ProjectListProps {
  projects: Project[];
  onEmpty: () => void;
}

export function ProjectList({ projects, onEmpty }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="bg-muted/30 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
          <Search className="h-12 w-12 text-muted-foreground/50" />
        </div>
        <h3 className="text-2xl font-bold mb-2">No projects found</h3>
        <p className="text-muted-foreground mb-6">
          Try searching or create your first project.
        </p>
        <Button onClick={onEmpty} className="gap-2">
          <Plus className="h-4 w-4" />
          Create Project
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
