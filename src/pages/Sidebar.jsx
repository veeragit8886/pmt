import {
  LayoutDashboard,
  Target,
  CheckSquare,
  Play,
  Users,
  Calendar,
  Settings,
  PowerOff
} from "lucide-react";
import logo from "../assets/main colored logo (1).png";

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: Target },
  { id: "tasks", label: "Tasks", icon: CheckSquare },
  { id: "sprints", label: "Sprints", icon: Play },
  { id: "employees", label: "Team", icon: Users },
  { id: "calendar", label: "Calendar", icon: Calendar },
  { id: "settings", label: "Settings", icon: Settings },
  { id: "profile", label: "Profile", icon: PowerOff }
];

export default function Sidebar({ activeTab, onTabChange }) {
  return (
    <div className="w-40 bg-blue-600 shadow-sm min-h-screen ">
      <div className="flex items-center justify-center p-3 ">
        <img src={logo} alt="Logo" className="h-10 w-50 hover:opacity-80 transition" />
      </div>

      <nav className="mt-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center px-5 py-3 text-left transition-colors 
                ${isActive 
                  ? "bg-white text-blue-600 font-semibold border-r-4 border-blue-700" 
                  : "text-white hover:bg-blue-600 hover:text-blue-600"}`}
            >
              <Icon className="h-5 w-5 mr-3" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
