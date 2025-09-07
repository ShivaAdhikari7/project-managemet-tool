"use client";

import type React from "react";
import { useState, useMemo, useCallback } from "react";
import { SearchBar } from "../shared/search-bar";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ProjectGrid } from "./components/ProjectGrid";
import { CreateProjectModal } from "./components/CreateProjectModal";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import Loading from "@/app/loading";
import { Project } from "@/schema/project";

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const allProjects = useQuery(api.projects.getAllProjects);

  // Memoize filtered projects to prevent unnecessary recalculations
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
          />
          <Button
            variant="primary"
            className="p-6"
            onClick={handleOpenCreateModal}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Project
          </Button>
        </div>

        <CreateProjectModal
          open={isCreateModalOpen}
          setIsOpen={handleCloseCreateModal}
        />

        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {searchQuery
                ? "No projects match your search."
                : "No projects found. Create your first project!"}
            </p>
          </div>
        ) : (
          <ProjectGrid projects={filteredProjects as Project[]} />
        )}
      </div>
    </div>
  );
}
