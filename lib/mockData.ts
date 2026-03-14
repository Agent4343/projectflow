export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "review" | "done";
  priority: "low" | "medium" | "high" | "urgent";
  assignee: TeamMember;
  dueDate: string;
  boardId?: string;
}

export interface Board {
  id: string;
  title: string;
  description: string;
  tasks: Task[];
  members: TeamMember[];
}

export interface MindMapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  type: "root" | "branch" | "leaf";
  color: string;
}

export interface MindMap {
  id: string;
  title: string;
  description: string;
  linkedBoard?: string;
  nodeCount: number;
  connectionCount: number;
  members: TeamMember[];
  nodes: MindMapNode[];
}

export const teamMembers: TeamMember[] = [
  { id: "1", name: "Alice Johnson", email: "alice@company.com", role: "Project Manager" },
  { id: "2", name: "Bob Smith", email: "bob@company.com", role: "Developer" },
  { id: "3", name: "Carol Davis", email: "carol@company.com", role: "Designer" },
  { id: "4", name: "David Wilson", email: "david@company.com", role: "QA Engineer" },
  { id: "5", name: "Eva Brown", email: "eva@company.com", role: "Developer" },
];

export const tasks: Task[] = [
  {
    id: "1",
    title: "Design landing page mockups",
    description: "Create wireframes and high-fidelity mockups for the new landing page",
    status: "in-progress",
    priority: "high",
    assignee: teamMembers[2],
    dueDate: "2024-01-15",
    boardId: "1",
  },
  {
    id: "2",
    title: "Implement user authentication",
    description: "Set up login, registration, and password reset functionality",
    status: "todo",
    priority: "urgent",
    assignee: teamMembers[1],
    dueDate: "2024-01-20",
    boardId: "2",
  },
  {
    id: "3",
    title: "Write API documentation",
    description: "Document all REST API endpoints with examples",
    status: "review",
    priority: "medium",
    assignee: teamMembers[4],
    dueDate: "2024-01-18",
    boardId: "1",
  },
  {
    id: "4",
    title: "Set up CI/CD pipeline",
    description: "Configure automated testing and deployment",
    status: "done",
    priority: "high",
    assignee: teamMembers[1],
    dueDate: "2024-01-12",
    boardId: "2",
  },
  {
    id: "5",
    title: "Create user onboarding flow",
    description: "Design and implement step-by-step user onboarding",
    status: "todo",
    priority: "medium",
    assignee: teamMembers[2],
    dueDate: "2024-01-25",
    boardId: "1",
  },
  {
    id: "6",
    title: "Performance optimization",
    description: "Optimize application performance and loading times",
    status: "in-progress",
    priority: "low",
    assignee: teamMembers[4],
    dueDate: "2024-01-30",
    boardId: "2",
  },
];

export const boards: Board[] = [
  {
    id: "1",
    title: "Website Redesign Project",
    description: "Complete redesign of the company website with modern UI/UX",
    tasks: [tasks[0], tasks[2], tasks[4]],
    members: [teamMembers[0], teamMembers[2], teamMembers[4]],
  },
  {
    id: "2",
    title: "Mobile App Development",
    description: "Native mobile application for iOS and Android platforms",
    tasks: [tasks[1], tasks[3], tasks[5]],
    members: [teamMembers[0], teamMembers[1], teamMembers[3]],
  },
  {
    id: "3",
    title: "Marketing Campaign Q1",
    description: "First quarter marketing initiatives and campaigns",
    tasks: [],
    members: [teamMembers[0], teamMembers[2]],
  },
];

export const mindMaps: MindMap[] = [
  {
    id: "1",
    title: "Website Redesign Strategy",
    description: "Brainstorming session for the website redesign project",
    linkedBoard: "1",
    nodeCount: 13,
    connectionCount: 12,
    members: [teamMembers[0], teamMembers[2], teamMembers[4]],
    nodes: [
      { id: "n1", label: "Website Redesign", x: 400, y: 300, type: "root", color: "#6366f1" },
      { id: "n2", label: "UX Design", x: 200, y: 150, type: "branch", color: "#8b5cf6" },
      { id: "n3", label: "Visual Identity", x: 600, y: 150, type: "branch", color: "#8b5cf6" },
      { id: "n4", label: "Technical Stack", x: 200, y: 450, type: "branch", color: "#8b5cf6" },
      { id: "n5", label: "Content Strategy", x: 600, y: 450, type: "branch", color: "#8b5cf6" },
      { id: "n6", label: "User Research", x: 80, y: 80, type: "leaf", color: "#a78bfa" },
      { id: "n7", label: "Wireframes", x: 160, y: 220, type: "leaf", color: "#a78bfa" },
      { id: "n8", label: "Color Palette", x: 580, y: 80, type: "leaf", color: "#a78bfa" },
      { id: "n9", label: "Typography", x: 700, y: 100, type: "leaf", color: "#a78bfa" },
      { id: "n10", label: "Next.js", x: 80, y: 420, type: "leaf", color: "#a78bfa" },
      { id: "n11", label: "Tailwind CSS", x: 120, y: 500, type: "leaf", color: "#a78bfa" },
      { id: "n12", label: "SEO", x: 620, y: 520, type: "leaf", color: "#a78bfa" },
      { id: "n13", label: "Blog", x: 720, y: 440, type: "leaf", color: "#a78bfa" },
    ],
  },
  {
    id: "2",
    title: "Mobile App Features",
    description: "Feature brainstorming for the mobile application",
    linkedBoard: "2",
    nodeCount: 9,
    connectionCount: 8,
    members: [teamMembers[1], teamMembers[0], teamMembers[3]],
    nodes: [
      { id: "n1", label: "Mobile App", x: 400, y: 300, type: "root", color: "#0ea5e9" },
      { id: "n2", label: "Authentication", x: 200, y: 150, type: "branch", color: "#38bdf8" },
      { id: "n3", label: "Core Features", x: 600, y: 150, type: "branch", color: "#38bdf8" },
      { id: "n4", label: "UI/UX", x: 200, y: 450, type: "branch", color: "#38bdf8" },
      { id: "n5", label: "Performance", x: 600, y: 450, type: "branch", color: "#38bdf8" },
      { id: "n6", label: "OAuth", x: 100, y: 100, type: "leaf", color: "#7dd3fc" },
      { id: "n7", label: "Biometrics", x: 160, y: 220, type: "leaf", color: "#7dd3fc" },
      { id: "n8", label: "Dashboard", x: 620, y: 100, type: "leaf", color: "#7dd3fc" },
      { id: "n9", label: "Notifications", x: 700, y: 200, type: "leaf", color: "#7dd3fc" },
    ],
  },
];

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function getPriorityColor(priority: Task["priority"]): string {
  switch (priority) {
    case "urgent": return "bg-red-100 text-red-700";
    case "high": return "bg-orange-100 text-orange-700";
    case "medium": return "bg-yellow-100 text-yellow-700";
    case "low": return "bg-green-100 text-green-700";
    default: return "bg-gray-100 text-gray-700";
  }
}

export function getStatusColor(status: Task["status"]): string {
  switch (status) {
    case "todo": return "bg-slate-100 text-slate-700";
    case "in-progress": return "bg-blue-100 text-blue-700";
    case "review": return "bg-purple-100 text-purple-700";
    case "done": return "bg-green-100 text-green-700";
    default: return "bg-gray-100 text-gray-700";
  }
}
