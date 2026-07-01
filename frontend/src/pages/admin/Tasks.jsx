import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../services/api";
import { FaEdit, FaTrash } from "react-icons/fa";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [members, setMembers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
const [filteredTasks, setFilteredTasks] = useState([]);


  const [formData, setFormData] = useState({
    title: "",
    description: "",
    project: "",
    assignedTo: "",
    priority: "Medium",
    dueDate: "",
  });

  useEffect(() => {
    fetchTasks();
    fetchProjects();
    fetchMembers();
  }, []);

  // ===============================
  // Fetch Tasks
  // ===============================
  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data.tasks);
setFilteredTasks(res.data.tasks);

    } catch (error) {
      console.log(error);
    }
  };


  const handleSearch = (value) => {
  setSearch(value);

  const filtered = tasks.filter((task) =>
    task.title.toLowerCase().includes(value.toLowerCase())
  );

  setFilteredTasks(filtered);
};



  // ===============================
  // Fetch Projects
  // ===============================
  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects");
      setProjects(res.data.projects);
    } catch (error) {
      console.log(error);
    }
  };

  // ===============================
  // Fetch Members
  // ===============================
  const fetchMembers = async () => {
    try {
      const res = await api.get("/users/members");
      setMembers(res.data.members);
    } catch (error) {
      console.log(error);
    }
  };

  // ===============================
  // Handle Form Change
  // ===============================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ===============================
  // Create Task
  // ===============================
  const createTask = async (e) => {
    e.preventDefault();

    try {
      await api.post("/tasks", formData);

      alert("Task Created Successfully");

      setFormData({
        title: "",
        description: "",
        project: "",
        assignedTo: "",
        priority: "Medium",
        dueDate: "",
      });

      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  // ===============================
  // Edit Task
  // ===============================
  const editTask = (task) => {
    setEditingId(task._id);

    setFormData({
      title: task.title,
      description: task.description,
      project: task.project._id,
      assignedTo: task.assignedTo._id,
      priority: task.priority,
      dueDate: task.dueDate.split("T")[0],
    });
  };

  // ===============================
  // Update Task
  // ===============================
  const updateTask = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/tasks/${editingId}`, formData);

      alert("Task Updated Successfully");

      setEditingId(null);

      setFormData({
        title: "",
        description: "",
        project: "",
        assignedTo: "",
        priority: "Medium",
        dueDate: "",
      });

      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  // ===============================
  // Delete Task
  // ===============================
  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${id}`);

      alert("Task Deleted Successfully");

      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  // ===============================
  // Update Status
  // ===============================
  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/tasks/status/${id}`, {
        status,
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          Task Management
        </h1>

        {/* ========================= */}
        {/* Task Form */}
        {/* ========================= */}

        <div className="bg-white shadow-lg rounded-xl p-6 mb-10">

          <h2 className="text-2xl font-semibold mb-5">
            {editingId ? "Update Task" : "Create Task"}
          </h2>

          <form
            onSubmit={editingId ? updateTask : createTask}
            className="grid md:grid-cols-2 gap-4"
          >

            <input
              type="text"
              name="title"
              placeholder="Task Title"
              className="border rounded-lg p-3"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="dueDate"
              className="border rounded-lg p-3"
              value={formData.dueDate}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              rows="3"
              placeholder="Task Description"
              className="border rounded-lg p-3 md:col-span-2"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <select
              name="project"
              className="border rounded-lg p-3"
              value={formData.project}
              onChange={handleChange}
              required
            >
              <option value="">Select Project</option>

              {projects.map((project) => (
                <option
                  key={project._id}
                  value={project._id}
                >
                  {project.name}
                </option>
              ))}
            </select>

            <select
              name="assignedTo"
              className="border rounded-lg p-3"
              value={formData.assignedTo}
              onChange={handleChange}
              required
            >
              <option value="">Assign Member</option>

              {members.map((member) => (
                <option
                  key={member._id}
                  value={member._id}
                >
                  {member.name}
                </option>
              ))}
            </select>

            <select
              name="priority"
              className="border rounded-lg p-3"
              value={formData.priority}
              onChange={handleChange}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button
              className="bg-indigo-600 text-white rounded-lg p-3 hover:bg-indigo-700"
            >
              {editingId ? "Update Task" : "Create Task"}
            </button>

          </form>

        </div>




        <div className="mb-6">
  <input
    type="text"
    placeholder="Search Task..."
    value={search}
    onChange={(e) => handleSearch(e.target.value)}
    className="w-full md:w-80 border rounded-lg p-3"
  />
</div>



        {/* ========================= */}
        {/* Task Cards */}
        {/* ========================= */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {tasks.map((task) => (

            <div
              key={task._id}
              className="bg-white shadow-lg rounded-xl p-6"
            >

              <h2 className="text-xl font-bold">
                {task.title}
              </h2>

              <p className="mt-2 text-gray-600">
                {task.description}
              </p>

              <div className="mt-4 space-y-2">

                <p>
                  <strong>Project:</strong>{" "}
                  {task.project?.name}
                </p>

                <p>
                  <strong>Assigned To:</strong>{" "}
                  {task.assignedTo?.name}
                </p>

                <p>
                  <strong>Priority:</strong>{" "}
                  {task.priority}
                </p>

                <div>
                  <strong>Status:</strong>{" "}

                  <select
                    value={task.status}
                    onChange={(e) =>
                      updateStatus(task._id, e.target.value)
                    }
                    className="border rounded px-2 py-1 ml-2"
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>

                </div>

              </div>

              <div className="flex gap-3 mt-6">

                <button
                  onClick={() => editTask(task)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
                >
                  <FaEdit />
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700"
                >
                  <FaTrash />
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Tasks;