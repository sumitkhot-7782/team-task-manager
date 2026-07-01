import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";
import api from "../../services/api";
import TaskStatusChart from "../../components/dashboard/TaskStatusChart";
import OverviewChart from "../../components/dashboard/OverviewChart";


import {
  FaProjectDiagram,
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaSpinner,
  FaUsers,
  FaExclamationTriangle,
} from "react-icons/fa";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/dashboard/admin");
      setDashboard(res.data.dashboard);
    } catch (error) {
      console.log(error);
      alert("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center mt-20">
          <FaSpinner className="animate-spin text-5xl text-indigo-600" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <DashboardCard
          title="Projects"
          value={dashboard.totalProjects}
          icon={<FaProjectDiagram />}
        />

        <DashboardCard
          title="Tasks"
          value={dashboard.totalTasks}
          icon={<FaTasks />}
        />

        <DashboardCard
          title="Members"
          value={dashboard.totalMembers}
          icon={<FaUsers />}
        />

        <DashboardCard
          title="Completed"
          value={dashboard.completedTasks}
          icon={<FaCheckCircle />}
        />

        <DashboardCard
          title="Pending"
          value={dashboard.pendingTasks}
          icon={<FaClock />}
        />

        <DashboardCard
          title="In Progress"
          value={dashboard.inProgressTasks}
          icon={<FaSpinner />}
        />

        <DashboardCard
          title="Overdue"
          value={dashboard.overdueTasks}
          icon={<FaExclamationTriangle />}
        />

        <div className="grid lg:grid-cols-2 gap-6 mt-10">
  <TaskStatusChart dashboard={dashboard} />

  <OverviewChart dashboard={dashboard} />
</div>

      </div>
    </DashboardLayout>
  );
}

export default Dashboard;