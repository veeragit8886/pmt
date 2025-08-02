import React, { useState, useEffect, useRef } from "react";
import { projects, employees, sprints } from "../lib/data";
import TaskModel from "./TaskModel";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "../components/ui/select";
import { Search, ChevronDown, Eye, Pencil, Plus, Paperclip } from "lucide-react";
import { useTasks } from "../context/TasksContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";

function formatDateTime(dateStr) {
    if (!dateStr) return "N/A";
    try {
        return new Date(dateStr).toLocaleString();
    } catch {
        return dateStr;
    }
}

const priorityOptions = ["Low", "Medium", "High", "Critical"];
const statusOptions = [
    { value: "To Do", color: "bg-gray-300", textColor: "text-black" },
    { value: "In Progress", color: "bg-[#F5841A]", textColor: "text-white" },
    { value: "Done", color: "bg-green-400", textColor: "text-white" },
];

function getPriorityColor(priority) {
    switch (priority) {
        case "Critical":
            return "bg-[#FF0808]";
        case "High":
            return "bg-red-500";
        case "Medium":
            return "bg-yellow-500";
        case "Low":
            return "bg-green-500";
        default:
            return "bg-gray-500";
    }
}

function statusClass(status) {
    const obj = statusOptions.find((s) => s.value === status);
    if (!obj) return "bg-gray-300 text-black";
    return `${obj.color} ${obj.textColor}`;
}

function getEmployeeById(id) {
    return employees.find((emp) => emp.id === id);
}

function getProjectById(id) {
    return projects.find((proj) => proj.id === id);
}

