import { useState } from "react";



import * as data from "../lib/data";
import Sidebar from "./Sidebar";
import Header from "./Header";
import DashboardStats from "./Dashboard";
import RecentTasks from "./RecentTask";
import TeamWorkload from "./Team";
import TaskModal from "./TaskModel";
import Projects from "./Projects"
import Tasks from "./Task"
import Sprints from "./Sprints"
import Employees from "./Employe"


export default function ProjectManagementDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showTaskModal, setShowTaskModal] = useState(false);

  return (
    <div className="flex h-screen bg-[#F9FAFC]">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeTab={activeTab} />
      <main className="flex-1 overflow-auto p-6">
  {activeTab === "dashboard" && (
    <>
      <DashboardStats {...data} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div>
          <h4 className="font-bold mb-2">Recent Tasks</h4>
          <RecentTasks
            tasks={data.tasks}
            getEmployeeById={data.getEmployeeById}
            getProjectById={data.getProjectById}
            getPriorityColor={data.getPriorityColor}
            getStatusColor={data.getStatusColor}
          />
        </div>
        <div>
          <h4 className="font-bold mb-2">Team Workload</h4>
          <TeamWorkload
            employees={data.employees}
            tasks={data.tasks}
            getStatusColor1={data.getStatusColor1}
          />
        </div>
      </div>
    </>
  )}

  {activeTab === "projects" && <Projects />}
  {activeTab === "tasks" && <Tasks />}
  {activeTab === "sprints" && <Sprints />}
  {activeTab === "employees" && <Employees />}
  {/* Add more like calendar, settings, etc. as needed */}
</main>

        <TaskModal
          open={showTaskModal}
          onClose={() => setShowTaskModal(false)}
          projects={data.projects}
          sprints={data.sprints}
          employees={data.employees}
        />
      </div>
    </div>
  );
}
