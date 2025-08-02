// components/TeamWorkload.jsx
import { Avatar, AvatarFallback } from "../components/ui/avatar"
import { Badge } from "../components/ui/badge"

export default function Team({ employees, tasks, getStatusColor1 }) {
  return (
    <div className="space-y-4">
      {employees.map((employee) => {
        const employeeTasks = tasks.filter(task => task.assigneeId === employee.id && task.status !== "Done")
        return (
          <div key={employee.id} className="flex items-center space-x-4">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-gray-200 text-black">{employee.avatar}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{employee.name}</p>
              <p className="text-xs text-muted-foreground">{employee.role}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">{employeeTasks.length} tasks</p>
              <Badge className={getStatusColor1(employee.status)}>{employee.status}</Badge>
            </div>
          </div>
        )
      })}
    </div>
  )
}
