"use client";

import type React from "react";
import { useState } from "react";
import { Project, ProjectFormData } from "./components/types";
import { SearchBar } from "../shared/search-bar";
import { CreateProjectModal } from "./components/CreateProjectModal";
import { ProjectGrid } from "./components/ProjectGrid";
import { EmptyState } from "./components/EmptyState";

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    description:
      "Complete overhaul of the company website with modern design and improved user experience.",
    assignedPeople: [
      { id: "1", name: "Alice Johnson", avatar: "/diverse-woman-portrait.png" },
      { id: "2", name: "Bob Smith", avatar: "/thoughtful-man.png" },
      { id: "3", name: "Carol Davis" },
    ],
    createdDate: "2024-01-15",
    status: "active",
    priority: "high",
    progress: 65,
  },
  {
    id: "2",
    name: "Mobile App Development",
    description:
      "Native iOS and Android app development for customer engagement and service delivery.",
    assignedPeople: [
      {
        id: "4",
        name: "David Wilson",
        avatar: "/diverse-engineers-meeting.png",
      },
      { id: "5", name: "Emma Brown" },
    ],
    createdDate: "2024-02-01",
    status: "active",
    priority: "critical",
    progress: 30,
  },
  {
    id: "3",
    name: "Database Migration",
    description:
      "Migrate legacy database to modern cloud infrastructure with improved performance.",
    assignedPeople: [
      {
        id: "6",
        name: "Frank Miller",
        avatar: "/diverse-engineers-meeting.png",
      },
      { id: "7", name: "Grace Lee", avatar: "/woman-tech.png" },
      { id: "8", name: "Henry Taylor" },
      { id: "9", name: "Ivy Chen" },
    ],
    createdDate: "2024-01-28",
    status: "completed",
    priority: "medium",
    progress: 100,
  },
  {
    id: "4",
    name: "Marketing Campaign",
    description:
      "Q2 digital marketing campaign across social media platforms and email marketing.",
    assignedPeople: [
      { id: "10", name: "Jack Anderson", avatar: "/marketer.png" },
      { id: "11", name: "Kate Roberts" },
    ],
    createdDate: "2024-02-10",
    status: "on-hold",
    priority: "low",
    progress: 15,
  },
];

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [projects] = useState<Project[]>(mockProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<ProjectFormData>({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    estimatedDuration: "",
    priority: "",
    projectManager: "",
    teamMembers: "",
  });

  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Project data:", formData);
    setIsModalOpen(false);
    setFormData({
      name: "",
      description: "",
      startDate: "",
      endDate: "",
      estimatedDuration: "",
      priority: "",
      projectManager: "",
      teamMembers: "",
    });
  };

  return (
    <div className="container mx-auto">
      <div className="px-6 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          <CreateProjectModal
            isOpen={isModalOpen}
            onOpenChange={setIsModalOpen}
            formData={formData}
            onFormDataChange={handleInputChange}
            onSubmit={handleSubmit}
          />
        </div>

        {filteredProjects.length === 0 ? (
          <EmptyState onCreateProject={() => setIsModalOpen(true)} />
        ) : (
          <ProjectGrid projects={filteredProjects} />
        )}
      </div>
    </div>
  );
}
