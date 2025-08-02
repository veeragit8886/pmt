import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "../components/ui/select";
import { useEffect, useState } from "react";

export default function TaskPopup({ task, open, onClose, onUpdate, isEditMode }) {
 const [formData, setFormData] = useState(task || {});

   useEffect(() => {
    setFormData(task || {});
  }, [task]);
  
 if (!open || !task) return null;

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-h-[80vh] overflow-y-auto max-w-3xl">
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Edit Subtask" : "View Subtask"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            name="name"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            disabled={!isEditMode}
            placeholder="Subtask Name"
          />
          <Textarea
            name="description"
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            disabled={!isEditMode}
            placeholder="Description"
          />
          <Input
            type="number"
            name="progress"
            value={formData.progress}
            onChange={(e) => handleChange("progress", e.target.value)}
            disabled={!isEditMode}
            placeholder="Progress %"
          />
          <Input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={(e) => handleChange("startDate", e.target.value)}
            disabled={!isEditMode}
          />
          <Input
            type="date"
            name="endDate"
            value={formData.endDate}
            onChange={(e) => handleChange("endDate", e.target.value)}
            disabled={!isEditMode}
          />
          <Input
            name="status"
            value={formData.status}
            onChange={(e) => handleChange("status", e.target.value)}
            disabled={!isEditMode}
            placeholder="Status"
          />
          <Input
            name="projectName"
            value={formData.projectName}
            onChange={(e) => handleChange("projectName", e.target.value)}
            disabled={!isEditMode}
            placeholder="Project Name"
          />
          <Input
            name="priority"
            value={formData.priority}
            onChange={(e) => handleChange("priority", e.target.value)}
            disabled={!isEditMode}
            placeholder="Priority"
          />
          <Input
            name="sprint"
            value={formData.sprint}
            onChange={(e) => handleChange("sprint", e.target.value)}
            disabled={!isEditMode}
            placeholder="Sprint"
          />
          <Textarea
            name="assignees"
            value={formData.assignees?.join(", ")}
            onChange={(e) => handleChange("assignees", e.target.value.split(","))}
            disabled={!isEditMode}
            placeholder="Assignees (comma separated)"
          />
          <Textarea
            name="teamMembers"
            value={formData.teamMembers?.join(", ")}
            onChange={(e) => handleChange("teamMembers", e.target.value.split(","))}
            disabled={!isEditMode}
            placeholder="Team Members (comma separated)"
          />
          <Textarea
            name="subTasks"
            value={formData.subTasks?.join(", ")}
            onChange={(e) => handleChange("subTasks", e.target.value.split(","))}
            disabled={!isEditMode}
            placeholder="SubTasks (comma separated)"
          />

          <Input
            type="datetime-local"
            name="createdOn"
            value={formData.createdOn}
            disabled
          />
          <Input
            type="datetime-local"
            name="updatedTime"
            value={formData.updatedTime}
            disabled
          />

          {isEditMode && (
            <Button type="submit" className="w-full mt-2">
              Update
            </Button>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
