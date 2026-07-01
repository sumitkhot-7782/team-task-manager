import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function OverviewChart({ dashboard }) {
  const data = [
    {
      name: "Projects",
      value: dashboard.totalProjects,
    },
    {
      name: "Tasks",
      value: dashboard.totalTasks,
    },
    {
      name: "Members",
      value: dashboard.totalMembers,
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold mb-5">
        Overview
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#4f46e5"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default OverviewChart;