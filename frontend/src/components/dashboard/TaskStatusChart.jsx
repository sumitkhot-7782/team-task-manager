import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#f59e0b", "#3b82f6", "#10b981"];

function TaskStatusChart({ dashboard }) {
  const data = [
    {
      name: "Pending",
      value: dashboard.pendingTasks,
    },
    {
      name: "In Progress",
      value: dashboard.inProgressTasks,
    },
    {
      name: "Completed",
      value: dashboard.completedTasks,
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold mb-5">
        Task Status
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TaskStatusChart;