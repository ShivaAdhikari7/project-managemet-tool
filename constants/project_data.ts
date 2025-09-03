export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  members: User[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: "low" | "medium" | "high";
  assignee?: User;
  createdAt: string;
  updatedAt: string;
  projectId: string;
  comments: Comment[];
  attachments: string[];
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  createdAt: string;
  replies: Comment[];
}

export interface Column {
  id: string;
  title: string;
  order: number;
  projectId: string;
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  projectId: string;
}

// Mock users
export const mockUsers: User[] = [
  {
    id: "1",
    email: "john@example.com",
    name: "John Doe",
    avatar: "/diverse-user-avatars.png",
  },
  {
    id: "2",
    email: "jane@example.com",
    name: "Jane Smith",
    avatar: "/female-user-avatar.png",
  },
  {
    id: "3",
    email: "mike@example.com",
    name: "Mike Johnson",
    avatar: "/male-user-avatar.png",
  },
];

// Mock projects
export const mockProjects: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    description: "Complete redesign of the company website with modern UI/UX",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-20T15:30:00Z",
    members: [mockUsers[0], mockUsers[1]],
  },
  {
    id: "2",
    name: "Mobile App Development",
    description: "Native mobile application for iOS and Android platforms",
    createdAt: "2024-01-10T09:00:00Z",
    updatedAt: "2024-01-22T11:45:00Z",
    members: [mockUsers[1], mockUsers[2]],
  },
  {
    id: "3",
    name: "Marketing Campaign",
    description: "Q1 marketing campaign for product launch",
    createdAt: "2024-01-05T14:00:00Z",
    updatedAt: "2024-01-18T16:20:00Z",
    members: [mockUsers[0], mockUsers[2]],
  },
];

// Mock columns
export const mockColumns: Column[] = [
  { id: "1", title: "To Do", order: 1, projectId: "1" },
  { id: "2", title: "In Progress", order: 2, projectId: "1" },
  { id: "3", title: "In Testing", order: 3, projectId: "1" },
  { id: "4", title: "Done", order: 4, projectId: "1" },
];

// Mock tasks
export const mockTasks: Task[] = [
  {
    id: "1",
    title: "Design Homepage Layout",
    description: "Create wireframes and mockups for the new homepage design",
    status: "To Do",
    priority: "high",
    assignee: mockUsers[0],
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
    projectId: "1",
    comments: [],
    attachments: [],
  },
  {
    id: "2",
    title: "Implement Navigation",
    description: "Build responsive navigation component with mobile menu",
    status: "In Progress",
    priority: "medium",
    assignee: mockUsers[1],
    createdAt: "2024-01-16T11:00:00Z",
    updatedAt: "2024-01-18T14:30:00Z",
    projectId: "1",
    comments: [],
    attachments: [],
  },
  {
    id: "3",
    title: "Setup Testing Environment",
    description: "Configure testing tools and write initial test cases",
    status: "In Testing",
    priority: "low",
    assignee: mockUsers[2],
    createdAt: "2024-01-17T09:00:00Z",
    updatedAt: "2024-01-19T16:00:00Z",
    projectId: "1",
    comments: [],
    attachments: [],
  },
];

// Mock resources
export const mockResources: Resource[] = [
  {
    id: "1",
    title: "Design System Documentation",
    url: "https://design-system.example.com",
    projectId: "1",
  },
  {
    id: "2",
    title: "API Documentation",
    url: "https://api-docs.example.com",
    projectId: "1",
  },
  {
    id: "3",
    title: "Project Requirements",
    url: "https://requirements.example.com",
    projectId: "1",
  },
];
