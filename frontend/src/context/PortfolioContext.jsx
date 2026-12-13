import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from "react";

import { getProjects } from "../services/projectService";
import api from "../services/api";

export const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");

  const [skills, setSkills] = useState([]);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [skillsError, setSkillsError] = useState("");

  const [education, setEducation] = useState([]);
  const [educationLoading, setEducationLoading] = useState(true);
  const [educationError, setEducationError] = useState("");

  const refreshProjects = useCallback(async () => {
    setProjectsLoading(true);
    setProjectsError("");

    try {
      const data = await getProjects();
      const list = Array.isArray(data)
        ? data
        : data?.projects;

      if (!Array.isArray(list)) {
        throw new Error("Invalid projects response.");
      }

      setProjects(list);
    } catch (error) {
      console.error("Projects loading failed:", error);
      setProjects([]);
      setProjectsError(
        error.response?.data?.message || "Unable to load projects."
      );
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  const refreshSkills = useCallback(async () => {
    setSkillsLoading(true);
    setSkillsError("");

    try {
      const { data } = await api.get("/skills");

      const list = Array.isArray(data)
        ? data
        : data?.skills || data?.items || [];

      setSkills(list);
    } catch (error) {
      console.error("Skills loading failed:", error);
      setSkills([]);
      setSkillsError(
        error.response?.data?.message || "Unable to load skills."
      );
    } finally {
      setSkillsLoading(false);
    }
  }, []);

  const refreshEducation = useCallback(async () => {
    setEducationLoading(true);
    setEducationError("");

    try {
      const { data } = await api.get("/content/education");

      const list = Array.isArray(data)
        ? data
        : data?.items || data?.education || data?.data || [];

      if (!Array.isArray(list)) {
        throw new Error("Invalid education response.");
      }

      setEducation(list);
    } catch (error) {
      console.error("Education loading failed:", error);
      setEducation([]);
      setEducationError(
        error.response?.data?.message || "Unable to load education."
      );
    } finally {
      setEducationLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProjects();
    refreshSkills();
    refreshEducation();
  }, [refreshProjects, refreshSkills, refreshEducation]);

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        setProjects,
        projectsLoading,
        projectsError,
        refreshProjects,

        skills,
        setSkills,
        skillsLoading,
        skillsError,
        refreshSkills,

        education,
        setEducation,
        educationLoading,
        educationError,
        refreshEducation,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}