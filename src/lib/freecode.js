"use client"

import { Profiler, useState } from "react"
import {
  LayoutDashboard,
  CheckSquare,
  Users,
  Calendar,
  Settings,
  Plus,
  Search,
  Bell,
  User,
  Filter,
  MoreHorizontal,
  Play,
  Edit,
  UserPlus,
  Target,
  PowerOff,
} from "lucide-react"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog"
import { Label } from "../components/ui/label"
import { Textarea } from "../components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs"

export default function ProjectManagementDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedProject, setSelectedProject] = useState(null)
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)
  const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false)
  const [isSprintModalOpen, setIsSprintModalOpen] = useState(false)

  // Sample data
  const [employees, setEmployees] = useState([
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
  ])

  const [projects, setProjects] = useState([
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
  ])

  const [sprints, setSprints] = useState([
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
  ])

  const [tasks, setTasks] = useState([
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
  ])

    const [Profile, setProfile] = useState([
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
  ])


  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "projects", label: "Projects", icon: Target },
    { id: "tasks", label: "Tasks", icon: CheckSquare },
    { id: "sprints", label: "Sprints", icon: Play },
    { id: "employees", label: "Team", icon: Users },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "settings", label: "Settings", icon: Settings },
    {id:"Profile",label:" Profile", icon:PowerOff}
  ]

  const getPriorityColor = (priority) => {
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

    const getPriorityColorProjects = (priority) => {
    switch (priority) {
      case "Active":
        return "bg-green-500"
      case "Planning":
        return "bg-orange-500"
      case "Completed":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Done":
        return "bg-green-300 text-green-800"
      case "In Progress":
        return "bg-blue-300 text-blue-800"
      case "To Do":
        return "bg-yellow-300 text-gray-800"
      case "Busy":
        return "bg-red-400 text-white"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor1 = (status) => {
    switch (status) {
      case "Available":
        return "bg-orange-300 text-black font-semibold rounded-xl"
      case "Busy":
        return "bg-red-400 text-white"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

function getStatusColorSprints(status) {
  switch (status) {
    case "Active":
      return "bg-green-300 text-green-800";
    case "Completed":
      return "bg-gray-200 text-gray-800";
    case "Pending":
      return "bg-yellow-200 text-yellow-800";
    default:
      return "bg-muted text-muted-foreground";
  }
}


  const getEmployeeById = (id) => employees.find((emp) => emp.id === id)
  const getProjectById = (id) => projects.find((proj) => proj.id === id)
  const getSprintById = (id) => sprints.find((sprint) => sprint.id === id)

  const TaskModal = () => (
    <Dialog open={isTaskModalOpen} onOpenChange={setIsTaskModalOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader className="bg-black text-white rounded-md p-4">
          <DialogTitle>Create New Task</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="taskTitle">Task Title</Label>
            <Input id="taskTitle" placeholder="Enter task title" className="bg-white border border-gray-400 text-black" />
          </div>
          <div>
            <Label htmlFor="taskDescription">Description</Label>
            <Textarea id="taskDescription" placeholder="Enter task description" className="bg-white border border-gray-400 text-black" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="taskProject">Project</Label>
              <Select>
                <SelectTrigger className="border border-gray-400 bg-white text-black">
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>

                <SelectContent className="border border-gray-400 bg-white text-black">
                  {projects.map((project) => (
                    <SelectItem
                      key={project.id}
                      value={project.id.toString()}
                      className="text-black"
                    >
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

            </div>
            <div>
              <Label htmlFor="taskSprint">Sprint</Label>
              <Select>
                <SelectTrigger className="border border-gray-400 bg-white text-black">
                  <SelectValue placeholder="Select sprint" />
                </SelectTrigger>

                <SelectContent className="border border-gray-400 bg-white text-black">
                  {sprints.map((sprint) => (
                    <SelectItem
                      key={sprint.id}
                      value={sprint.id.toString()}
                      className="text-black"
                    >
                      {sprint.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="taskAssignee">Assignee</Label>
              <Select>
                <SelectTrigger className="border border-gray-400 bg-white text-black">
                  <SelectValue placeholder="Select assignee" />
                </SelectTrigger>

                <SelectContent className="border border-gray-400 bg-white text-black">
                  {employees.map((employee) => (
                    <SelectItem
                      key={employee.id}
                      value={employee.id.toString()}
                      className="text-black"
                    >
                      {employee.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

            </div>
            <div>
              <Label htmlFor="taskPriority">Priority</Label>
              <Select>
                <SelectTrigger className="border border-gray-400 bg-white text-black">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent className="border border-gray-400 bg-white text-black">
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="taskDueDate">Due Date</Label>
              <Input id="taskDueDate" type="date" className="border border-gray-400 bg-white text-black" />
            </div>
            <div>
              <Label htmlFor="taskEstimate">Estimated Hours</Label>
              <Input id="taskEstimate" type="number" placeholder="8" className="border border-gray-400 bg-white text-black" />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsTaskModalOpen(false)} className="border border-gray-400 bg-white text-black">
              Cancel
            </Button>
            <Button variant="outline" onClick={() => setIsTaskModalOpen(false)} className="border border-gray-400 bg-white text-black">
              Create Task
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )

  const EmployeeModal = () => (
    <Dialog open={isEmployeeModalOpen} onOpenChange={setIsEmployeeModalOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Employee</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="empName">Full Name</Label>
            <Input id="empName" placeholder="Enter full name" />
          </div>
          <div>
            <Label htmlFor="empEmail">Email</Label>
            <Input id="empEmail" type="email" placeholder="Enter email address" />
          </div>
          <div>
            <Label htmlFor="empRole">Role</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Frontend Developer">Frontend Developer</SelectItem>
                <SelectItem value="Backend Developer">Backend Developer</SelectItem>
                <SelectItem value="UI/UX Designer">UI/UX Designer</SelectItem>
                <SelectItem value="Project Manager">Project Manager</SelectItem>
                <SelectItem value="QA Engineer">QA Engineer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="empSkills">Skills (comma separated)</Label>
            <Input id="empSkills" placeholder="React, JavaScript, CSS" />
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsEmployeeModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsEmployeeModalOpen(false)}>Add Employee</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )

  const SprintModal = () => (
    <Dialog open={isSprintModalOpen} onOpenChange={setIsSprintModalOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Sprint</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="sprintName">Sprint Name</Label>
            <Input id="sprintName" placeholder="Enter sprint name" className="bg-white border border-gray-400 text-black" />
          </div>
          <div>
            <Label htmlFor="sprintProject">Project</Label>
            <Select>
              <SelectTrigger className="bg-white border border-gray-400 text-black">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>

              <SelectContent className="bg-white border border-gray-400 text-black">
                {projects.map((project) => (
                  <SelectItem
                    key={project.id}
                    value={project.id.toString()}
                    className="text-black"
                  >
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

          </div>
          <div>
            <Label htmlFor="sprintGoal">Sprint Goal</Label>
            <Textarea id="sprintGoal" placeholder="Enter sprint goal" className="border border-gray-400 text-black" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sprintStart">Start Date</Label>
              <Input id="sprintStart" type="date" className="border border-gray-400 text-black" />
            </div>
            <div>
              <Label htmlFor="sprintEnd">End Date</Label>
              <Input id="sprintEnd" type="date" className="border border-gray-400 text-black" />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsSprintModalOpen(false)}
              className="border border-gray-400 text-black">
              Cancel
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsSprintModalOpen(false)}
              className="border border-gray-400 text-black"
            >
              Create Sprint
            </Button>

          </div>
        </div>
      </DialogContent>
    </Dialog>
  )

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border border-gray-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {projects.filter((p) => p.status === "Active").length}
            </div>
            <p className="text-xs text-muted-foreground">+1 from last month</p>
          </CardContent>
        </Card>

        <Card className="border border-gray-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tasks.length}</div>
            <p className="text-xs text-muted-foreground">+3 from last week</p>
          </CardContent>
        </Card>

        <Card className="border border-gray-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sprints</CardTitle>
            <Play className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {sprints.filter((s) => s.status === "Active").length}
            </div>
            <p className="text-xs text-muted-foreground">2 in planning</p>
          </CardContent>
        </Card>

        <Card className="border border-gray-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employees.length}</div>
            <p className="text-xs text-muted-foreground">
              {employees.filter((e) => e.status === "Available").length} available
            </p>
          </CardContent>
        </Card>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className='border-gray-200'>
          <CardHeader>
            <CardTitle>Recent Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.slice(0, 4).map((task) => {
                const assignee = getEmployeeById(task.assigneeId)
                const project = getProjectById(task.projectId)
                return (
                  <div key={task.id} className="flex items-center space-x-4">
                    <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{task.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {project?.name} • {assignee?.name}
                      </p>
                    </div>
                    <Badge variant="secondary" className={getStatusColor(task.status)}>
                      {task.status}
                    </Badge>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className='border-gray-200'>
          <CardHeader>
            <CardTitle>Team Workload</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {employees.map((employee) => {
                const employeeTasks = tasks.filter((task) => task.assigneeId === employee.id && task.status !== "Done")
                return (
                  <div key={employee.id} className="flex items-center space-x-4">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gray-200 text-black">
                        {employee.avatar}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{employee.name}</p>
                      <p className="text-xs text-muted-foreground">{employee.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{employeeTasks.length} tasks</p>
                      {/* <Badge
                        variant={employee.status === "Available" ? "bg-red-400 text-white" : "destructive"}
                        className="text-xs "
                      >
                        {employee.status}
                      </Badge> */}
                      <Badge variant="secondary" className={getStatusColor1(employee.status)}>
                        {employee.status}
                      </Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderProjects = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Projects</h2>
        <Button className="bg-black text-white  px-4 py-2 flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </Button>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project) => {
          const projectTasks = tasks.filter((task) => task.projectId === project.id)
          const projectSprints = sprints.filter((sprint) => sprint.projectId === project.id)
          const teamMembers = project.teamMembers.map((id) => getEmployeeById(id)).filter(Boolean)

          return (
            <Card key={project.id} className="cursor-pointer hover:shadow-md transition-shadow border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <Badge
                    variant="secondary"
                    className={getPriorityColorProjects(project.status)}
                  >
                    {project.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{project.description}</p>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Progress</span>
                    <span className="text-sm">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Team Members ({teamMembers.length})</h4>
                  <div className="flex flex-wrap gap-2">
                    {teamMembers.map((member) => (
                      <div key={member.id} className="flex items-center space-x-2 bg-gray-50 rounded-full px-3 py-1">
                        <Avatar className="h-5 w-5">
                          <AvatarFallback className="text-xs text-black bg-gray-200">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>


                        <span className="text-xs">{member.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Tasks: </span>
                    <span className="font-medium">{projectTasks.length}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Sprints: </span>
                    <span className="font-medium">{projectSprints.length}</span>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground">
                  {project.startDate} - {project.endDate}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent border border-gray-300 text-black"
                  onClick={() => setSelectedProject(project)}
                >
                  View Details
                </Button>

              </CardContent>
            </Card>
          )
        })}
      </div>

      {selectedProject && (
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)} className="bg-white ">
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedProject.name} - Project Details</DialogTitle>
            </DialogHeader>
            <Tabs defaultValue="overview" className="w-full ">
              <TabsList className="grid w-full bg-gray-100 grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="tasks">Tasks</TabsTrigger>
                <TabsTrigger value="sprints">Sprints</TabsTrigger>
                <TabsTrigger value="team">Team</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-2 gap-4 bg-white">
                  <Card className="border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-base">Project Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span>Status:</span>
                        <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          {selectedProject.status}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span>Progress:</span>
                        <span>{selectedProject.progress}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tasks:</span>
                        <span>{tasks.filter((t) => t.projectId === selectedProject.id).length}</span>
                      </div>
                      <div className="flex justify-between ">
                        <span>Team Size:</span>
                        <span>{selectedProject.teamMembers.length}</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-base">Timeline</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex justify-between">
                        <span>Start Date:</span>
                        <span>{selectedProject.startDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>End Date:</span>
                        <span>{selectedProject.endDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span>30 days</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="tasks" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Project Tasks</h3>
                  <Button
                    size="sm"
                    onClick={() => setIsTaskModalOpen(true)}
                    className="bg-black text-white rounded-[10px] px-3 py-1 hover:bg-gray-800 transition"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Task
                  </Button>

                </div>
                <div className="space-y-2">
                  {tasks
                    .filter((task) => task.projectId === selectedProject.id)
                    .map((task) => {
                      const assignee = getEmployeeById(task.assigneeId)
                      const sprint = getSprintById(task.sprintId)
                      return (
                        <Card className="border-gray-200" key={task.id}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-medium">{task.title}</h4>
                                <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                                <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                                  <span>Assignee: {assignee?.name}</span>
                                  <span>Sprint: {sprint?.name || "No Sprint"}</span>
                                  <span>Due: {task.dueDate}</span>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                                <Badge className={getStatusColor(task.status)}>{task.status}</Badge>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                </div>
              </TabsContent>

              <TabsContent value="sprints" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Project Sprints</h3>
                  <Button size="sm" onClick={() => setIsSprintModalOpen(true)} className="bg-black text-white font-semibold">
                    <Plus className="h-4 w-4 mr-2 bg-black text-white font-semibold" />
                    Add Sprint
                  </Button>
                </div>
                <div className="space-y-2">
                  {sprints
                    .filter((sprint) => sprint.projectId === selectedProject.id)
                    .map((sprint) => {
                      const sprintTasks = tasks.filter((task) => task.sprintId === sprint.id)
                      return (
                        <Card className="border-gray-200" key={sprint.id}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-medium">{sprint.name}</h4>
                                <p className="text-sm text-muted-foreground mt-1">{sprint.goal}</p>
                                <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                                  <span>
                                    {sprint.startDate} - {sprint.endDate}
                                  </span>
                                  <span>{sprintTasks.length} tasks</span>
                                </div>
                              </div>
                              {/* <Badge variant={sprint.status === "Active" ? "bg-black text-red-500 rounded-xl" : "secondary"}>
                                {sprint.status}
                              </Badge> */}
                              <Badge variant="secondary" className={getStatusColorSprints(sprint.status)}>
                                {sprint.status}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                </div>
              </TabsContent>

              <TabsContent value="team" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Team Members</h3>
                  <Button size="sm" className='bg-black text-white rounded-md'>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add Member
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedProject.teamMembers.map((memberId) => {
                    const member = getEmployeeById(memberId)
                    const memberTasks = tasks.filter(
                      (task) => task.assigneeId === memberId && task.projectId === selectedProject.id,
                    )
                    return (
                      <Card className="border-gray-200" key={memberId}>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-4 ">
                            <Avatar className="bg-gray-100 rounded-[20px]">
                              <AvatarFallback className="text-xs text-black">{member?.avatar}</AvatarFallback>
                            </Avatar>

                            <div className="flex-1">
                              <h4 className="font-medium">{member?.name}</h4>
                              <p className="text-sm text-muted-foreground">{member?.role}</p>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {member?.skills.slice(0, 3).map((skill) => (
                                  <Badge key={skill} variant="outline" className="text-xs border-gray-200">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">{memberTasks.length} tasks</p>
                              <Badge
                                className={`text-xs px-1 py-1 rounded-10 ${member?.status === "Available"
                                  ? "bg-gray-100 text-black "
                                  : "bg-red-500 text-white"
                                  }`}
                              >
                                {member?.status}
                              </Badge>

                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )

  const renderTasks = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Tasks</h2>
        <Button className="bg-black text-white  px-4 py-2 flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          New Task
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search tasks..." className="pl-10" />
        </div>


        {/* <Select>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by project" />
          </SelectTrigger>

          <SelectContent className="z-50 bg-white rounded-md shadow-lg">
            <SelectItem
              value="all"
              className="bg-white hover:bg-gray-100 px-3 py-2 rounded-md"
            >
              All Projects
            </SelectItem>
            {projects.map((project) => (
              <SelectItem
                key={project.id}
                value={project.id.toString()}
                className="bg-white hover:bg-gray-100 px-3 py-2 rounded-md"
              >
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select> */}

        <Select>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by project" />
          </SelectTrigger>

          <SelectContent className="z-50 bg-white rounded-md shadow-lg">
            <SelectItem
              value="all"
              className="relative pl-8 pr-3 py-2 bg-white hover:bg-gray-100 rounded-md"
            >
              <span className="absolute left-2"></span>
              All Projects
            </SelectItem>
            {projects.map((project) => (
              <SelectItem
                key={project.id}
                value={project.id.toString()}
                className="relative pl-8 pr-3 py-2 bg-white hover:bg-gray-100 rounded-md"
              >
                <span className="absolute left-2"></span>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>


        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          More Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">To Do ({tasks.filter((t) => t.status === "To Do").length})</h3>
          {tasks
            .filter((task) => task.status === "To Do")
            .map((task) => {
              const assignee = getEmployeeById(task.assigneeId)
              const project = getProjectById(task.projectId)
              const sprint = getSprintById(task.sprintId)
              return (
                <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow border border-gray-200 bg-gray text-black" >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium">{task.title}</h4>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{task.description}</p>

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Project:</span>
                        <span className="font-medium">{project?.name}</span>
                      </div>
                      {sprint && (
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Sprint:</span>
                          <span className="font-medium">{sprint.name}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Estimate:</span>
                        <span className="font-medium">{task.estimatedHours}h</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                        <span className="text-xs">{task.priority}</span>
                      </div>
                      <Avatar className="h-6 w-6 bg-gray-200 rounded-full">
                        <AvatarFallback className="text-xs text-black">
                          {assignee?.avatar}
                        </AvatarFallback>
                      </Avatar>

                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">Due: {task.dueDate}</div>
                  </CardContent>
                </Card>
              )
            })}
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-lg">
            In Progress ({tasks.filter((t) => t.status === "In Progress").length})
          </h3>
          {tasks
            .filter((task) => task.status === "In Progress")
            .map((task) => {
              const assignee = getEmployeeById(task.assigneeId)
              const project = getProjectById(task.projectId)
              const sprint = getSprintById(task.sprintId)
              return (
                <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium">{task.title}</h4>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{task.description}</p>

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Project:</span>
                        <span className="font-medium">{project?.name}</span>
                      </div>
                      {sprint && (
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Sprint:</span>
                          <span className="font-medium">{sprint.name}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress:</span>
                        <span className="font-medium">
                          {task.actualHours}h / {task.estimatedHours}h
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                        <span className="text-xs">{task.priority}</span>
                      </div>
                      <Avatar className="h-6 w-6 rounded-full bg-gray-200">
                        <AvatarFallback className="text-xs text-black">
                          {assignee?.avatar}
                        </AvatarFallback>
                      </Avatar>

                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">Due: {task.dueDate}</div>
                  </CardContent>
                </Card>
              )
            })}
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Done ({tasks.filter((t) => t.status === "Done").length})</h3>
          {tasks
            .filter((task) => task.status === "Done")
            .map((task) => {
              const assignee = getEmployeeById(task.assigneeId)
              const project = getProjectById(task.projectId)
              const sprint = getSprintById(task.sprintId)
              return (
                <Card
                  key={task.id}
                  className="cursor-pointer hover:shadow-md transition-shadow border-gray-200 opacity-75"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium line-through">{task.title}</h4>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{task.description}</p>

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Project:</span>
                        <span className="font-medium">{project?.name}</span>
                      </div>
                      {sprint && (
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Sprint:</span>
                          <span className="font-medium">{sprint.name}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Actual:</span>
                        <span className="font-medium">{task.actualHours}h</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                        <span className="text-xs">{task.priority}</span>
                      </div>
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs bg-gray-300 rounded-full w-full h-full flex items-center justify-center">
                          {assignee?.avatar}
                        </AvatarFallback>
                      </Avatar>

                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">Completed: {task.dueDate}</div>
                  </CardContent>
                </Card>
              )
            })}
        </div>
      </div>
    </div>
  )

  const renderSprints = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Sprints</h2>
        <Button className="bg-black text-white  px-4 py-2 flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          New Sprint
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {sprints.map((sprint) => {
          const project = getProjectById(sprint.projectId)
          const sprintTasks = tasks.filter((task) => task.sprintId === sprint.id)
          const completedTasks = sprintTasks.filter((task) => task.status === "Done")
          const progress = sprintTasks.length > 0 ? (completedTasks.length / sprintTasks.length) * 100 : 0

          return (
            <Card key={sprint.id} className="cursor-pointer hover:shadow-md transition-shadow border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{sprint.name}</CardTitle>
                  <Badge variant={sprint.status === "Active" ? "default" : "secondary"}>{sprint.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Project: {project?.name}</p>
                  <p className="text-sm">{sprint.goal}</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Progress</span>
                    <span className="text-sm">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Tasks: </span>
                    <span className="font-medium">{sprintTasks.length}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Completed: </span>
                    <span className="font-medium">{completedTasks.length}</span>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground">
                  {sprint.startDate} - {sprint.endDate}
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Sprint Tasks</h4>
                  <div className="space-y-1">
                    {sprintTasks.slice(0, 3).map((task) => {
                      const assignee = getEmployeeById(task.assigneeId)
                      return (
                        <div key={task.id} className="flex items-center space-x-2 text-xs">
                          <div className={`w-1.5 h-1.5 rounded-full ${getPriorityColor(task.priority)}`} />
                          <span className="flex-1 truncate">{task.title}</span>
                          <Avatar className="h-4 w-4">
                            <AvatarFallback className="text-xs">{assignee?.avatar}</AvatarFallback>
                          </Avatar>
                        </div>
                      )
                    })}
                    {sprintTasks.length > 3 && (
                      <div className="text-xs text-muted-foreground">+{sprintTasks.length - 3} more tasks</div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )

  const renderEmployees = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Team Members</h2>
        <Button className="bg-black text-white  px-4 py-2 flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Add Employees
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map((employee) => {
          const employeeTasks = tasks.filter((task) => task.assigneeId === employee.id)
          const activeTasks = employeeTasks.filter((task) => task.status !== "Done")
          const completedTasks = employeeTasks.filter((task) => task.status === "Done")
          const employeeProjects = [...new Set(employeeTasks.map((task) => task.projectId))]

          return (
            <Card key={employee.id} className="cursor-pointer hover:shadow-md transition-shadow border-gray-200">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12 bg-gray-200">
                    <AvatarFallback className="text-lg text-black">
                      {employee.avatar}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <CardTitle className="text-lg">{employee.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{employee.role}</p>
                  </div>
                  <Badge variant={employee.status === "Available" ? "secondary" : "destructive"}>
                    {employee.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Contact</p>
                  <p className="text-sm">{employee.email}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Skills</p>
                  <div className="flex flex-wrap gap-1">
                    {employee.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="text-xs border border-gray-300 text-black"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>


                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-lg font-bold">{activeTasks.length}</p>
                    <p className="text-xs text-muted-foreground">Active Tasks</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold">{completedTasks.length}</p>
                    <p className="text-xs text-muted-foreground">Completed</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold">{employeeProjects.length}</p>
                    <p className="text-xs text-muted-foreground">Projects</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Current Projects</p>
                  <div className="space-y-1">
                    {employeeProjects.slice(0, 3).map((projectId) => {
                      const project = getProjectById(projectId)
                      const projectTasks = employeeTasks.filter((task) => task.projectId === projectId)
                      return (
                        <div key={projectId} className="flex items-center justify-between text-xs">
                          <span className="truncate">{project?.name}</span>
                          <span className="text-muted-foreground">{projectTasks.length} tasks</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent border border-gray-300 text-black"
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="border border-gray-300 bg-transparent text-black"
                  >
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>

                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return renderDashboard()
      case "projects":
        return renderProjects()
      case "tasks":
        return renderTasks()
      case "sprints":
        return renderSprints()
      case "employees":
        return renderEmployees()
      case "calendar":
        return (
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">Calendar view coming soon...</p>
          </div>
        )
      case "settings":
        return (
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">Settings panel coming soon...</p>
          </div>
        )
      default:
        return renderDashboard()
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-sm border-r">
        <div className="p-6">
          <h1 className="text-xl font-bold text-gray-900">VBLP TECH</h1>
        </div>
        <nav className="mt-6">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 transition-colors ${activeTab === item.id ? "bg-blue-50 text-blue-600 border-r-2 border-blue-600" : "text-gray-700"
                  }`}
              >
                <Icon className="h-5 w-5 mr-3" />
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold capitalize">{activeTab}</h2>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-10 w-64" />
              </div>
              <Button variant="ghost" size="sm" className="bg-black rounded-full text-white">
                <Bell className="h-5 w-5 " />
              </Button>
              <Avatar>
                <AvatarFallback  className="bg-black rounded-full text-white">
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">{renderContent()}</main>
      </div>

      {/* Modals */}
      <TaskModal />
      <EmployeeModal />
      <SprintModal />
    </div>
  )
}
