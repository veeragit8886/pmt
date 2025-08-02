import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export default function TaskModal({ open, onClose, projects, sprints, employees, onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [sprintId, setSprintId] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("To Do"); // default to To Do
  const [dueDate, setDueDate] = useState("");
  const [estimate, setEstimate] = useState("");

  useEffect(() => {
    if (projects.length) setProjectId(projects[0].id.toString());
  }, [projects]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !projectId) {
      alert("Please enter title and select project");
      return;
    }
    const newTask = {
      id: Date.now(),
      title,
      description,
      projectId: Number(projectId),
      sprintId: sprintId ? Number(sprintId) : null,
      assigneeId: assigneeId ? Number(assigneeId) : null,
      priority,
      status,
      dueDate,
      estimate: estimate ? Number(estimate) : null,
    };
    onCreate(newTask);
    onClose();
    // reset fields
    setTitle("");
    setDescription("");
    setProjectId(projects.length ? projects[0].id.toString() : "");
    setSprintId("");
    setAssigneeId("");
    setPriority("");
    setStatus("To Do");
    setDueDate("");
    setEstimate("");
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="bg-black text-white rounded-md p-4">
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>Fill in task details</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="taskTitle">Task Title</Label>
            <Input
              id="taskTitle"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-white border border-gray-400 text-black"
              required
            />
          </div>

          <div>
            <Label htmlFor="taskDescription">Description</Label>
            <Textarea
              id="taskDescription"
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-white border border-gray-400 text-black"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="taskProject">Project</Label>
              <Select onValueChange={setProjectId} value={projectId}>
                <SelectTrigger className="border border-gray-400 bg-white text-black">
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent className="border border-gray-400 bg-white text-black">
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id.toString()} className="text-black">
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="taskSprint">Sprint</Label>
              <Select onValueChange={setSprintId} value={sprintId}>
                <SelectTrigger className="border border-gray-400 bg-white text-black">
                  <SelectValue placeholder="Select sprint" />
                </SelectTrigger>
                <SelectContent className="border border-gray-400 bg-white text-black">
                  {sprints.map((s) => (
                    <SelectItem key={s.id} value={s.id.toString()} className="text-black">
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="taskAssignee">Assignee</Label>
              <Select onValueChange={setAssigneeId} value={assigneeId}>
                <SelectTrigger className="border border-gray-400 bg-white text-black">
                  <SelectValue placeholder="Select assignee" />
                </SelectTrigger>
                <SelectContent className="border border-gray-400 bg-white text-black">
                  {employees.map((emp) => (
                    <SelectItem key={emp.id} value={emp.id.toString()} className="text-black">
                      {emp.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="taskPriority">Priority</Label>
              <Select onValueChange={setPriority} value={priority}>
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
              <Input
                id="taskDueDate"
                type="date"
                className="border border-gray-400 bg-white text-black"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="taskEstimate">Estimated Hours</Label>
              <Input
                id="taskEstimate"
                type="number"
                placeholder="8"
                className="border border-gray-400 bg-white text-black"
                value={estimate}
                onChange={(e) => setEstimate(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose} className="border border-gray-400 bg-white text-black">
              Cancel
            </Button>
            <Button type="submit" className="border border-gray-400 bg-white text-black">
              Create Task
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}