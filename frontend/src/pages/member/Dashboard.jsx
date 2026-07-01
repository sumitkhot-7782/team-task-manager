import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";
import api from "../../services/api";

import {
  FaTasks,
  FaClock,
  FaCheckCircle,
  FaSpinner,
  FaExclamationTriangle,
} from "react-icons/fa";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchDashboard();
    fetchTasks();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/dashboard/member");
      setDashboard(res.data.dashboard);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks/my");
      setTasks(res.data.tasks);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/tasks/status/${id}`, {
        status,
      });

      fetchTasks();
      fetchDashboard();

    } catch (error) {
      console.log(error);
    }
  };

  if (!dashboard) {
    return (
      <DashboardLayout>
        <h2 className="text-center text-2xl mt-20">
          Loading...
        </h2>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-8">
        My Dashboard
      </h1>

      {/* Dashboard Cards */}

      <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-5 mb-10">

        <DashboardCard
          title="My Tasks"
          value={dashboard.totalTasks}
          icon={<FaTasks />}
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
          title="Completed"
          value={dashboard.completedTasks}
          icon={<FaCheckCircle />}
        />

        <DashboardCard
          title="Overdue"
          value={dashboard.overdueTasks}
          icon={<FaExclamationTriangle />}
        />

      </div>

      {/* My Tasks */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {tasks.map((task) => (

          <div
            key={task._id}
            className="bg-white rounded-xl shadow p-5"
          >

            <h2 className="text-xl font-bold">
              {task.title}
            </h2>

            <p className="text-gray-600 mt-2">
              {task.description}
            </p>

            <div className="mt-4 space-y-2">

              <p>
                <strong>Priority:</strong> {task.priority}
              </p>

              <p>
                <strong>Due Date:</strong>{" "}
                {new Date(task.dueDate).toLocaleDateString()}
              </p>

              <div>

                <strong>Status:</strong>

                <select
                  className="border rounded px-2 py-1 ml-2"
                  value={task.status}
                  onChange={(e) =>
                    updateStatus(
                      task._id,
                      e.target.value
                    )
                  }
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

              </div>

            </div>

          </div>

        ))}

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;