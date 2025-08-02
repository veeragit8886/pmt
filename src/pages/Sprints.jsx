"use client"

import React, { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Avatar, AvatarFallback } from "../components/ui/avatar"

const sampleProjects = [
  { id: 1, name: "Website Redesign" },
  { id: 2, name: "Mobile App" },
  { id: 3, name: "API Integration" },
]

const sampleSprints = [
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
]

const sampleTasks = [
  {
    id: 1,
    title: "Design new landing page",
    priority: "High",
    assigneeId: 3,
    projectId: 1,
    sprintId: 2,
    status: "In Progress",
  },
  {
    id: 2,
    title: "Fix authentication bug",
    priority: "Critical",
    assigneeId: 2,
    projectId: 1,
    sprintId: 2,
    status: "To Do",
  },
  {
    id: 4,
    title: "Mobile app wireframes",
    priority: "High",
    assigneeId: 3,
    projectId: 2,
    sprintId: 3,
    status: "To Do",
  },
]

const sampleEmployees = [
  { id: 1, name: "John Doe", avatar: "JD" },
  { id: 2, name: "Jane Smith", avatar: "JS" },
  { id: 3, name: "Mike Johnson", avatar: "MJ" },
]

const getProjectById = (id) => sampleProjects.find((p) => p.id === id)
const getEmployeeById = (id) => sampleEmployees.find((e) => e.id === id)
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

const getStatusColorSprints = (status) => {
  switch (status) {
    case "Active":
      return "bg-green-300 text-green-800"
    case "Completed":
      return "bg-gray-200 text-gray-800"
    case "Planning":
      return "bg-yellow-200 text-yellow-800"
    default:
      return "bg-muted text-muted-foreground"
  }
}


const Sprints = () => {
  const [sprints, setSprints] = useState(sampleSprints)
  const [projects, setProjects] = useState(sampleProjects)
  const [tasks, setTasks] = useState(sampleTasks)
  const [employees, setEmployees] = useState(sampleEmployees)

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Sprints</h2>
        <Button className="bg-black text-white px-4 py-2 flex items-center">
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
                  <Badge className={getStatusColorSprints(sprint.status)}>{sprint.status}</Badge>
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
                    />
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
}

export default Sprints
