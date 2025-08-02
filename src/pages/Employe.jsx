import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";

// UI Components (assumed imports)
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Card, CardHeader, CardContent, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";

// Icons from lucide-react
import {Edit,MoreHorizontal,X,Plus,Upload,ChevronDown,CheckCircle,Clock,Eye,Circle} from "lucide-react";

// ========================================
// Constants & Utilities
// ========================================

/**
 * Status configuration
 */
const STATUS_CONFIG = {
  Available: { color: "bg-[#34c300]", text: "text-white", iconColor: "#52cf25" },
  Busy: { color: "bg-[#F5841A]", text: "text-white", iconColor: "#F5841A" },
  "On Leave": { color: "bg-[#D94F3A]", text: "text-white", iconColor: "#bf331e" },
  Offline: { color: "bg-gray-400", text: "text-white", iconColor: "gray" },
};

const STATUS_ICONS = Object.fromEntries(
  Object.entries(STATUS_CONFIG).map(([status, config]) => [
    status,
    <Circle
      key={status}
      className="h-3 w-3"
      style={{ fill: config.iconColor, color: config.iconColor }}
    />,
  ])
);

/**
 * Department mappings
 */
const DEPARTMENT_ROLES = {
  Development: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "DevOps Engineer"],
  Design: ["UI Designer", "UX Designer", "Graphic Designer", "Product Designer"],
  Tester: ["QA Engineer", "Test Engineer", "Software Tester", "Automation Tester"],
};

const DEPARTMENT_COLORS = {
  Development: "bg-blue-50 border-blue-200",
  Design: "bg-purple-50 border-purple-200",
  Tester: "bg-green-50 border-green-200",
  Other: "bg-gray-50 border-gray-200",
};

const DEPARTMENT_BADGE_COLORS = {
  Development: "bg-blue-100 text-blue-800",
  Design: "bg-purple-100 text-purple-800",
  Tester: "bg-green-100 text-green-800",
  Other: "bg-gray-100 text-gray-800",
};

const DEPARTMENT_BUTTON_STYLES = {
  All: {
    selected: "bg-gray-700 text-white",
    unselected: "border-gray-500 text-gray-700 hover:bg-gray-50",
  },
  Development: {
    selected: "bg-blue-600 text-white",
    unselected: "border-blue-500 text-blue-700 hover:bg-blue-50",
  },
  Design: {
    selected: "bg-purple-600 text-white",
    unselected: "border-purple-500 text-purple-700 hover:bg-purple-50",
  },
  Tester: {
    selected: "bg-green-600 text-white",
    unselected: "border-green-500 text-green-700 hover:bg-green-50",
  },
};

/**
 * Helper: Get department by role
 * @param {string} role
 * @returns {string}
 */
const getDepartmentByRole = (role) => {
  for (const [dept, roles] of Object.entries(DEPARTMENT_ROLES)) {
    if (roles.includes(role)) return dept;
  }
  return "Other";
};

// ========================================
// Dummy Data
// ========================================

const DUMMY_EMPLOYEES = [
  { id: 1, name: "Sai Kotesh", email: "saikotesh@example.com", role: "Frontend Developer", status: "Available", skills: ["React", "JavaScript", "CSS"], avatarImage: "/src/assets/saikotesh.webp" },
  { id: 2, name: "Aashish", email: "aashish@example.com", role: "Graphic Designer", status: "Busy", skills: ["Node.js", "Express", "MongoDB"], avatarImage: "/src/assets/Ashish1.jpeg" },
  { id: 3, name: "Sai Kiran", email: "saikiran@example.com", role: "Software Tester", status: "Available", skills: ["React", "JavaScript", "CSS"], avatarImage: "/src/assets/WhatsApp Image 2025-07-28 at 6.17.51 PM.jpeg" },
  { id: 4, name: "Priya Sharma", email: "priya@example.com", role: "UI Designer", status: "Available", skills: ["Figma", "Adobe XD", "Prototyping"], avatarImage: "/src/assets/priya.jpeg" },
  { id: 5, name: "Rajesh Kumar", email: "rajesh@example.com", role: "QA Engineer", status: "Busy", skills: ["Selenium", "Jest", "Cypress"], avatarImage: "/src/assets/rajesh.jpeg" },
];

