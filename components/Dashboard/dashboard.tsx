"use client";

import type React from "react";
import { useState } from "react";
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

  const filteredProjects = allProjects?.filter(
    (project) =>
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())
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
          />
          <Button
            variant="primary"
            className="p-6"
            onClick={() => {
              setIsCreateModalOpen(true);
            }}
          >
            <Plus /> Add Project
          </Button>
        </div>
        <CreateProjectModal
          open={isCreateModalOpen}
          setIsOpen={setIsCreateModalOpen}
        />
        <ProjectGrid projects={filteredProjects as Project[]} />
      </div>
    </div>
  );
}
