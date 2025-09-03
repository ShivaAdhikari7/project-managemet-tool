export interface Project {
  id: string;
  name: string;
  description: string;
  assignedPeople: {
    id: string;
    name: string;
    avatar?: string;
  }[];
  createdDate: string;
  status: "active" | "completed" | "on-hold";
  priority?: "low" | "medium" | "high" | "critical";
  progress?: number;
}

export interface ProjectFormData {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  estimatedDuration: string;
  priority: string;
  projectManager: string;
  teamMembers: string;
}