const DUMMY_TASKS = [
  { id: 1, assigneeId: 1, projectId: 101, status: "In Progress" },
  { id: 2, assigneeId: 1, projectId: 101, status: "Done" },
  { id: 8, assigneeId: 1, projectId: 106, status: "In Progress" },
  { id: 9, assigneeId: 1, projectId: 107, status: "In Progress" },
  { id: 10, assigneeId: 1, projectId: 108, status: "In Progress" },
  { id: 3, assigneeId: 2, projectId: 102, status: "In Progress" },
  { id: 4, assigneeId: 2, projectId: 102, status: "Done" },
  { id: 5, assigneeId: 2, projectId: 103, status: "In Progress" },
  { id: 6, assigneeId: 4, projectId: 104, status: "In Progress" },
  { id: 7, assigneeId: 5, projectId: 105, status: "In Progress" },
  { id: 8, assigneeId: 3, projectId: 106, status: "In Progress" },
];

const DUMMY_PROJECTS = {
  101: { id: 101, name: "Project Alpha" },
  102: { id: 102, name: "Project Beta" },
  103: { id: 103, name: "Project Gamma" },
  104: { id: 104, name: "Project Delta" },
  105: { id: 105, name: "Project Epsilon" },
  106: { id: 106, name: "Project Zeta" },
  107: { id: 107, name: "Project Eta" },
  108: { id: 108, name: "Project Theta" },
  109: { id: 109, name: "Project Penta" },
};

// ========================================
// Components
// ========================================

/**
 * StatusBadge: Dropdown to change status
 */
