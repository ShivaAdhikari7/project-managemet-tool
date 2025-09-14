import { useRouter } from "next/navigation";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { Calendar, Edit2, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Project } from "@/schema/project";
import { getPriorityColor, formatDate } from "@/lib/utils";
import { TeamAvatars } from "@/components/shared/TeamAvatars";
import { TUser } from "@/schema/user";
import { memo, useCallback, useState } from "react";
import Loading from "@/app/loading";

interface ProjectCardProps {
  project: Project;
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
}

export const ProjectCard = memo(
  ({ project, onEdit, onDelete }: ProjectCardProps) => {
    const router = useRouter();
    const assignedPeople = [
      ...project.project_manager,
      ...project.team_members,
    ];

    const isAdmin = useQuery(api.users.canManageProjects);
    const [isLoading, setIsLoading] = useState(false);

    const handleEditClick = useCallback(
      (event: React.MouseEvent) => {
        event.stopPropagation();
        onEdit?.(project);
      },
      [onEdit, project]
    );

    const handleDeleteClick = useCallback(
      (event: React.MouseEvent) => {
        event.stopPropagation();
        onDelete?.(project);
      },
      [onDelete, project]
    );

    const handleCardClick = useCallback(() => {
      setIsLoading(true);
      router.push(`/${project.id}`);
      setIsLoading(false);
    }, [router, project.id]);

    if (isLoading) {
      return <Loading />;
    }
    return (
      <Card
        className="group relative cursor-pointer bg-card border-border hover:shadow-sm hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 rounded-2xl overflow-hidden"
        onClick={handleCardClick}
      >
        <CardHeader className=" space-y-1">
          <div className="flex items-start justify-between ">
            <CardTitle className="text-xl font-bold text-card-foreground text-balance leading-tight transition-colors duration-200">
              {project.name}
            </CardTitle>
            <div className="flex flex-col gap-2">
              {project.priority && (
                <Badge
                  variant="outline"
                  className={`${getPriorityColor(project.priority)} text-xs font-medium`}
                >
                  {project.priority}
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
            {project.description}
          </p>

          <TeamAvatars assignedPeople={assignedPeople as TUser[]} />

          <div className="flex items-center justify-between pt-4 border-t border-border relative">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 text-primary" />
              <span className="font-medium mt-1">
                {formatDate(new Date(project.created_at))}
              </span>
            </div>
            {isAdmin && (
              <div className="flex gap-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="flex items-center gap-1"
                  onClick={handleEditClick}
                  aria-label={`Edit ${project.name}`}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  className="flex items-center gap-1"
                  onClick={handleDeleteClick}
                  aria-label={`Delete ${project.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }
);

ProjectCard.displayName = "ProjectCard";
