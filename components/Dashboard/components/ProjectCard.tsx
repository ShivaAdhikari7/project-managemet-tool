import { useState } from "react";
import { useRouter } from "next/navigation";

import { Calendar, Edit2, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Project } from "@/schema/project";

import { getPriorityColor, formatDate } from "@/lib/utils";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { TeamAvatars } from "@/components/shared/TeamAvatars";
import { TUser } from "@/schema/user";
import { CreateProjectModal } from "./CreateProjectModal";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState({});
  const [projectToDelete, setProjectToDelete] = useState({});
  const assignedPeople = [...project.project_manager, ...project.team_members];

  const onEditHandler = (event: React.MouseEvent, project: Project) => {
    event.stopPropagation();
    setIsEditModalOpen(true);
    setProjectToEdit(project);
  };

  const onDeleteHandler = (event: React.MouseEvent, project: Project) => {
    event.stopPropagation();
    setIsDeleteModalOpen(true);
    setProjectToDelete(project);
  };
  return (
    <>
      <CreateProjectModal
        open={isEditModalOpen}
        setIsOpen={setIsEditModalOpen}
        isEdit
        project={projectToEdit as Project}
      />
      <Card
        className="relative cursor-pointer bg-card border-border hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 rounded-2xl overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => {
          router.push(`/${project.id}`);
        }}
      >
        <CardHeader className="pb-4 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <CardTitle
              className={`text-xl font-bold text-card-foreground text-balance leading-tight transition-colors duration-200 }`}
            >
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

          {project.progress !== undefined && (
            <ProgressBar progress={project.progress} />
          )}
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
            {project.description}
          </p>

          <TeamAvatars assignedPeople={assignedPeople as TUser[]} />

          <div className="flex items-center justify-between pt-4 border-t border-border relative">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 text-primary" />
              <span className="font-medium">
                Created {formatDate(project.created_at)}
              </span>
            </div>

            <div
              className={`flex gap-2 transition-all duration-300 ${isHovered ? "opacity-100 visible" : "opacity-0 invisible"}`}
            >
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="flex items-center gap-1"
                onClick={(e) => onEditHandler(e, project)}
              >
                <Edit2 className="h-4 w-4" />
              </Button>

              <Button
                type="button"
                size="sm"
                variant="destructive"
                className="flex items-center gap-1"
                onClick={(e) => onDeleteHandler(e, project)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
