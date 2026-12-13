import { useState } from "react";
import usePortfolio from "../../hooks/usePortfolio";
import {
  saveProject,
  deleteProject,
} from "../../services/projectService";
import toast from "react-hot-toast";

const initialForm = {
  title: "",
  description: "",
  techStack: "React, Node.js",
  category: "Web Development",
  githubUrl: "",
  liveUrl: "",
  image: "",
  featured: false,
};

export default function ManageProjects() {
  const { projects = [], refreshProjects } = usePortfolio();

  const [form, setForm] = useState(initialForm);
  const [edit, setEdit] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEdit(null);
  };

  const save = async (e) => {
    e.preventDefault();

    const data = {
      ...form,
      techStack: form.techStack
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),

      githubUrl: form.githubUrl.trim(),
      repoUrl: form.githubUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      image: form.image.trim(),
    };

    try {
      setSaving(true);

      await saveProject(data, edit);
      await refreshProjects();

      resetForm();
      toast.success(edit ? "Project updated successfully!" : "Project added successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not save project. Check your backend connection and admin login."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (project) => {
    setEdit(project._id);

    setForm({
      title: project.title || "",
      description: project.description || "",
      techStack: (
        project.techStack ||
        project.technologies ||
        []
      ).join(", "),
      category: project.category || "Web Development",
      githubUrl: project.githubUrl || project.repoUrl || "",
      liveUrl: project.liveUrl || "",
      image: project.image || "",
      featured: project.featured || false,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const del = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    try {
      await deleteProject(id);
      await refreshProjects();

      if (edit === id) resetForm();

      toast.success("Project deleted successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not delete project."
      );
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <p className="eyebrow">PORTFOLIO MANAGEMENT</p>

        <h1 className="display text-3xl font-extrabold mt-2">
          Manage projects
        </h1>

        <p className="muted mt-2">
          Add, edit and manage your portfolio projects and their links.
        </p>
      </div>

      {/* Project Form */}
      <form
        className="card p-6 md:p-8 grid md:grid-cols-2 gap-5"
        onSubmit={save}
      >
        <div className="md:col-span-2">
          <h2 className="display text-xl font-bold">
            {edit ? "Edit project" : "Add a new project"}
          </h2>

          <p className="muted text-sm mt-1">
            Enter your project information below.
          </p>
        </div>

        {/* Project Name */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Project name *
          </label>

          <input
            className="field w-full"
            name="title"
            placeholder="Personal Portfolio"
            required
            value={form.title}
            onChange={handleChange}
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Category
          </label>

          <input
            className="field w-full"
            name="category"
            placeholder="Web Development"
            value={form.category}
            onChange={handleChange}
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-2">
            Project description *
          </label>

          <textarea
            className="field w-full min-h-28"
            name="description"
            placeholder="Describe what your project does..."
            required
            value={form.description}
            onChange={handleChange}
          />
        </div>

        {/* Technologies */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-2">
            Technologies
          </label>

          <input
            className="field w-full"
            name="techStack"
            placeholder="React, Node.js, MongoDB, Tailwind CSS"
            value={form.techStack}
            onChange={handleChange}
          />

          <p className="muted text-xs mt-2">
            Separate technologies using commas.
          </p>
        </div>

        {/* GitHub URL */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            GitHub Repository URL
          </label>

          <input
            className="field w-full"
            type="url"
            name="githubUrl"
            placeholder="https://github.com/username/project"
            value={form.githubUrl}
            onChange={handleChange}
          />
        </div>

        {/* Live URL */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Live Demo URL
          </label>

          <input
            className="field w-full"
            type="url"
            name="liveUrl"
            placeholder="https://your-project.vercel.app"
            value={form.liveUrl}
            onChange={handleChange}
          />
        </div>

        {/* Project Image */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-2">
            Project Image URL
          </label>

          <input
            className="field w-full"
            type="url"
            name="image"
            placeholder="https://example.com/project-image.jpg"
            value={form.image}
            onChange={handleChange}
          />
        </div>

        {/* Featured */}
        <label className="md:col-span-2 flex items-center gap-3 text-sm font-medium">
          <input
            type="checkbox"
            name="featured"
            checked={form.featured}
            onChange={handleChange}
          />

          Feature this project on my portfolio
        </label>

        {/* Buttons */}
        <div className="md:col-span-2 flex flex-wrap gap-3 pt-3">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : edit
                ? "Update project"
                : "Add project"}
          </button>

          {edit && (
            <button
              type="button"
              className="btn-secondary"
              onClick={resetForm}
            >
              Cancel editing
            </button>
          )}
        </div>
      </form>

      {/* Existing Projects */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="display text-xl font-bold">
            Existing projects
          </h2>

          <span className="badge">
            {projects.length} Projects
          </span>
        </div>

        {projects.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="muted">No projects added yet.</p>
          </div>
        ) : (
          projects.map((project) => (
            <div
              className="card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              key={project._id}
            >
              <div className="min-w-0">
                <h3 className="font-bold text-base">
                  {project.title}
                </h3>

                <p className="muted text-sm mt-1">
                  {project.category}
                </p>

                <div className="flex flex-wrap gap-3 mt-3 text-xs">
                  {(project.githubUrl || project.repoUrl) && (
                    <a
                      href={project.githubUrl || project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 underline"
                    >
                      GitHub ↗
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 underline"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => handleEdit(project)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => del(project._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}