// src/pages/Projects.jsx
import { useState, useRef, useEffect } from "react";
import { Target, Plus, CheckSquare, Users, Play, MoreHorizontal, UserPlus, Edit, X, Check, ChevronsUpDown, ChevronDown, Pencil, Eye, Search } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Select, SelectTrigger, SelectValue } from "@radix-ui/react-select";
import { SelectContent, SelectItem } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
// Sample Data
const initialProjects = [
    { id: 1, name: "Website Redesign", description: "Complete redesign of the company website with modern UI/UX", status: "Active", progress: 75, teamMembers: [1, 2, 3], startDate: "2024-01-01", endDate: "2024-01-30", platform: "Web", sprint: "Sprint 3", logo: null },
    { id: 2, name: "Mobile App", description: "Native mobile application for iOS and Android platforms", status: "Planning", progress: 25, teamMembers: [2, 4], startDate: "2024-02-01", endDate: "2024-03-15", platform: ["iOS", "Android"], sprint: "Sprint 1", logo: null },
    { id: 3, name: "API Integration", description: "Integration with third-party APIs for enhanced functionality", status: "Completed", progress: 100, teamMembers: [1, 2], startDate: "2023-12-01", endDate: "2023-12-20", platform: "Web", sprint: "Sprint 2", logo: null },
    { id: 4, name: "Web Application", description: "New web application for client management", status: "Active", progress: 50, teamMembers: [1, 3], startDate: "2024-01-15", endDate: "2024-02-15", platform: "Web Application", sprint: "Sprint 2", logo: null }
];
const employees = [
    { id: 1, name: "John Doe", avatar: "JD", status: "Available", designation: "Developer" },
    { id: 2, name: "Jane Smith", avatar: "JS", status: "Busy", designation: "Designer" },
    { id: 3, name: "Mike Johnson", avatar: "MJ", status: "Available", designation: "Developer" },
    { id: 4, name: "Sarah Wilson", avatar: "SW", status: "Available", designation: "Manager" }
];
const tasks = [
    { id: 1, projectId: 1, title: "Design landing page", status: "In Progress", assigneeId: 3 },
    { id: 2, projectId: 1, title: "Fix login bug", status: "To Do", assigneeId: 2 },
    { id: 3, projectId: 3, title: "Update docs", status: "Done", assigneeId: 1 },
    { id: 4, projectId: 2, title: "Mobile wireframes", status: "To Do", assigneeId: 3 }
];
const sprints = [
    { id: 1, projectId: 1, name: "Sprint 1 - Foundation", status: "Completed" },
    { id: 2, projectId: 1, name: "Sprint 2 - Core Features", status: "Active" },
    { id: 3, projectId: 2, name: "Sprint 1 - Planning", status: "Planning" }
];
// Helper Functions
const getEmployeeById = (id) => employees.find((emp) => emp.id === id);
const getAvatarInitials = (name) => name ? name.split(" ").length === 1 ? name.charAt(0).toUpperCase() : name.charAt(0).toUpperCase() + name.split(" ").pop().charAt(0).toUpperCase() : "";
const getStatusColor = (status, type = 'project') => {
    const colors = {
        project: {
            "Active": "bg-[#34C300]", "In Progress": "bg-[#F5841A]", "Planning": "bg-[#2563EB]", "Completed": "bg-[#28A745]"
        },
        task: {
            "Done": "bg-green-300 text-green-800", "In Progress": "bg-blue-300 text-blue-800", "To Do": "bg-yellow-300 text-gray-800"
        },
        sprint: {
            "Active": "bg-green-300 text-green-800", "Completed": "bg-gray-200 text-gray-800", "Planning": "bg-yellow-200 text-yellow-800"
        }
    };
    return colors[type][status] || "bg-gray-500";
};
const getStatusDotColor = (status) => {
    const colors = {
        "To Do": "#eab308", "In Progress": "#3b82f6", "Done": "#10b981", "Blocked": "#ef4444",
        "Planning": "#2563EB", "Active": "#34C300", "Completed": "#28A745"
    };
    return colors[status] || "#6b7280";
};
// Multi-select dropdown component
const MultiSelectDropdown = ({ options, selectedValues, onChange, placeholder }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const dropdownRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    const filteredOptions = options.filter(option =>
        option.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        option.designation.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const handleOptionChange = (optionId) => {
        onChange(selectedValues.includes(optionId)
            ? selectedValues.filter(id => id !== optionId)
            : [...selectedValues, optionId]);
    };
    return (
        <div className="relative" ref={dropdownRef}>
            <div className="w-full border outline-blue-500 px-3 py-2 rounded flex items-center justify-between cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <div className="flex flex-wrap gap-1">
                    {selectedValues.length === 0 ? (
                        <span className="text-gray-500">{placeholder || "Select options"}</span>
                    ) : (
                        selectedValues.map(id => {
                            const option = options.find(opt => opt.id === id);
                            return (
                                <span key={id} className="bg-blue-100 text-blue-800 px-2 py-1 rounded flex items-center">
                                    {option?.name}
                                    <button type="button" onClick={(e) => { e.stopPropagation(); onChange(selectedValues.filter(val => val !== id)); }} className="ml-1 text-blue-800 hover:text-blue-900">
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            );
                        })
                    )}
                </div>
                <ChevronsUpDown className="h-4 w-4 opacity-50" />
            </div>
            {isOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded shadow-lg">
                    <div className="p-2">
                        <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full border border-gray-300 rounded px-2 py-1" onClick={(e) => e.stopPropagation()} />
                    </div>
                    <div className="max-h-60 overflow-y-auto">
                        {filteredOptions.length === 0 ? (
                            <div className="px-3 py-2 text-gray-500">No options found</div>
                        ) : (
                            filteredOptions.map(option => (
                                <div key={option.id} className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center" onClick={() => handleOptionChange(option.id)}>
                                    <input type="checkbox" checked={selectedValues.includes(option.id)} onChange={() => {}} className="mr-2" />
                                    <div>
                                        <div className="font-medium">{option.name}</div>
                                        <div className="text-sm text-gray-500">{option.designation}</div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
// Platform selector component
const PlatformSelector = ({ selectedPlatforms, onChange }) => {
    const [platformType, setPlatformType] = useState(
        Array.isArray(selectedPlatforms) && selectedPlatforms.length > 1 ? "App" : 
        Array.isArray(selectedPlatforms) ? selectedPlatforms[0] : "Web"
    );
    
    const handlePlatformTypeChange = (type) => {
        setPlatformType(type);
        onChange(type !== "App" ? [type] : ["iOS", "Android"]);
    };
    
    const handleAppPlatformChange = (platform) => {
        onChange(selectedPlatforms.includes(platform)
            ? selectedPlatforms.filter(p => p !== platform)
            : [...selectedPlatforms, platform]);
    };
    
    return (
        <div className="space-y-3 bg-#F9FAFC">
            <div className="flex space-x-4">
                {["Web", "Web Application", "App"].map((type) => (
                    <label key={type} className="flex items-center space-x-2 cursor-pointer">
                        <input type="radio" name="platformType" checked={platformType === type} onChange={() => handlePlatformTypeChange(type)} className="form-radio" />
                        <span>{type}</span>
                    </label>
                ))}
            </div>
            
            {platformType === "App" && (
                <div className="flex space-x-4 ml-6">
                    {["iOS", "Android"].map((platform) => (
                        <label key={platform} className="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" checked={selectedPlatforms.includes(platform)} onChange={() => handleAppPlatformChange(platform)} className="form-checkbox" />
                            <span>{platform}</span>
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
};
// Platform filter component
const PlatformFilter = ({ selectedFilter, onChange }) => {
    const filters = ["All", "Web", "Web Application", "App"];
    
    return (
        <div className="flex space-x-2">
            {filters.map((filter) => (
                <button key={filter} className={`px-3 py-1 rounded text-sm outline text-gray-700 hover:bg-gray-300 ${selectedFilter === filter ? "" : "radius-10"}`} onClick={() => onChange(filter)}>
                    {filter}
                </button>
            ))}
        </div>
    );
};
// Status dropdown component
const StatusDropdown = ({ projectId, currentStatus, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    
    const statusOptions = [
        { value: "Active", color: "bg-[#34C300]" },
        { value: "In Progress", color: "bg-[#F5841A]" },
        { value: "Planning", color: "bg-[#2563EB]" },
        { value: "Completed", color: "bg-[#28A745]" }
    ];
    
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    
    return (
        <div className="relative inline-block" ref={dropdownRef}>
            <div className={`px-2 py-1 rounded text-white text-xs font-normal flex items-center cursor-pointer ${getStatusColor(currentStatus)}`} onClick={() => setIsOpen(!isOpen)}>
                {currentStatus}
                <ChevronDown className="ml-1 h-3 w-3" />
            </div>
            {isOpen && (
                <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-300 rounded shadow-lg z-10">
                    {statusOptions.map((option) => (
                        <div key={option.value} className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center" onClick={() => { onChange(projectId, option.value); setIsOpen(false); }}>
                            <div className={`w-3 h-3 rounded-full mr-2 ${option.color}`}></div>
                            <span>{option.value}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default function Projects() {
    const [projects, setProjects] = useState(initialProjects);
    const [selectedProject, setSelectedProject] = useState(null);
    const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [logoFile, setLogoFile] = useState(null);
    const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
    const [isAddSprintOpen, setIsAddSprintOpen] = useState(false);
    const [isAddTeamOpen, setIsAddTeamOpen] = useState(false);
    const [platformFilter, setPlatformFilter] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [projectTeamMembers, setProjectTeamMembers] = useState([]);
    
    const [newProjectForm, setNewProjectForm] = useState({
        name: "", status: "Planning", progress: 0, startDate: "", endDate: "",
        description: "", platform: "Web", sprint: "", teamMembers: []
    });
    
    const [editProjectForm, setEditProjectForm] = useState({
        name: "", status: "Planning", progress: 0, startDate: "", endDate: "",
        description: "", platform: "Web", sprint: "", teamMembers: []
    });
    
    const [newTaskForm, setNewTaskForm] = useState({
        title: "", status: "To Do", assigneeIds: [], projectId: ""
    });
    
    const [newSprintForm, setNewSprintForm] = useState({
        name: "", status: "Planning", projectId: ""
    });
    
    const [newTeamForm, setNewTeamForm] = useState({
        teamMembers: [""], status: "Available"
    });
    // Handle team member selection change
    const handleNewTeamMemberChange = (index, value) => {
        const newTeamMembers = [...newTeamForm.teamMembers];
        newTeamMembers[index] = value;
        setNewTeamForm({ ...newTeamForm, teamMembers: newTeamMembers });
    };
    
    const addNewTeamMemberDropdown = () => {
        setNewTeamForm({ ...newTeamForm, teamMembers: [...newTeamForm.teamMembers, ""] });
    };
    
    const removeNewTeamMemberDropdown = (index) => {
        const newTeamMembers = [...newTeamForm.teamMembers];
        newTeamMembers.splice(index, 1);
        setNewTeamForm({ ...newTeamForm, teamMembers: newTeamMembers });
    };
    
    const handleProjectStatusChange = (projectId, newStatus) => {
        setProjects(projects.map(project => 
            project.id === projectId ? { ...project, status: newStatus } : project
        ));
    };
    
    const handleCreateProject = (e) => {
        e.preventDefault();
        const newProject = {
            id: Date.now(),
            name: newProjectForm.name,
            description: newProjectForm.description,
            platform: newProjectForm.platform,
            sprint: newProjectForm.sprint,
            status: newProjectForm.status,
            progress: Number(newProjectForm.progress),
            startDate: newProjectForm.startDate,
            endDate: newProjectForm.endDate,
            teamMembers: newProjectForm.teamMembers,
            logo: logoFile ? URL.createObjectURL(logoFile) : null,
        };
        
        setProjects([...projects, newProject]);
        setIsNewProjectOpen(false);
        setLogoFile(null);
        setNewProjectForm({
            name: "", status: "Planning", progress: 0, startDate: "", endDate: "",
            description: "", platform: "Web", sprint: "", teamMembers: []
        });
    };
    
    const handleEditProject = (e) => {
        e.preventDefault();
        const updatedProject = {
            ...editingProject,
            name: editProjectForm.name,
            description: editProjectForm.description,
            platform: editProjectForm.platform,
            sprint: editProjectForm.sprint,
            status: editProjectForm.status,
            progress: Number(editProjectForm.progress),
            startDate: editProjectForm.startDate,
            endDate: editProjectForm.endDate,
            teamMembers: editProjectForm.teamMembers,
            logo: logoFile ? URL.createObjectURL(logoFile) : editingProject.logo || null,
        };
        
        setProjects(projects.map(p => p.id === editingProject.id ? updatedProject : p));
        setEditingProject(null);
        setLogoFile(null);
    };
    
    const handleCreateTask = (e) => {
        e.preventDefault();
        const newTasks = newTaskForm.assigneeIds.map(assigneeId => ({
            id: Date.now() + Math.random(),
            projectId: Number(newTaskForm.projectId),
            title: newTaskForm.title,
            status: newTaskForm.status,
            assigneeId: Number(assigneeId)
        }));
        
        tasks.push(...newTasks);
        setIsAddTaskOpen(false);
        setNewTaskForm({ title: "", status: "To Do", assigneeIds: [], projectId: "" });
    };
    
    const handleCreateSprint = (e) => {
        e.preventDefault();
        const newSprint = {
            id: Date.now(),
            projectId: Number(newSprintForm.projectId),
            name: newSprintForm.name,
            status: newSprintForm.status
        };
        
        sprints.push(newSprint);
        setIsAddSprintOpen(false);
        setNewSprintForm({ name: "", status: "Planning", projectId: "" });
    };
    
    const handleCreateTeam = (e) => {
        e.preventDefault();
        const selectedTeamMembers = newTeamForm.teamMembers
            .filter(id => id !== "")
            .map(Number);
        
        const updatedEmployees = employees.map(emp => {
            if (selectedTeamMembers.includes(emp.id)) {
                return { ...emp, status: newTeamForm.status };
            }
            return emp;
        });
        
        employees.splice(0, employees.length, ...updatedEmployees);
        setIsAddTeamOpen(false);
        setNewTeamForm({ teamMembers: [""], status: "Available" });
    };
    
    const handleUpdateProjectTeam = (e) => {
        e.preventDefault();
        const updatedProject = { ...selectedProject, teamMembers: projectTeamMembers };
        setProjects(projects.map(p => p.id === selectedProject.id ? updatedProject : p));
        setSelectedProject(updatedProject);
    };
    
    const openEditDialog = (project) => {
        setEditingProject(project);
        setEditProjectForm({
            name: project.name,
            status: project.status,
            progress: project.progress,
            startDate: project.startDate,
            endDate: project.endDate,
            description: project.description,
            platform: project.platform,
            sprint: project.sprint,
            teamMembers: project.teamMembers
        });
    };
    
    const openAddTaskDialog = (project) => {
        setNewTaskForm({ ...newTaskForm, projectId: project.id.toString() });
        setIsAddTaskOpen(true);
    };
    
    const openAddSprintDialog = (project) => {
        setNewSprintForm({ ...newSprintForm, projectId: project.id.toString() });
        setIsAddSprintOpen(true);
    };
    
    useEffect(() => {
        if (selectedProject) {
            setProjectTeamMembers(selectedProject.teamMembers);
        }
    }, [selectedProject]);
    
    const formatPlatform = (platform) => Array.isArray(platform) ? platform.join(", ") : platform;
    
    const filteredProjects = projects.filter(project => {
        let platformMatch = platformFilter === "All" || 
            (platformFilter === "App" ? Array.isArray(project.platform) && 
                project.platform.includes("iOS") && project.platform.includes("Android")
                : project.platform === platformFilter);
                
        let searchMatch = !searchTerm || 
            project.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
            project.description.toLowerCase().includes(searchTerm.toLowerCase());
            
        return platformMatch && searchMatch;
    });
    
    return (
        <div className="space-y-4 p-4 bg-#FFFEFE">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Projects</h2>
                <Button className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center" onClick={() => setIsNewProjectOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    New Project
                </Button>
            </div>
            
            {/* Search and Filter Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative w-full rounded-full md:w-1/3">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 rounded-full text-gray-400 h-4 w-4" />
                    <Input type="text" placeholder="Search projects..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 w-full radius-10" />
                </div>
                
                <div className="flex items-center justify-between">
                    <PlatformFilter selectedFilter={platformFilter} onChange={setPlatformFilter} />
                    <div className="text-sm text-gray-500 ml-4">
                        Showing {filteredProjects.length} of {projects.length} projects
                    </div>
                </div>
            </div>
            
            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2">
                {filteredProjects.map((project) => {
                    const teamMembers = project.teamMembers
                        .map((id) => getEmployeeById(id))
                        .filter(Boolean);
                    
                    const visibleTeamMembers = teamMembers.slice(0, 3);
                    const remainingTeamMembers = teamMembers.length - 3;
                    
                    return (
                        <Card key={project.id} className="border border-gray-200 hover:shadow-lg transition-shadow bg-white">
                            <CardHeader className="p-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        {project.logo && (
                                            <img src={project.logo} alt="Project Logo" className="h-10 w-10 rounded" />
                                        )}
                                        <CardTitle className="text-m">{project.name}</CardTitle>
                                    </div>
                                    <div className="flex">
                                        <Button size="sm" className="flex-1 text-blue-400" onClick={() => setSelectedProject(project)}>
                                            <Eye className="w-2 h-2" />
                                        </Button>
                                        <Button size="sm" className="flex items-center gap-1 text-gray-380" onClick={() => openEditDialog(project)}>
                                            <Pencil className="w-2 h-2" />
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="px-3">
                                <div className="flex justify-between items-center pb-2">
                                    <div className="flex items-center">
                                        <span className="text-xs text-muted-foreground mr-2">Platform:</span>
                                        <span className="text-sm font-medium">{formatPlatform(project.platform)}</span>
                                    </div>
                                    <StatusDropdown projectId={project.id} currentStatus={project.status} onChange={handleProjectStatusChange} />
                                </div>
                                
                                <div className="pb-2">
                                    <div className="flex items-center justify-between text-xs mb-1">
                                        <span>Progress</span>
                                        <span>{project.progress}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${project.progress}%` }}></div>
                                    </div>
                                </div>
                                
                                <div className="flex items-center">
                                    <span className="text-xs text-muted-foreground mr-2">Team:</span>
                                    <div className="flex items-center">
                                        {visibleTeamMembers.map((member) => (
                                            <Avatar key={member.id} className="h-6 w-6 bg-blue-100 text-blue-800 -ml-1 first:ml-0 border border-white">
                                                <AvatarFallback className="text-xs">
                                                    {getAvatarInitials(member.name)}
                                                </AvatarFallback>
                                            </Avatar>
                                        ))}
                                        {remainingTeamMembers > 0 && (
                                            <div className="h-6 w-6 rounded-full bg-gray-200 border border-white flex items-center justify-center -ml-1">
                                                <span className="text-xs text-gray-600">+{remainingTeamMembers}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
            
            {/* Project Details Modal */}
            {selectedProject && (
                <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                            <div className="flex items-center space-x-3">
                                {selectedProject.logo && (
                                    <img src={selectedProject.logo} alt="Project Logo" className="h-10 w-10 rounded" />
                                )}
                                <DialogTitle>{selectedProject.name}</DialogTitle>
                            </div>
                        </DialogHeader>
                        <Tabs defaultValue="tasks" className="w-full">
                            <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                                <TabsTrigger value="tasks" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Tasks</TabsTrigger>
                                <TabsTrigger value="sprints" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Sprints</TabsTrigger>
                                <TabsTrigger value="team" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Team</TabsTrigger>
                                <TabsTrigger value="overview" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Overview</TabsTrigger>
                            </TabsList>
                            
                            {/* Tasks Tab */}
                            <TabsContent value="tasks">
                                <div className="flex justify-between items-center mb-3">
                                    <h3 className="font-semibold">Tasks</h3>
                                    <Button onClick={() => openAddTaskDialog(selectedProject)} className="bg-blue-600 text-white">
                                        <Plus className="h-4 w-4 mr-1" /> Add Task
                                    </Button>
                                </div>
                                <div className="space-y-2">
                                    {tasks
                                        .filter((t) => t.projectId === selectedProject.id)
                                        .map((task) => {
                                            const assignee = getEmployeeById(task.assigneeId);
                                            return (
                                                <Card key={task.id} className="border border-gray-200">
                                                    <CardContent className="p-3">
                                                        <div className="flex justify-between">
                                                            <div>
                                                                <p className="font-medium">{task.title}</p>
                                                                <p className="text-sm text-muted-foreground">{assignee?.name}</p>
                                                            </div>
                                                            <Badge className={`flex items-center space-x-1`}>
                                                                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: getStatusDotColor(task.status) }} />
                                                                <span>{task.status}</span>
                                                            </Badge>
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            );
                                        })}
                                </div>
                            </TabsContent>
                            
                            {/* Sprints Tab */}
                            <TabsContent value="sprints">
                                <div className="flex justify-between items-center mb-3">
                                    <h3 className="font-semibold">Sprints</h3>
                                    <Button onClick={() => openAddSprintDialog(selectedProject)} className="bg-blue-600 text-white">
                                        <Plus className="h-4 w-4 mr-1" /> Add Sprint
                                    </Button>
                                </div>
                                <div className="space-y-2">
                                    {sprints
                                        .filter((s) => s.projectId === selectedProject.id)
                                        .map((sprint) => (
                                            <Card key={sprint.id} className="border border-gray-200">
                                                <CardContent className="p-3">
                                                    <div className="flex justify-between">
                                                        <div>
                                                            <p className="font-medium">{sprint.name}</p>
                                                            <p className="text-sm text-muted-foreground">{sprint.status}</p>
                                                        </div>
                                                        <Badge className={`flex items-center space-x-1`}>
                                                            <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: getStatusDotColor(sprint.status) }} />
                                                            <span>{sprint.status}</span>
                                                        </Badge>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                </div>
                            </TabsContent>
                            
                            {/* Team Tab */}
                            <TabsContent value="team">
                                <div className="flex justify-between items-center mb-3">
                                    <h3 className="font-semibold">Team Members</h3>
                                    <Button onClick={() => setIsAddTeamOpen(true)} className="bg-blue-600 text-white">
                                        <Plus className="h-4 w-4 mr-1" /> Add Team
                                    </Button>
                                </div>
                                
                                <div className="mb-4">
                                    <label className="block text-sm font-medium mb-2">Update Team Members</label>
                                    <MultiSelectDropdown
                                        options={employees}
                                        selectedValues={projectTeamMembers}
                                        onChange={setProjectTeamMembers}
                                        placeholder="Select team members"
                                    />
                                    <div className="mt-2 flex justify-end">
                                        <Button onClick={handleUpdateProjectTeam} className="bg-blue-600 text-white">
                                            Update Team
                                        </Button>
                                    </div>
                                </div>
                                
                                <div className="space-y-2">
                                    {selectedProject.teamMembers.map((memberId) => {
                                        const member = getEmployeeById(memberId);
                                        const memberTasks = tasks.filter(
                                            (t) => t.assigneeId === memberId && t.projectId === selectedProject.id
                                        );
                                        return (
                                            <Card key={memberId} className="border border-gray-200">
                                                <CardContent className="p-3">
                                                    <div className="flex justify-between items-center">
                                                        <div className="flex items-center space-x-3">
                                                            <Avatar className="bg-blue-100 text-blue-800">
                                                                <AvatarFallback>{getAvatarInitials(member?.name)}</AvatarFallback>
                                                            </Avatar>
                                                            <div>
                                                                <p className="font-medium">{member?.name}</p>
                                                                <p className="text-sm text-muted-foreground">{member?.designation} - {member?.status}</p>
                                                            </div>
                                                        </div>
                                                        <span className="text-sm">{memberTasks.length} tasks</span>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        );
                                    })}
                                </div>
                            </TabsContent>
                            
                            {/* Overview Tab */}
                            <TabsContent value="overview" className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <Card className="border-gray-200">
                                        <CardHeader>
                                            <CardTitle className="text-base">Project Stats</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-2">
                                            <div className="flex justify-between">
                                                <span>Status:</span>
                                                <Badge className={`flex items-center space-x-1`}>
                                                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: getStatusDotColor(selectedProject.status) }} />
                                                    <span>{selectedProject.status}</span>
                                                </Badge>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Platform:</span>
                                                <span>{formatPlatform(selectedProject.platform)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Sprint:</span>
                                                <span>{selectedProject.sprint}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Progress:</span>
                                                <span>{selectedProject.progress}%</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Tasks:</span>
                                                <span>{tasks.filter(t => t.projectId === selectedProject.id).length}</span>
                                            </div>
                                            <div className="flex justify-between">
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
                        </Tabs>
                    </DialogContent>
                </Dialog>
            )}
            
            {/* New Project Dialog */}
            <Dialog open={isNewProjectOpen} onOpenChange={setIsNewProjectOpen}>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Create New Project</DialogTitle>
                    </DialogHeader>
                    <form className="space-y-4" onSubmit={handleCreateProject}>
                        <div>
                            <label className="block text-sm font-medium">Project Title</label>
                            <input name="title" value={newProjectForm.name} onChange={(e) => setNewProjectForm({...newProjectForm, name: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium">Platform</label>
                            <PlatformSelector
                                selectedPlatforms={Array.isArray(newProjectForm.platform) ? newProjectForm.platform : [newProjectForm.platform]}
                                onChange={(platforms) => setNewProjectForm({...newProjectForm, platform: platforms.length === 1 ? platforms[0] : platforms})}
                            />
                        </div>
                        
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium">Status</label>
                                <select name="status" value={newProjectForm.status} onChange={(e) => setNewProjectForm({...newProjectForm, status: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded">
                                    <option value="">Select</option>
                                    <option value="Active">Active</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Planning">Planning</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>
                            <div className="flex-1">
                                <label className="block text-sm font-medium">Progress (%)</label>
                                <input name="progress" type="number" min="0" max="100" value={newProjectForm.progress} onChange={(e) => setNewProjectForm({...newProjectForm, progress: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                            </div>
                        </div>
                        
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium">Start Date</label>
                                <input type="date" name="startDate" value={newProjectForm.startDate} onChange={(e) => setNewProjectForm({...newProjectForm, startDate: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                            </div>
                            <div className="flex-1">
                                <label className="block text-sm font-medium">End Date</label>
                                <input type="date" name="endDate" value={newProjectForm.endDate} onChange={(e) => setNewProjectForm({...newProjectForm, endDate: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium">Sprint</label>
                            <input name="sprint" value={newProjectForm.sprint} onChange={(e) => setNewProjectForm({...newProjectForm, sprint: e.target.value})} className="w-full border outline-blue-500 px-3 py-2 rounded" />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium">Team Members</label>
                            <MultiSelectDropdown
                                options={employees}
                                selectedValues={newProjectForm.teamMembers}
                                onChange={(values) => setNewProjectForm({...newProjectForm, teamMembers: values})}
                                placeholder="Select team members"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium">Description</label>
                            <textarea name="description" value={newProjectForm.description} onChange={(e) => setNewProjectForm({...newProjectForm, description: e.target.value})} className="w-full border outline-blue-500 px-3 py-2 rounded" rows={3} />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium">Project Logo</label>
                            <input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files[0])} className="w-full" />
                        </div>
                        
                        <div className="mt-6 flex justify-end gap-4">
                            <button type="button" onClick={() => setIsNewProjectOpen(false)} className="px-4 py-2 rounded border border-gray-300">Cancel</button>
                            <button type="submit" className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Create Project</button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
            
            {/* Edit Project Dialog */}
            {editingProject && (
                <Dialog open={!!editingProject} onOpenChange={() => setEditingProject(null)}>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>Edit Project</DialogTitle>
                        </DialogHeader>
                        <form className="space-y-4" onSubmit={handleEditProject}>
                            <div>
                                <label className="block text-sm font-medium">Project Title</label>
                                <input name="title" value={editProjectForm.name} onChange={(e) => setEditProjectForm({...editProjectForm, name: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium">Platform</label>
                                <PlatformSelector
                                    selectedPlatforms={Array.isArray(editProjectForm.platform) ? editProjectForm.platform : [editProjectForm.platform]}
                                    onChange={(platforms) => setEditProjectForm({...editProjectForm, platform: platforms.length === 1 ? platforms[0] : platforms})}
                                />
                            </div>
                            
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium">Status</label>
                                    <select name="status" value={editProjectForm.status} onChange={(e) => setEditProjectForm({...editProjectForm, status: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded">
                                        <option value="">Select</option>
                                        <option value="Active">Active</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Planning">Planning</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium">Progress (%)</label>
                                    <input name="progress" type="number" min="0" max="100" value={editProjectForm.progress} onChange={(e) => setEditProjectForm({...editProjectForm, progress: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                                </div>
                            </div>
                            
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium">Start Date</label>
                                    <input type="date" name="startDate" value={editProjectForm.startDate} onChange={(e) => setEditProjectForm({...editProjectForm, startDate: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium">End Date</label>
                                    <input type="date" name="endDate" value={editProjectForm.endDate} onChange={(e) => setEditProjectForm({...editProjectForm, endDate: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium">Sprint</label>
                                <input name="sprint" value={editProjectForm.sprint} onChange={(e) => setEditProjectForm({...editProjectForm, sprint: e.target.value})} className="w-full border outline-blue-500 px-3 py-2 rounded" />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium">Team Members</label>
                                <MultiSelectDropdown
                                    options={employees}
                                    selectedValues={editProjectForm.teamMembers}
                                    onChange={(values) => setEditProjectForm({...editProjectForm, teamMembers: values})}
                                    placeholder="Select team members"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium">Description</label>
                                <textarea name="description" value={editProjectForm.description} onChange={(e) => setEditProjectForm({...editProjectForm, description: e.target.value})} className="w-full border outline-blue-500 px-3 py-2 rounded" rows={3} />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium">Project Logo</label>
                                <input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files[0])} className="w-full" />
                                {editingProject.logo && (
                                    <div className="mt-2">
                                        <img src={editingProject.logo} alt="Current Logo" className="h-16 w-16 object-contain" />
                                    </div>
                                )}
                            </div>
                            
                            <div className="mt-6 flex justify-end gap-4">
                                <button type="button" onClick={() => setEditingProject(null)} className="px-4 py-2 rounded border border-gray-300">Cancel</button>
                                <button type="submit" className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Update Project</button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            )}
            
            {/* Add Task Dialog */}
            <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Add New Task</DialogTitle>
                    </DialogHeader>
                    <form className="space-y-4" onSubmit={handleCreateTask}>
                        <div>
                            <label className="block text-sm font-medium">Task Title</label>
                            <input name="title" value={newTaskForm.title} onChange={(e) => setNewTaskForm({...newTaskForm, title: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                        </div>
                        
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium">Status</label>
                                <select name="status" value={newTaskForm.status} onChange={(e) => setNewTaskForm({...newTaskForm, status: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded">
                                    <option value="To Do">To Do</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Done">Done</option>
                                </select>
                            </div>
                            <div className="flex-1">
                                <label className="block text-sm font-medium">Assignees</label>
                                <MultiSelectDropdown
                                    options={employees}
                                    selectedValues={newTaskForm.assigneeIds}
                                    onChange={(values) => setNewTaskForm({...newTaskForm, assigneeIds: values})}
                                    placeholder="Select assignees"
                                />
                            </div>
                        </div>
                        
                        <div className="mt-6 flex justify-end gap-4">
                            <button type="button" onClick={() => setIsAddTaskOpen(false)} className="px-4 py-2 rounded border border-gray-300">Cancel</button>
                            <button type="submit" className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Add Task</button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
            
            {/* Add Sprint Dialog */}
            <Dialog open={isAddSprintOpen} onOpenChange={setIsAddSprintOpen}>
                <DialogContent className="max-w-2dl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Add New Sprint</DialogTitle>
                    </DialogHeader>
                    <form className="space-y-4" onSubmit={handleCreateSprint}>
                        <div>
                            <label className="block text-sm font-medium">Sprint Name</label>
                            <input name="name" value={newSprintForm.name} onChange={(e) => setNewSprintForm({...newSprintForm, name: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded" />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium">Status</label>
                            <select name="status" value={newSprintForm.status} onChange={(e) => setNewSprintForm({...newSprintForm, status: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded">
                                <option value="Planning">Planning</option>
                                <option value="Active">Active</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>
                        
                        <div className="mt-6 flex justify-end gap-4">
                            <button type="button" onClick={() => setIsAddSprintOpen(false)} className="px-4 py-2 rounded border border-gray-300">Cancel</button>
                            <button type="submit" className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Add Sprint</button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
            
            {/* Add Team Dialog */}
            <Dialog open={isAddTeamOpen} onOpenChange={setIsAddTeamOpen}>
                <DialogContent className="max-w-2dl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Add Team Members</DialogTitle>
                    </DialogHeader>
                    <form className="space-y-4" onSubmit={handleCreateTeam}>
                        <div>
                            <label className="block text-sm font-medium">Team Members</label>
                            <div className="space-y-2">
                                {newTeamForm.teamMembers.map((memberId, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <select value={memberId} onChange={(e) => handleNewTeamMemberChange(index, e.target.value)} className="flex-1 border outline-blue-500 px-3 py-2 rounded">
                                            <option value="">Select a team member</option>
                                            {employees.map((emp) => (
                                                <option key={emp.id} value={emp.id}>{emp.name} - {emp.designation}</option>
                                            ))}
                                        </select>
                                        {newTeamForm.teamMembers.length > 1 && (
                                            <button type="button" onClick={() => removeNewTeamMemberDropdown(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-full">
                                                <X className="h-4 w-4" />
                                            </button>
                                        )}
                                    </div>
                                ))}
                                <button type="button" onClick={addNewTeamMemberDropdown} className="flex items-center text-sm text-blue-600 hover:text-blue-800">
                                    <Plus className="h-4 w-4 mr-1" /> Add Team Member
                                </button>
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium">Status</label>
                            <select name="status" value={newTeamForm.status} onChange={(e) => setNewTeamForm({...newTeamForm, status: e.target.value})} required className="w-full border outline-blue-500 px-3 py-2 rounded">
                                <option value="Available">Available</option>
                                <option value="Busy">Busy</option>
                                <option value="Offline">Offline</option>
                                <option value="Active">Active</option>
                            </select>
                        </div>
                        
                        <div className="mt-6 flex justify-end gap-4">
                            <button type="button" onClick={() => setIsAddTeamOpen(false)} className="px-4 py-2 rounded border border-gray-300">Cancel</button>
                            <button type="submit" className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Add Team</button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}