// Status Dropdown Button + List
export function StatusDropdown({ currentStatus, onChange, disabled }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        function handleClickOutside(e) {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const current = statusOptions.find((opt) => opt.value === currentStatus) || statusOptions[0];

    if (disabled) {
        return (
            <button disabled className={`text-xs px-3 py-1 rounded border border-gray-300 cursor-default ${statusClass(currentStatus)}`}>
                {currentStatus}
            </button>
        );
    }

    return (
        <div className="relative inline-block text-sm" ref={ref}>
            <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className={`text-xs flex items-center gap-1 px-3 py-1 rounded border border-gray-300 cursor-pointer select-none ${statusClass(currentStatus)}`}
            >
                {currentStatus}
                <ChevronDown size={14} />
            </button>
            {open && (
                <div className="absolute right-0 w-40 mt-1 bg-white border border-gray-300 rounded shadow-lg z-50" role="listbox">
                    {statusOptions.map((opt) => (
                        <div
                            key={opt.value}
                            role="option"
                            tabIndex={0}
                            onClick={() => { onChange(opt.value); setOpen(false); }}
                            onKeyDown={(e) => { if (e.key === "Enter") { onChange(opt.value); setOpen(false); } }}
                            className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-100"
                        >
                            <span className={`w-3 h-3 rounded-full ${opt.color} border border-white`}></span>
                            <span className="text-black">{opt.value}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
// Priority Dropdown Button + List
export function PriorityDropdown({ currentPriority, onChange, disabled }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        function handleClickOutside(e) {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (disabled) {
        return (
            <button disabled className={`text-white text-xs flex items-center gap-1 px-3 py-1 rounded border border-gray-300 cursor-default ${getPriorityColor(currentPriority)}`}>
                {currentPriority}
            </button>
        );
    }

    return (
        <div className="relative inline-block text-sm" ref={ref}>
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`text-white text-xs flex items-center gap-1 px-3 py-1 rounded border border-gray-300 cursor-pointer select-none ${getPriorityColor(currentPriority)}`}
            >
                {currentPriority}
                <ChevronDown size={14} />
            </button>
            {open && (
                <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-300 rounded shadow-md z-50">
                    {priorityOptions.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => { onChange(opt); setOpen(false); }}
                            className="w-full text-left px-3 py-1 text-sm hover:bg-gray-100"
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}


export default function Tasks() {
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [projectFilter, setProjectFilter] = useState("all");
    const [priorityFilter, setPriorityFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [activeTab, setActiveTab] = useState("All");
    const [priorityDropdownOpen, setPriorityDropdownOpen] = useState(null);
    const [showSubtaskInput, setShowSubtaskInput] = React.useState(false);
    const [newSubtask, setNewSubtask] = React.useState("");
    // Additional states for subtasks input & file upload
    //   const [showSubtaskInput, setShowSubtaskInput] = React.useState(false);
    //   const [newSubtask, setNewSubtask] = React.useState("");
    const [attachedFiles, setAttachedFiles] = React.useState([]);


    // View/Edit dialog states:
    const [selectedTask, setSelectedTask] = useState(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [formData, setFormData] = useState({});
    const [selectedFile, setSelectedFile] = useState(null);

    const { tasks, addTask, updateTask } = useTasks();

    // Sync formData to the selectedTask (on open/change)
    useEffect(() => {
        if (selectedTask) setFormData(selectedTask);
        else setFormData({});
    }, [selectedTask]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    // Handlers
    const handlePriorityChange = (taskId, newPriority) => {
        updateTask(taskId, { priority: newPriority });
        setPriorityDropdownOpen(null);
    };

    const handleTaskStatusChange = (taskId, newStatus) => {
        updateTask(taskId, { status: newStatus });
    };

    const openViewDialog = (task) => {
        setSelectedTask(task);
        setIsEditMode(false);
    };

    const openEditDialog = (task) => {
        setSelectedTask(task);
        setIsEditMode(true);
    };

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.updatedTime) {
            formData.updatedTime = new Date().toISOString(); // Set updated time now if not present
        } else {
            formData.updatedTime = new Date().toISOString(); // Always update "updatedTime" on save
        }

        if (!formData.createdOn) {
            formData.createdOn = new Date().toISOString(); // Set created time if missing
        }

        if (selectedTask) {
            updateTask(selectedTask.id, formData); // Update the context/store
            setSelectedTask({ ...formData }); // Update the selectedTask with new data; triggers re-render
            setIsEditMode(false); // Switch to view mode
        }
    };


    // Filter tasks for lists
    const filteredTasks = tasks.filter((task) => {
        const projectMatch = projectFilter === "all" || task.projectId.toString() === projectFilter;
        const statusMatch = activeTab === "All" || task.status === activeTab;
        const priorityMatch = priorityFilter === "all" || task.priority === priorityFilter;
        const searchMatch =
            !searchTerm || task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
        return projectMatch && statusMatch && priorityMatch && searchMatch;
    });

    const handleCreateTask = (newTask) => addTask(newTask);

    // Add subtask handler in Tasks scope
    const handleAddSubtask = () => {
        if (newSubtask.trim() === "") return;
        const updated = formData.subtasks ? [...formData.subtasks, newSubtask.trim()] : [newSubtask.trim()];
        setFormData({ ...formData, subtasks: updated });
        setNewSubtask("");
        setShowSubtaskInput(false);
    };

    const getAvatarInitials = (name) => {
        if (!name) return "NA";
        const parts = name.split(" ");
        if (parts.length === 1) return parts[0][0].toUpperCase();
        return (parts[0][0] + parts[1][0]).toUpperCase();
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
                <h2 className="text-xl font-semibold">Tasks Page</h2>
                <Button onClick={() => setIsTaskModalOpen(true)} className="bg-black text-white hover:bg-gray-900">
                    + New Task
                </Button>
            </div>

            {/* Task creation modal */}
            <TaskModel open={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} projects={projects} sprints={sprints} employees={employees} onCreate={handleCreateTask} />

            {/* Filters */}
            <div className="flex flex-col md:flex-row md:items-center md:space-x-4 mb-6 space-y-4 md:space-y-0">
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search tasks..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>

                <Select onValueChange={setProjectFilter} value={projectFilter}>
                    <SelectTrigger className="w-48 bg-white text-black border-none focus:outline-none">
                        <SelectValue placeholder="Filter by project" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-black border-none">
                        <SelectItem value="all">All Projects</SelectItem>
                        {projects.map((p) => (
                            <SelectItem key={p.id} value={p.id.toString()}>
                                {p.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select onValueChange={setPriorityFilter} value={priorityFilter}>
                    <SelectTrigger className="w-36 bg-white text-black border-none focus:outline-none">
                        <SelectValue placeholder="Filter by priority" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-black border-none">
                        <SelectItem value="all">All Priorities</SelectItem>
                        {priorityOptions.map((p) => (
                            <SelectItem key={p} value={p}>
                                {p}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-4 bg-gray-100 rounded mb-4">
                {["All", "To Do", "In Progress", "Done"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-2 text-center font-medium transition-colors ${activeTab === tab ? "bg-blue-500 text-white" : "hover:bg-gray-200 text-gray-700"}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Task list */}
            <div className={activeTab === "All" ? "grid grid-cols-1 md:grid-cols-3 gap-6" : "space-y-4"}>
                {(activeTab === "All" ? ["To Do", "In Progress", "Done"] : [activeTab]).map((status) => (
                    <div key={status}>
                        <h3 className="font-semibold text-lg mb-2">
                            {status} ({filteredTasks.filter((t) => t.status === status).length})
                        </h3>
                        <div className={activeTab === "All" ? "space-y-4" : "flex flex-wrap gap-4"}>
                            {filteredTasks
                                .filter((task) => task.status === status)
                                .map((task) => {
                                    const assignee = getEmployeeById(task.assigneeId);
                                    const project = getProjectById(task.projectId);

                                    return (
                                        <Card
                                            key={task.id}
                                            className={`border border-gray-200 bg-white hover:shadow-lg transition-shadow ${activeTab === "All" ? "w-full" : "w-[400px]"}`}
                                        >
                                            <CardHeader className="p-3">
                                                <div className="flex justify-between items-start">
                                                    {/* Left */}
                                                    <div className="flex-1 pr-4">
                                                        <CardTitle className="text-base font-semibold">{task.title}</CardTitle>
                                                        <div className="flex items-center pt-4">
                                                            <span className="text-sm text-muted-foreground mr-2">Assignee:</span>
                                                            {assignee ? (
                                                                <Avatar className="h-6 w-6 bg-blue-100 text-blue-800 border border-white">
                                                                    <AvatarFallback className="text-xs">{getAvatarInitials(assignee.name)}</AvatarFallback>
                                                                </Avatar>
                                                            ) : (
                                                                <span className="text-xs text-muted-foreground">Unassigned</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    {/* Right */}
                                                    <div className="flex flex-col items-end space-y-2">
                                                        <div className="flex space-x-1">
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                className="text-blue-500 hover:bg-blue-50"
                                                                onClick={() => {
                                                                    setIsEditMode(false);
                                                                    openViewDialog(task);
                                                                }}
                                                            >
                                                                <Eye />
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                className="text-gray-500 hover:bg-gray-100"
                                                                onClick={() => {
                                                                    setIsEditMode(true);
                                                                    openEditDialog(task);
                                                                }}
                                                            >
                                                                <Pencil />
                                                            </Button>
                                                        </div>
                                                        <StatusDropdown
                                                            currentStatus={task.status}
                                                            onChange={(val) => handleTaskStatusChange(task.id, val)}
                                                            disabled={false}
                                                        />
                                                    </div>
                                                </div>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="mb-2">
                                                    <div className="flex justify-between text-xs mb-1">
                                                        <span>Progress</span>
                                                        <span>{project?.progress ?? 0}%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${project?.progress ?? 0}%` }} />
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <div className="text-xs">Project: {project?.name || "N/A"}</div>
                                                    <div className="relative flex items-center space-x-2">
                                                        <span className="text-xs">Priority:</span>
                                                        <button
                                                            onClick={() => setPriorityDropdownOpen(priorityDropdownOpen === task.id ? null : task.id)}
                                                            className={`text-white text-xs flex items-center gap-1 px-3 py-1 rounded select-none ${getPriorityColor(task.priority)}`}
                                                        >
                                                            {task.priority} <ChevronDown size={14} />
                                                        </button>
                                                        {priorityDropdownOpen === task.id && (
                                                            <div className="absolute right-0 top-full mt-1 w-32 bg-white border border-gray-300 rounded shadow-md z-30">
                                                                {priorityOptions.map((opt) => (
                                                                    <button
                                                                        key={opt}
                                                                        onClick={() => handlePriorityChange(task.id, opt)}
                                                                        className="w-full px-3 py-1 text-left text-sm hover:bg-gray-100"
                                                                    >
                                                                        {opt}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                        </div>
                    </div>
                ))}
            </div>

            {/* View/Edit Dialog */}
            <Dialog open={!!selectedTask} onOpenChange={() => setSelectedTask(null)}>
                <DialogContent
                    className={`overflow-y-auto max-w-3xl w-full p-0 md:p-8 rounded-lg ${isEditMode ? "h-[90vh] min-h-[600px]" : "h-[85vh] min-h-[500px]"
                        } flex flex-col`}
                    style={{
                        maxHeight: isEditMode ? "90vh" : "85vh",
                        minHeight: isEditMode ? 600 : 500,
                        width: "100%",
                        maxWidth: 800,
                    }}
                >

                    {/* Header: title and edit button */}
                    <div className="flex justify-between items-center px-6 border-b-1 border-bottom border-gray-200 border-opacity-50 border-t-0">
                        <h2 className="text-xl font-bold">{formData.title || "Untitled Task"}</h2>
                        {!isEditMode && (
                            <Button size="sm" variant="outline" onClick={() => setIsEditMode(true)}>
                                Edit
                            </Button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 px-6 pb-6 flex-1 overflow-y-auto">
                        {/* Row: Project name and Priority */}
                        <div className="flex justify-between items-center">
                            {/* Project Name */}
                            <div className="flex flex-col">
                                <label className="text-sm font-semibold mb-1">Project:</label>
                                {isEditMode ? (
                                    <Input
                                        name="project"
                                        value={formData.project || ""}
                                        onChange={(e) => handleChange("project", e.target.value)}
                                        placeholder="Project name"
                                    />
                                ) : (
                                    <span className="text-gray-900">{formData.project || "N/A"}</span>
                                )}
                            </div>

                            {/* Priority */}
                            <div className="flex flex-col items-end">
                                <label className="text-sm font-semibold mb-1">Priority:</label>
                                {isEditMode ? (
                                    <PriorityDropdown
                                        currentPriority={formData.priority || "Low"}
                                        onChange={(val) => handleChange("priority", val)}
                                        disabled={!isEditMode}
                                    />
                                ) : (
                                    <span
                                        className={`inline-block px-3 py-1 rounded font-semibold select-none ${getPriorityColor(formData.priority)}`}
                                    >
                                        {formData.priority || "N/A"}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Row: Assignees and Status */}
                        <div className="flex justify-between items-center">
                            {/* Assignees */}
                            <div className="flex flex-col">
                                <label className="text-sm font-semibold mb-1">Assignees:</label>

                                {isEditMode ? (
                                    <div className="flex items-center space-x-2">
                                        {/* Avatars */}
                                        {(formData.assignees || []).map((name, idx) => (
                                            <div
                                                key={`${name}-${idx}`}
                                                className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex justify-center items-center font-semibold"
                                            >
                                                {name.charAt(0).toUpperCase()}
                                            </div>
                                        ))}
                                        {/* Add assignee button (you can enhance this with modal or dropdown) */}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                // Temporary: just add a dummy name
                                                const newAssignees = formData.assignees ? [...formData.assignees, "New"] : ["New"];
                                                handleChange("assignees", newAssignees);
                                            }}
                                            className="w-8 h-8 rounded-full border border-gray-300 flex justify-center items-center cursor-pointer hover:bg-gray-100"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex space-x-2">
                                        {(formData.assignees || []).map((name, idx) => (
                                            <div
                                                key={`${name}-${idx}`}
                                                className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex justify-center items-center font-semibold"
                                                title={name}
                                            >
                                                {name.charAt(0).toUpperCase()}
                                            </div>
                                        ))}
                                        {(!formData.assignees || formData.assignees.length === 0) && <span className="text-gray-600">No assignees</span>}
                                    </div>
                                )}
                            </div>

                            {/* Status */}
                            <div className="flex flex-col items-end">
                                <label className="text-sm font-semibold mb-1">Status:</label>
                                {isEditMode ? (
                                    <StatusDropdown
                                        currentStatus={formData.status || "To Do"}
                                        onChange={(val) => handleChange("status", val)}
                                        disabled={!isEditMode}
                                    />
                                ) : (
                                    <span className={`inline-block px-3 py-1 rounded font-semibold select-none ${statusClass(formData.status)}`}>
                                        {formData.status || "N/A"}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Progress Section */}
                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-1">Progress:</label>

                            {isEditMode ? (
                                <input
                                    name="progress"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={formData.progress ?? ""}
                                    onChange={(e) => handleChange("progress", e.target.value)}
                                    required
                                    className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            ) : (
                                <div>
                                    {/* Number aligned right above the pill */}
                                    <div className="text-sm font-semibold text-right mb-1">
                                        {formData.progress ?? 0}%
                                    </div>

                                    {/* Progress pill below the number */}
                                    <div className="w-full h-3 bg-blue-100 rounded-full overflow-hidden relative">
                                        <div
                                            className="h-full bg-blue-600 rounded-full transition-all duration-300"
                                            style={{ width: `${formData.progress ?? 0}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>


                        {/* Estimated time and Dates */}
                        <div className="flex space-x-6">
                            <div className="flex flex-col">
                                <label className="text-sm font-semibold mb-1">Estimated Time:</label>
                                {isEditMode ? (
                                    <Input
                                        name="estimatedTime"
                                        value={formData.estimatedTime || ""}
                                        onChange={(e) => handleChange("estimatedTime", e.target.value)}
                                        placeholder="e.g. 4h 30m"
                                    />
                                ) : (
                                    <span className="text-gray-900">{formData.estimatedTime || "N/A"}</span>
                                )}
                            </div>

                            <div className="flex flex-col">
                                <label className="text-sm font-semibold mb-1">Start Date:</label>
                                {isEditMode ? (
                                    <Input
                                        type="date"
                                        name="startDate"
                                        value={formData.startDate || ""}
                                        onChange={(e) => handleChange("startDate", e.target.value)}
                                    />
                                ) : (
                                    <span className="text-gray-900">{formData.startDate || "N/A"}</span>
                                )}
                            </div>

                            <div className="flex flex-col">
                                <label className="text-sm font-semibold mb-1">End Date:</label>
                                {isEditMode ? (
                                    <Input
                                        type="date"
                                        name="endDate"
                                        value={formData.endDate || ""}
                                        onChange={(e) => handleChange("endDate", e.target.value)}
                                    />
                                ) : (
                                    <span className="text-gray-900">{formData.endDate || "N/A"}</span>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="text-sm font-semibold mb-1">Description:</label>
                            {isEditMode ? (
                                <Textarea
                                    name="description"
                                    placeholder="Write about the Task detailes"
                                    value={formData.description || ""}
                                    onChange={(e) => handleChange("description", e.target.value)}
                                    className="resize-y "
                                />
                            ) : (
                                <p className="whitespace-pre-wrap text-gray-900">{formData.description || "No description"}</p>
                            )}
                        </div>


                        <div className="flex gap-4 ">
                            <div className="flex flex-col">

                                <label className="text-sm font-semibold mb-2">
                                    SubTasks:
                                    {!isEditMode && formData.subtasks?.length > 0 && (
                                        <span className="ml-1 text-gray-500 font-normal">
                                            ({formData.subtasks.length})
                                        </span>
                                    )}
                                </label>

                                {isEditMode && (
                                    <button
                                        type="button"
                                        onClick={() => setShowSubtaskInput(!showSubtaskInput)}
                                        className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                    >
                                        {showSubtaskInput ? "Cancel" : "+ Add Subtask"}
                                    </button>
                                )}


                                {isEditMode && showSubtaskInput && (
                                    <div className="flex space-x-2 mb-2 pt-2">
                                        <input
                                            type="text"
                                            value={newSubtask}
                                            onChange={(e) => setNewSubtask(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" && newSubtask.trim()) {
                                                    e.preventDefault();
                                                    handleAddSubtask();
                                                }
                                            }}
                                            placeholder="Enter new subtask"
                                            className="flex-grow rounded border border-gray-300 px-2 py-1"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAddSubtask}
                                            className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700"
                                        >
                                            Add
                                        </button>
                                    </div>
                                )}

                                {formData.subtasks && formData.subtasks.length > 0 ? (
                                    <ul className="list-disc pl-5 text-gray-900 mb-4">
                                        {formData.subtasks.map((sub, idx) => (
                                            <li key={idx}>{sub}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-gray-600 text-sm">
                                        {isEditMode ? "No subtasks yet." : "No subtasks"}
                                    </p>
                                )}
                            </div>

                            {/* Sprint */}
                            <div className="w-40">
                                <label className="text-sm font-semibold">Sprint:</label>
                                {isEditMode ? (
                                    <Select
                                        name="sprint"
                                        value={formData.sprint || ""}
                                        onValueChange={(value) => handleChange("sprint", value)}

                                    >
                                        <SelectTrigger className="w-full mt-1 bg-white border-1">
                                            <SelectValue placeholder="Select Sprint" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white border border-gray-200 shadow-md">
                                            <SelectItem value="Foundation Sprint">Foundation Sprint</SelectItem>
                                            <SelectItem value="Core Features">Core Features</SelectItem>
                                            <SelectItem value="Felxible Sprint">Finishing Sprint</SelectItem>
                                        </SelectContent>
                                    </Select>
                                ) : (
                                    <span className="text-gray-900 inline-block text-sm ">{formData.sprint || "N/A"}</span>
                                )}
                            </div>


                        </div>


                        {/* Subtasks toggle + list */}
                        <div>


                            {/* Attach File */}
                            {isEditMode && (
                                <div className="mt-2 w-full">
                                    <label className="text-sm font-semibold mb-1 block">Attach files:</label>

                                    <div className="w-full">
                                        <button
                                            type="button"
                                            onClick={() => document.getElementById("fileInput").click()}
                                            className="w-full px-4 py-2 bg-gray-100 text-gray-800 rounded-md border border-gray-300 hover:bg-gray-200"
                                        >
                                            Upload Files
                                        </button>

                                        <input
                                            id="fileInput"
                                            type="file"
                                            multiple
                                            onChange={handleFileChange}
                                            className="hidden"
                                        />
                                    </div>
                                </div>
                            )}

                        </div>

                        {/* Updated and Created times */}
                        {!isEditMode && (
                            <div className="flex justify-between text-gray-600 text-sm mt-6">
                                <div>
                                    <div className="font-semibold">Updated on</div>
                                    <div>{formData.updatedTime ? new Date(formData.updatedTime).toLocaleString() : "N/A"}</div>
                                </div>
                                <div>
                                    <div className="font-semibold">Created on</div>
                                    <div>{formData.createdOn ? new Date(formData.createdOn).toLocaleString() : "N/A"}</div>
                                </div>
                            </div>
                        )}


                        {/* Submit button */}
                        {isEditMode && (
                            <div className="mt-6">
                                <Button type="submit" className="w-full px-3 py-2 text-lg bg-blue-600 text-white">
                                    Update Task
                                </Button>
                            </div>
                        )}
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}