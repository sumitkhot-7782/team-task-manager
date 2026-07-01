import { motion } from "framer-motion";

function DashboardCard({ title, value, icon }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center"
    >
      <div>
        <h3 className="text-gray-500">{title}</h3>
        <h1 className="text-3xl font-bold mt-2">{value}</h1>
      </div>

      <div className="text-4xl text-indigo-600">
        {icon}
      </div>
    </motion.div>
  );
}

export default DashboardCard;