import { useState, useCallback, useMemo } from "react";
import { Project } from "@/schema/project";
import { ProjectCard } from "./ProjectCard";
import { CreateProjectModal } from "./CreateProjectModal";
import { DeleteProjectModal } from "./deleteProjectModal";

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleEditProject = useCallback((project: Project) => {
    setSelectedProject(project);
    setIsEditModalOpen(true);
  }, []);

  const handleDeleteProject = useCallback((project: Project) => {
    setSelectedProject(project);
    setIsDeleteModalOpen(true);
  }, []);

  const handleCloseEditModal = useCallback(() => {
    setIsEditModalOpen(false);
    setSelectedProject(null);
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    setIsDeleteModalOpen(false);
    setSelectedProject(null);
  }, []);

  const projectCards = useMemo(
    () =>
      projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onEdit={handleEditProject}
          onDelete={handleDeleteProject}
        />
      )),
    [projects, handleEditProject, handleDeleteProject]
  );

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {projectCards}
      </div>

      {selectedProject && (
        <>
          <CreateProjectModal
            open={isEditModalOpen}
            setIsOpen={handleCloseEditModal}
            isEdit
            project={selectedProject}
          />

          <DeleteProjectModal
            project={selectedProject}
            open={isDeleteModalOpen}
            setIsOpen={handleCloseDeleteModal}
          />
        </>
      )}
    </>
  );
}
