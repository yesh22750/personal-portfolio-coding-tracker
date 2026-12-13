import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Projects from "../pages/Projects";
import ProjectDetails from "../pages/ProjectDetails";
import Skills from "../pages/Skills";
import Resume from "../pages/Resume";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "./ProtectedRoute";
import AdminShell from "../features/admin/AdminShell";
import Dashboard from "../features/dashboard/Dashboard";
import CodingTracker from "../features/coding-tracker/CodingTracker";
import GitHubDashboard from "../features/github/GitHubDashboard";
import ManageProjects from "../features/admin/ManageProjects";
import ManageSkills from "../features/admin/ManageSkills";
import ManageEducation from "../features/admin/ManageEducation";
import ManageExperience from "../features/admin/ManageExperience";
import ManageAchievements from "../features/admin/ManageAchievements";
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<AdminShell />}>
          <Route index element={<Dashboard />} />
          <Route path="coding" element={<CodingTracker />} />
          <Route path="github" element={<GitHubDashboard />} />
          <Route path="projects" element={<ManageProjects />} />
          <Route path="skills" element={<ManageSkills />} />
          <Route path="education" element={<ManageEducation />} />
          <Route path="experience" element={<ManageExperience />} />
          <Route path="achievements" element={<ManageAchievements />} />
          <Route
            path="settings"
            element={
              <div className="card p-8">
                <h1 className="display text-3xl font-extrabold">
                  Profile settings
                </h1>
                <p className="muted mt-3">
                  Admin account details are managed securely in the backend.
                </p>
              </div>
            }
          />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
