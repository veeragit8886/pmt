// components/RecentTasks.jsx
import { Badge } from "../components/ui/badge"

export default function RecentTasks({ tasks, getEmployeeById, getProjectById, getPriorityColor, getStatusColor }) {
  return (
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
            <Badge className={getStatusColor(task.status)}>{task.status}</Badge>
          </div>
        )
      })}
    </div>
  )
}
