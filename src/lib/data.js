export const employees = [
  {
    id: 1,
    name: "John Doe",
    email: "john@company.com",
    role: "Frontend Developer",
    skills: ["React", "JavaScript", "CSS"],
    avatar: "JD",
    status: "Available",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@company.com",
    role: "Backend Developer",
    skills: ["Node.js", "Python", "Database"],
    avatar: "JS",
    status: "Busy",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike@company.com",
    role: "UI/UX Designer",
    skills: ["Figma", "Design", "Prototyping"],
    avatar: "MJ",
    status: "Available",
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah@company.com",
    role: "Project Manager",
    skills: ["Management", "Planning", "Communication"],
    avatar: "SW",
    status: "Available",
  },
];

export const projects = [
  {
    id: 1,
    name: "Website Redesign",
    description: "Complete redesign of the company website with modern UI/UX",
    status: "Active",
    progress: 75,
    teamMembers: [1, 2, 3],
    startDate: "2024-01-01",
    endDate: "2024-01-30",
  },
  {
    id: 2,
    name: "Mobile App",
    description: "Native mobile application for iOS and Android platforms",
    status: "Planning",
    progress: 25,
    teamMembers: [2, 4],
    startDate: "2024-02-01",
    endDate: "2024-03-15",
  },
  {
    id: 3,
    name: "API Integration",
    description: "Integration with third-party APIs for enhanced functionality",
    status: "Completed",
    progress: 100,
    teamMembers: [1, 2],
    startDate: "2023-12-01",
    endDate: "2023-12-20",
  },
];

export const sprints = [
  {
    id: 1,
    name: "Sprint 1 - Foundation",
    projectId: 1,
    status: "Completed",
    startDate: "2024-01-01",
    endDate: "2024-01-14",
    goal: "Set up project foundation and basic structure",
  },
  {
    id: 2,
    name: "Sprint 2 - Core Features",
    projectId: 1,
    status: "Active",
    startDate: "2024-01-15",
    endDate: "2024-01-28",
    goal: "Implement core features and functionality",
  },
  {
    id: 3,
    name: "Sprint 1 - Planning",
    projectId: 2,
    status: "Planning",
    startDate: "2024-02-01",
    endDate: "2024-02-14",
    goal: "Project planning and architecture design",
  },
];

export const tasks = [
  {
    id: 1,
    title: "Design new landing page",
    description: "Create wireframes and mockups for the new landing page",
    status: "In Progress",
    priority: "High",
    assigneeId: 3,
    projectId: 1,
    sprintId: 2,
    dueDate: "2024-01-15",
    estimatedHours: 16,
    actualHours: 8,
  },
  {
    id: 2,
    title: "Fix authentication bug",
    description: "Users are unable to login with Google OAuth",
    status: "To Do",
    priority: "Critical",
    assigneeId: 2,
    projectId: 1,
    sprintId: 2,
    dueDate: "2024-01-12",
    estimatedHours: 8,
    actualHours: 0,
  },
  {
    id: 3,
    title: "Update documentation",
    description: "Add new API endpoints to the documentation",
    status: "Done",
    priority: "Medium",
    assigneeId: 1,
    projectId: 3,
    sprintId: null,
    dueDate: "2024-01-10",
    estimatedHours: 4,
    actualHours: 6,
  },
  {
    id: 4,
    title: "Mobile app wireframes",
    description: "Create wireframes for mobile application",
    status: "To Do",
    priority: "High",
    assigneeId: 3,
    projectId: 2,
    sprintId: 3,
    dueDate: "2024-02-05",
    estimatedHours: 12,
    actualHours: 0,
  },
];

export function getEmployeeById(id) {
  return employees.find((emp) => emp.id === id)
}

export function getProjectById(id) {
  return projects.find((proj) => proj.id === id)
}

export function getSprintById(id) {
  return sprints.find((sprint) => sprint.id === id)
}

export function getPriorityColor(priority) {
  switch (priority) {
    case "Critical":
      return "bg-red-500"
    case "High":
      return "bg-orange-500"
    case "Medium":
      return "bg-yellow-500"
    case "Low":
      return "bg-green-500"
    default:
      return "bg-gray-500"
  }
}

export function getStatusColor(status) {
  switch (status) {
    case "Done":
      return "bg-green-300 text-green-800"
    case "In Progress":
      return "bg-blue-300 text-blue-800"
    case "To Do":
      return "bg-yellow-300 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function getStatusColor1(status) {
  switch (status) {
    case "Available":
      return "bg-orange-300 text-black font-semibold rounded-xl"
    case "Busy":
      return "bg-red-400 text-white"
    default:
      return "bg-gray-100 text-gray-800"
  }
}
