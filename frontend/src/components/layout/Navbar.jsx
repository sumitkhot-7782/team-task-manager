import { FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between">

      <h2 className="text-2xl font-bold">
        Dashboard
      </h2>

      <div className="flex gap-5 items-center">

        <FaBell size={22} />

        <FaUserCircle size={32} />

      </div>

    </div>
  );
}

export default Navbar;