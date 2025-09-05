import { Project } from "@/schema/project";

export const mockProjects: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    description:
      "Complete overhaul of the company website with modern design and improved UX.",
    project_manager: [
      { id: "1", name: "Alice Johnson", email: "alice@example.com" },
    ],
    team_members: [
      { id: "2", name: "Bob Smith", email: "bob@example.com" },
      { id: "3", name: "Carol Davis", email: "carol@example.com" },
    ],
    start_date: "2024-01-15",
    end_date: "2024-03-30",
    project_status: "in_progress",
    priority: "high",
    created_by: { id: "1", name: "Alice Johnson", email: "alice@example.com" },
    created_at: "2024-01-10",
    progress: 65,
  },
  {
    id: "2",
    name: "Mobile App Development",
    description:
      "Native iOS and Android app development for customer engagement and service delivery.",
    project_manager: [
      { id: "4", name: "David Wilson", email: "david@example.com" },
    ],
    team_members: [
      { id: "5", name: "Emma Brown", email: "emma@example.com" },
      { id: "6", name: "Frank Miller", email: "frank@example.com" },
    ],
    start_date: "2024-02-01",
    end_date: "2024-06-15",
    project_status: "in_progress",
    priority: "low",
    created_by: { id: "4", name: "David Wilson", email: "david@example.com" },
    created_at: "2024-01-25",
    progress: 30,
  },
  {
    id: "3",
    name: "Database Migration",
    description:
      "Migrate legacy database to modern cloud infrastructure with improved performance.",
    project_manager: [
      { id: "7", name: "Grace Lee", email: "grace@example.com" },
    ],
    team_members: [
      { id: "8", name: "Henry Taylor", email: "henry@example.com" },
      { id: "9", name: "Ivy Chen", email: "ivy@example.com" },
    ],
    start_date: "2024-01-28",
    end_date: "2024-04-10",
    project_status: "completed",
    priority: "medium",
    created_by: { id: "7", name: "Grace Lee", email: "grace@example.com" },
    created_at: "2024-01-20",
    progress: 100,
  },
  {
    id: "4",
    name: "Marketing Campaign",
    description:
      "Q2 digital marketing campaign across social media platforms and email marketing.",
    project_manager: [
      { id: "10", name: "Jack Anderson", email: "jack@example.com" },
    ],
    team_members: [
      { id: "11", name: "Kate Roberts", email: "kate@example.com" },
      { id: "12", name: "Liam Scott", email: "liam@example.com" },
    ],
    start_date: "2024-02-10",
    end_date: "2024-05-01",
    project_status: "on_hold",
    priority: "low",
    created_by: { id: "10", name: "Jack Anderson", email: "jack@example.com" },
    created_at: "2024-02-05",
    progress: 15,
  },
];
