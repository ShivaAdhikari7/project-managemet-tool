import { Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Project } from "./types";

import { getStatusColor, getPriorityColor, formatDate } from "@/lib/utils";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { TeamAvatars } from "@/components/shared/TeamAvatars";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group bg-card border-border hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 rounded-2xl overflow-hidden">
      <CardHeader className="pb-4 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-xl font-bold text-card-foreground text-balance leading-tight group-hover:text-primary transition-colors duration-200">
            {project.name}
          </CardTitle>
          <div className="flex flex-col gap-2">
            <Badge
              variant="outline"
              className={`${getStatusColor(
                project.status
              )} text-xs font-medium`}
            >
              {project.status.replace("-", " ")}
            </Badge>
            {project.priority && (
              <Badge
                variant="outline"
                className={`${getPriorityColor(
                  project.priority
                )} text-xs font-medium`}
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

        <TeamAvatars assignedPeople={project.assignedPeople} />

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 text-primary" />
            <span className="font-medium">
              Created {formatDate(project.createdDate)}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary hover:text-primary/80 hover:bg-primary/10"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
