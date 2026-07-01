import { useEffect, useState } from "react";
import api from "../../services/api";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { FaEdit, FaTrash } from "react-icons/fa";

function Projects() {
  const [projects, setProjects] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
const [filteredProjects, setFilteredProjects] = useState([]);


  useEffect(() => {
    fetchProjects();
  }, []);

  // Fetch all projects
  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects");
      setProjects(res.data.projects);
setFilteredProjects(res.data.projects);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch projects");
    }
  };


  const handleSearch = (value) => {
  setSearch(value);

  const filtered = projects.filter((project) =>
    project.name.toLowerCase().includes(value.toLowerCase())
  );

  setFilteredProjects(filtered);
};




  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  <div className="mb-6">
  <input
    type="text"
    placeholder="Search Project..."
    value={search}
    onChange={(e) => handleSearch(e.target.value)}
    className="w-full md:w-80 border rounded-lg p-3"
  />
</div>




  // Create project
  const createProject = async (e) => {
    e.preventDefault();

    try {
      await api.post("/projects", formData);

      alert("Project Created Successfully");

      setFormData({
        name: "",
        description: "",
      });

      fetchProjects();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  // Edit project
  const editProject = (project) => {
    setEditingId(project._id);

    setFormData({
      name: project.name,
      description: project.description,
    });
  };

  // Update project
  const updateProject = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/projects/${editingId}`, formData);

      alert("Project Updated Successfully");

      setEditingId(null);

      setFormData({
        name: "",
        description: "",
      });

      fetchProjects();
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  // Delete project
  const deleteProject = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/projects/${id}`);

      alert("Project Deleted Successfully");

      fetchProjects();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          Project Management
        </h1>

        {/* Create / Update Form */}

        <div className="bg-white rounded-xl shadow-lg p-6 mb-10">

          <h2 className="text-2xl font-semibold mb-5">

            {editingId ? "Update Project" : "Create Project"}

          </h2>

          <form
            onSubmit={
              editingId
                ? updateProject
                : createProject
            }
            className="space-y-5"
          >

            <input
              type="text"
              name="name"
              placeholder="Project Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <textarea
              rows="4"
              name="description"
              placeholder="Project Description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg transition"
            >
              {editingId ? "Update Project" : "Create Project"}
            </button>

          </form>

        </div>

        {/* Project List */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 text-lg">
              No Projects Found
            </div>
          ) : (
            filteredProjects.map((project) => (
              <div
                key={project._id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
              >

                <h2 className="text-xl font-bold mb-2">
                  {project.name}
                </h2>

                <p className="text-gray-600">
                  {project.description}
                </p>

                <div className="mt-4">

                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">

                    {project.status}

                  </span>

                </div>

                <div className="mt-6 flex gap-3">

                  <button
                    onClick={() => editProject(project)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                  >
                    <FaEdit />
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProject(project._id)}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                  >
                    <FaTrash />
                    Delete
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Projects;