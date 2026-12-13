import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import Badge from "../components/common/Badge";
import CodeAtmosphere from "../components/common/CodeAtmosphere";
import usePortfolio from "../hooks/usePortfolio";

const DOCUMIND_FRONTEND = "https://github.com/yesh22750/DocuMind-AI-Frontend";
const DOCUMIND_BACKEND = "https://github.com/yesh22750/documind-ai_backend";

function getProjectDescription(project) {
  const title = (project.title || "").toLowerCase();

  if (title.includes("documind")) {
    if (title.includes("backend")) {
      return "An AI-powered document Q&A backend built with Node.js, Express, MongoDB, Pinecone and RAG. Features document processing, embeddings, contextual retrieval and intelligent AI responses.";
    }

    return "An intelligent document conversation platform built with React. Upload PDFs, DOCX and TXT files, ask questions and receive context-aware answers powered by Retrieval-Augmented Generation.";
  }

  const description = (project.description || "")
    .replace(/^#+\s*/gm, "")
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_~]/g, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();

  return description.length > 175
    ? `${description.slice(0, 172).trim()}...`
    : description;
}

function getProjectLinks(project) {
  const title = (project.title || "").toLowerCase();
  const isDocuMind = title.includes("documind");

  if (!isDocuMind) {
    return [
      {
        label: "Live demo",
        url: project.liveUrl,
        icon: "solar:arrow-up-right-linear",
      },
      {
        label: "Source",
        url: project.githubUrl || project.repoUrl,
        icon: "mdi:github",
      },
    ].filter((link) => link.url);
  }

  return [
    {
      label: "Live demo",
      url: project.liveUrl,
      icon: "solar:arrow-up-right-linear",
    },
    {
      label: "Frontend Code",
      url: project.frontendRepoUrl || project.frontendUrl || DOCUMIND_FRONTEND,
      icon: "mdi:github",
    },
    {
      label: "Backend Code",
      url: project.backendRepoUrl || project.backendUrl || DOCUMIND_BACKEND,
      icon: "mdi:github",
    },
  ].filter((link) => link.url);
}

function FeaturedProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  const links = getProjectLinks(project);
  const technologies = project.techStack || project.technologies || [];

  return (
    <motion.article
      className="project-modern-card flex flex-col h-full"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="project-card-top">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="project-card-image"
            loading="lazy"
          />
        ) : (
          <div className="project-card-placeholder">
            <Icon icon="solar:window-frame-bold-duotone" />
            <small>BUILT WITH PURPOSE</small>
          </div>
        )}

        <span className="project-card-category">
          {project.category || "PROJECT"}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow">
            0{index + 1} / SELECTED PROJECT
          </span>

          <Icon
            icon="solar:arrow-up-right-linear"
            className="text-[#16866A] text-xl"
          />
        </div>

        <h3 className="display font-extrabold text-xl mt-3">
          {project.title}
        </h3>

        <p className="muted leading-6 mt-3">
          {getProjectDescription(project)}
        </p>

        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5">
            {technologies.slice(0, 5).map((technology) => (
              <Badge key={technology}>{technology}</Badge>
            ))}
          </div>
        )}

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              className="project-card-expanded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="pt-5 mt-5 border-t border-[#e8e2d5]">
                <p className="eyebrow mb-2">PROJECT OVERVIEW</p>
                <p className="muted leading-relaxed text-sm">
                  {project.details ||
                    project.longDescription ||
                    project.description ||
                    "More project information will be added soon."}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto pt-6">
          <button
            type="button"
            className="project-details-button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
          >
            {expanded ? "Show less ↑" : "Explore project ↓"}
          </button>

          {links.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-3 mt-5 pt-4 border-t border-[#eee9e1]">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16866A] hover:text-[#176b49] transition-colors"
                >
                  <Icon icon={link.icon} className="text-base" />
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedProjects() {
  const { projects = [], projectsLoading, projectsError } = usePortfolio();

  const visibleProjects = projects
    .filter((project) => project.featured !== false)
    .slice(0, 3);

  return (
    <section
      id="projects"
      className="section-pad projects-experience"
    >
      <CodeAtmosphere />

      <div className="container-wide relative z-10">
        <div className="flex justify-between items-end gap-4">
          <SectionTitle
            eyebrow="SELECTED WORK"
            title="Things I've built."
            description="A collection of applications and experiments that reflect my curiosity, creativity and hands-on development experience."
          />

          <Link
            to="/projects"
            className="hidden sm:flex btn-secondary mb-10"
          >
            All projects
            <Icon icon="solar:arrow-up-right-linear" />
          </Link>
        </div>

        {projectsLoading ? (
          <p className="muted py-8">Loading projects...</p>
        ) : projectsError ? (
          <p className="text-sm text-amber-700 py-6">
            {projectsError}
          </p>
        ) : visibleProjects.length === 0 ? (
          <div className="card p-8 text-center muted">
            No featured projects yet. Add projects from your admin dashboard.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, index) => (
              <FeaturedProjectCard
                key={project._id || project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}

        <div className="mt-8 sm:hidden">
          <Link to="/projects" className="btn-secondary">
            Explore all projects
            <Icon icon="solar:arrow-up-right-linear" />
          </Link>
        </div>
      </div>
    </section>
  );
}
