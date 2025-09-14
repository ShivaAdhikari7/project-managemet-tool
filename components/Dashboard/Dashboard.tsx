"use client";

import type React from "react";
import { useState, useMemo, useCallback } from "react";
import { SearchBar } from "../shared/SearchBar";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ProjectCard } from "./components/ProjectCard";
import { CreateProjectModal } from "./components/AddProjectModal";
import { DeleteProjectModal } from "./components/DeleteProjectModal";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import Loading from "@/app/loading";
import { Project } from "@/schema/project";

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const allProjects = useQuery(api.projects.getAllProjects);
  const isAdmin = useQuery(api.users.canManageProjects);

  const filteredProjects = useMemo(() => {
    if (!allProjects) return [];

    if (!searchQuery.trim()) return allProjects;

    const query = searchQuery.toLowerCase();
    return allProjects.filter(
      (project) =>
        project.name.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query)
    );
  }, [allProjects, searchQuery]);

  const handleOpenCreateModal = useCallback(() => {
    setIsCreateModalOpen(true);
  }, []);

  const handleCloseCreateModal = useCallback(() => {
    setIsCreateModalOpen(false);
  }, []);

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
      filteredProjects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project as Project}
          onEdit={handleEditProject}
          onDelete={handleDeleteProject}
        />
      )),
    [filteredProjects, handleEditProject, handleDeleteProject]
  );

  if (allProjects === undefined) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto">
      <div className="px-6 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            placeholder="Search Projects by name or description"
          />
          {isAdmin && (
            <Button
              variant="primary"
              className="p-6"
              onClick={handleOpenCreateModal}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Project
            </Button>
          )}
        </div>

        <CreateProjectModal
          open={isCreateModalOpen}
          setIsOpen={handleCloseCreateModal}
        />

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

        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {searchQuery
                ? "No projects match your search."
                : "No projects found. Create your first project!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {projectCards}
          </div>
        )}
      </div>
    </div>
  );
}