const StatusBadge = ({ status, onStatusChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const clickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", clickOutside);
    return () => document.removeEventListener("mousedown", clickOutside);
  }, []);

  const config = STATUS_CONFIG[status];

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        type="button"
        className={`inline-flex items-center justify-between px-4 py-2 rounded-full text-sm font-medium w-[140px] ${config.color} ${config.text} cursor-pointer`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-2">
          {STATUS_ICONS[status]}
          {status}
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <ul className="absolute left-0 mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg z-50">
          {Object.keys(STATUS_CONFIG).map((s) => (
            <li key={s}>
              <button
                type="button"
                className={`w-full px-4 py-2 text-sm text-left flex items-center gap-2 hover:bg-gray-100 ${
                  s === status ? "font-bold" : "text-gray-700"
                }`}
                onClick={() => {
                  onStatusChange(s);
                  setIsOpen(false);
                }}
              >
                {STATUS_ICONS[s]}
                {s}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/**
 * StatusSelector: Grid of status buttons (used in modals)
 */
const StatusSelector = ({ currentStatus, onStatusChange }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
      <div className="grid grid-cols-2 gap-2">
        {Object.keys(STATUS_CONFIG).map((status) => {
          const config = STATUS_CONFIG[status];
          const isSelected = currentStatus === status;
          return (
            <button
              key={status}
              type="button"
              className={`px-3 py-2 rounded-md text-sm font-medium flex items-center justify-center ${
                isSelected
                  ? `${config.color} ${config.text} border-2`
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-300"
              }`}
              onClick={() => onStatusChange(status)}
            >
              <span className="mr-1">{STATUS_ICONS[status]}</span>
              {status}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/**
 * RoleSelect: Dropdown for role selection
 */
const RoleSelect = ({ currentRole, onRoleChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const allRoles = Object.values(DEPARTMENT_ROLES).flat();

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
      <button
        type="button"
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{currentRole || "Select role"}</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {allRoles.map((role) => (
            <li key={role}>
              <button
                type="button"
                className={`w-full px-3 py-2 text-left text-sm ${
                  role === currentRole ? "bg-blue-100 font-bold text-blue-800" : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => {
                  onRoleChange(role);
                  setIsOpen(false);
                }}
              >
                {role}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/**
 * AvatarUpload: Reusable avatar input
 */
const AvatarUpload = ({ src, alt, onChange, placeholder = "+" }) => (
  <div className="relative mb-2">
    <Avatar className="h-20 w-20 bg-gray-200">
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <AvatarFallback className="text-xl text-black">{alt?.charAt(0).toUpperCase() || placeholder}</AvatarFallback>
      )}
    </Avatar>
    <label className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-1 cursor-pointer">
      <Upload className="h-4 w-4 text-white" />
      <input type="file" accept="image/*" onChange={onChange} className="hidden" />
    </label>
  </div>
);

/**
 * Modal Wrapper
 */
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
};

/**
 * EditEmployeeModal
 */
const EditEmployeeModal = ({ isOpen, onClose, employee, onSave }) => {
  const [data, setData] = useState(employee);

  useEffect(() => setData(employee), [employee]);

  const handleChange = (field) => (e) => setData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setData((prev) => ({ ...prev, avatarImage: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    onSave(data);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Employee">
      <div className="space-y-4">
        <div className="flex flex-col items-center">
          <AvatarUpload src={data.avatarImage} alt={data.name} onChange={handleAvatarChange} />
          <p className="text-sm text-gray-500">Click to change avatar</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={data.name}
            onChange={handleChange("name")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={data.email}
            onChange={handleChange("email")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <RoleSelect currentRole={data.role} onRoleChange={(role) => setData((prev) => ({ ...prev, role }))} />
        <StatusSelector currentStatus={data.status} onStatusChange={(status) => setData((prev) => ({ ...prev, status }))} />
      </div>
      <div className="flex justify-end space-x-2 mt-6">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button className="bg-emerald-800 text-white" onClick={handleSubmit}>Save Changes</Button>
      </div>
    </Modal>
  );
};

/**
 * AddEmployeeModal
 */
const AddEmployeeModal = ({ isOpen, onClose, onAdd }) => {
  const [data, setData] = useState({
    name: "",
    email: "",
    role: "",
    status: "Available",
    skills: "",
    avatarImage: "",
  });

  const handleChange = (field) => (e) => setData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setData((prev) => ({ ...prev, avatarImage: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    const avatar = data.name?.charAt(0).toUpperCase() || "+";
    const skills = data.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    onAdd({ ...data, avatar, skills });
    setData({ name: "", email: "", role: "", status: "Available", skills: "", avatarImage: "" });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Employee">
      <div className="space-y-4">
        <div className="flex flex-col items-center">
          <AvatarUpload src={data.avatarImage} alt={data.name} onChange={handleAvatarChange} placeholder="+" />
          <p className="text-sm text-gray-500">Upload avatar</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={data.name}
            onChange={handleChange("name")}
            placeholder="Enter name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={data.email}
            onChange={handleChange("email")}
            placeholder="Enter email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <RoleSelect currentRole={data.role} onRoleChange={(role) => setData((prev) => ({ ...prev, role }))} />
        <StatusSelector currentStatus={data.status} onStatusChange={(status) => setData((prev) => ({ ...prev, status }))} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
          <input
            type="text"
            value={data.skills}
            onChange={handleChange("skills")}
            placeholder="React, JavaScript, CSS"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Separate with commas</p>
        </div>
      </div>
      <div className="flex justify-end space-x-2 mt-6">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button className="bg-[#2563EB] text-white" onClick={handleSubmit}>Add Employee</Button>
      </div>
    </Modal>
  );
};

/**
 * ProjectDetailsModal
 */
const ProjectDetailsModal = ({ isOpen, onClose, employee, projects }) => {
  const getProject = (id) => DUMMY_PROJECTS[id];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Projects - ${employee.name}`}>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {projects.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No projects assigned</p>
        ) : (
          projects.map((projectId) => {
            const project = getProject(projectId);
            const tasks = DUMMY_TASKS.filter(
              (t) => t.assigneeId === employee.id && t.projectId === projectId
            );

            return (
              <div key={projectId} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium">{project?.name || "Unnamed"}</h4>
                  <Badge variant="outline" className="text-xs">{tasks.length} tasks</Badge>
                </div>
                <div className="space-y-2">
                  {tasks.map((task) => (
                    <div key={task.id} className="flex items-center text-sm">
                      {task.status === "Done" ? (
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      ) : (
                        <Clock className="h-4 w-4 text-amber-500 mr-2" />
                      )}
                      <span>Task #{task.id} - {task.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="flex justify-end mt-6">
        <Button onClick={onClose}>Close</Button>
      </div>
    </Modal>
  );
};

/**
 * EmployeeCard
 */
const EmployeeCard = ({
  employee,
  activeTasks,
  completedTasks,
  projects,
  currentStatus,
  department,
  onStatusChange,
  onUpdate,
}) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    const closeMenu = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false);
    };
    document.addEventListener("mousedown", closeMenu);
    return () => document.removeEventListener("mousedown", closeMenu);
  }, []);

  const projectsToShow = projects.slice(0, 3);
  const remaining = projects.length - 3;

  const getProject = (id) => DUMMY_PROJECTS[id];

  return (
    <>
      <Card className="border-gray-200 hover:shadow-md transition-shadow h-full flex flex-col">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 flex-1">
              <Avatar className="h-12 w-12 bg-gray-200">
                {employee.avatarImage ? (
                  <img src={employee.avatarImage} alt={employee.name} className="h-full w-full object-cover" />
                ) : (
                  <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                )}
              </Avatar>
              <div>
                <CardTitle className="text-lg">{employee.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{employee.role}</p>
              </div>
            </div>
            <StatusBadge status={currentStatus} onStatusChange={onStatusChange} />
          </div>
        </CardHeader>

        <CardContent className="flex flex-col flex-grow">
          <div className="space-y-4 flex-grow">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Contact</p>
              <p className="text-sm truncate">{employee.email}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1">Skills</p>
              <div className="flex flex-wrap gap-1">
                {employee.skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="text-xs border text-black">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-lg font-bold text-blue-700">{activeTasks.length}</p>
                <p className="text-xs text-blue-500">Active</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-lg font-bold text-green-700">{completedTasks.length}</p>
                <p className="text-xs text-green-500">Completed</p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <p className="text-lg font-bold text-purple-700">{projects.length}</p>
                <p className="text-xs text-purple-500">Projects</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1">Current Projects</p>
              <div className="space-y-1">
                {projects.length === 0 ? (
                  <p className="text-sm text-gray-500 italic">None</p>
                ) : (
                  <>
                    {projectsToShow.map((id) => {
                      const project = getProject(id);
                      const count = DUMMY_TASKS.filter(t => t.assigneeId === employee.id && t.projectId === id).length;
                      return (
                        <div key={id} className="flex justify-between text-xs">
                          <span>{project?.name || "Unnamed"}</span>
                          <span className="text-muted-foreground">{count}</span>
                        </div>
                      );
                    })}
                    {remaining > 0 && (
                      <div className="flex justify-between items-center text-xs mt-1">
                        <span className="text-blue-600">+{remaining} more</span>
                        <Button
                          // variant="link"
                          size="xs"
                          className="text-blue-500 p-0 h-auto cursor-pointer"
                          onClick={() => setIsProjectOpen(true)}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 mt-auto">
            <Button variant="outline" size="sm" onClick={() => setIsEditOpen(true)}>
              <Edit className="h-3 w-3 mr-1" />
              {/* Edit */}
            </Button>
            <div className="relative" ref={menuRef}>
              <Button variant="outline" size="sm" onClick={() => setShowMenu((prev) => !prev)}>
                <MoreHorizontal className="h-3 w-3" />
              </Button>
              {showMenu && (
                <ul className="absolute right-0 mt-1 w-32 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  <li>
                    <button
                      type="button"
                      className="w-full px-4 py-2 text-sm text-left hover:bg-gray-100 border-b border-gray-100"
                      onClick={() => {
                        onStatusChange(currentStatus === "Available" ? "Offline" : "Available");
                        setShowMenu(false);
                      }}
                    >
                      {currentStatus === "Available" ? "Deactivate" : "Activate"}
                    </button>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <EditEmployeeModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        employee={employee}
        onSave={onUpdate}
      />

      <ProjectDetailsModal
        isOpen={isProjectOpen}
        onClose={() => setIsProjectOpen(false)}
        employee={employee}
        projects={projects}
      />
    </>
  );
};

// ========================================
// Main Team Component
// ========================================

const Team = () => {
  const [employees, setEmployees] = useState(DUMMY_EMPLOYEES);
  const [statuses, setStatuses] = useState(() =>
    Object.fromEntries(employees.map((e) => [e.id, e.status]))
  );
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("All");

  const handleStatusChange = useCallback((id, newStatus) => {
    setStatuses((prev) => ({ ...prev, [id]: newStatus }));
  }, []);

  const handleUpdateEmployee = useCallback((updated) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === updated.id ? updated : emp))
    );
    if (statuses[updated.id] !== updated.status) {
      setStatuses((prev) => ({ ...prev, [updated.id]: updated.status }));
    }
  }, [statuses]);

  const handleAddEmployee = useCallback((newEmp) => {
    const newId = Math.max(0, ...employees.map((e) => e.id)) + 1;
    setEmployees((prev) => [...prev, { ...newEmp, id: newId }]);
    setStatuses((prev) => ({ ...prev, [newId]: newEmp.status }));
  }, [employees]);

  const employeeData = useMemo(() => {
    return employees.map((emp) => {
      const tasks = DUMMY_TASKS.filter((t) => t.assigneeId === emp.id);
      const active = tasks.filter((t) => t.status !== "Done");
      const completed = tasks.filter((t) => t.status === "Done");
      const projects = [...new Set(tasks.map((t) => t.projectId))];
      const department = getDepartmentByRole(emp.role);
      return { employee: emp, activeTasks: active, completedTasks: completed, projects, currentStatus: statuses[emp.id], department };
    });
  }, [employees, statuses]);

  const filteredData = useMemo(() => {
    if (selectedDepartment === "All") return employeeData;
    return employeeData.filter((d) => d.department === selectedDepartment);
  }, [employeeData, selectedDepartment]);

  const getButtonStyle = (dept) => {
    const colors = DEPARTMENT_BUTTON_STYLES[dept] || DEPARTMENT_BUTTON_STYLES.All;
    return selectedDepartment === dept
      ? colors.selected
      : `border ${colors.unselected}`;
  };

  return (
    <div className="space-y-6 px-4 py-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold">Team Members</h2>
        <div className="flex flex-wrap gap-2">
          {["All", "Development", "Design", "Tester"].map((dept) => (
            <Button
              key={dept}
              className={`px-4 py-2 rounded-md ${getButtonStyle(dept)}`}
              onClick={() => setSelectedDepartment(dept)}
            >
              {dept}
            </Button>
          ))}
          <Button
            className="bg-[#2563EB] text-white flex items-center gap-2"
            onClick={() => setIsAddModalOpen(true)}
          >
            <Plus className="h-4 w-4" />
            Add Employee
          </Button>
        </div>
      </div>

      {selectedDepartment !== "All" && (
        <div className={`flex items-center p-4 rounded-lg ${DEPARTMENT_COLORS[selectedDepartment]}`}>
          <h2 className="text-xl font-bold">{selectedDepartment} Team</h2>
          <Badge className={`ml-2 ${DEPARTMENT_BADGE_COLORS[selectedDepartment]}`}>
            {filteredData.length} {filteredData.length === 1 ? "member" : "members"}
          </Badge>
        </div>
      )}

      {filteredData.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500">
            {selectedDepartment === "All"
              ? "No employees found. Add one to get started."
              : `No employees in ${selectedDepartment}.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((data) => (
            <EmployeeCard
              key={data.employee.id}
              {...data}
              onStatusChange={(status) => handleStatusChange(data.employee.id, status)}
              onUpdate={handleUpdateEmployee}
            />
          ))}
        </div>
      )}

      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddEmployee}
      />
    </div>
  );
};

export default Team;