import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FaHome,
  FaProjectDiagram,
  FaTasks,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

import { AuthContext } from "../../context/AuthContext";

function Sidebar() {
  const navigate = useNavigate();

  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-64 bg-indigo-700 text-white min-h-screen p-5">

      <h1 className="text-2xl font-bold mb-10">
        Team Manager
      </h1>

      <nav className="space-y-5">

        <NavLink
          to="/admin"
          className="flex items-center gap-3 hover:text-yellow-300"
        >
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink
          to="/projects"
          className="flex items-center gap-3 hover:text-yellow-300"
        >
          <FaProjectDiagram />
          Projects
        </NavLink>

        <NavLink
          to="/tasks"
          className="flex items-center gap-3 hover:text-yellow-300"
        >
          <FaTasks />
          Tasks
        </NavLink>

        <NavLink
          to="/profile"
          className="flex items-center gap-3 hover:text-yellow-300"
        >
          <FaUser />
          Profile
        </NavLink>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 hover:text-red-300 w-full text-left"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </nav>

    </div>
  );
}

export default Sidebar;