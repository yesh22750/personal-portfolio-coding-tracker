import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import SectionTitle from "../components/common/SectionTitle";
import Badge from "../components/common/Badge";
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
        url: project.repoUrl,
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

export default function FeaturedProjects() {
  const { projects, projectsLoading, projectsError } = usePortfolio();

  const visibleProjects = projects
    .filter((project) => project.featured !== false)
    .slice(0, 3);

  return (
    <section id="projects" className="section-pad bg-white">
      <div className="container-wide">
        <div className="flex justify-between items-end gap-4">
          <SectionTitle
            eyebrow="SELECTED WORK"
            title="Things I've built."
            description="A few projects that reflect my curiosity and hands-on learning."
          />

          <Link to="/projects" className="hidden sm:flex btn-secondary mb-10">
            All projects
            <Icon icon="solar:arrow-up-right-linear" />
          </Link>
        </div>

        {projectsLoading ? (
          <p className="muted py-8">Loading projects…</p>
        ) : projectsError ? (
          <p className="text-sm text-amber-700 py-6">{projectsError}</p>
        ) : visibleProjects.length === 0 ? (
          <div className="card p-8 text-center muted">
            No featured projects yet. Add projects from your admin dashboard.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleProjects.map((project, index) => {
              const links = getProjectLinks(project);

              return (
                <article
                  key={project._id || project.title}
                  className="card overflow-hidden group"
                >
                  <div
                    className={`h-44 p-6 ${
                      index === 0
                        ? "bg-[#e7efe9]"
                        : index === 1
                          ? "bg-[#eee8dc]"
                          : "bg-[#f2e9e3]"
                    }`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      <div className="w-full h-full rounded-xl border border-white/70 grid place-items-center text-5xl text-[#16866A]">
                        <Icon icon="solar:window-frame-bold-duotone" />
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow">0{index + 1} / PROJECT</span>

                      <Icon
                        icon="solar:arrow-up-right-linear"
                        className="text-[#16866A]"
                      />
                    </div>

                    <h3 className="display font-extrabold text-xl mt-3">
                      {project.title}
                    </h3>

                    <p className="text-xs muted leading-6 mt-2 min-h-[72px]">
                      {getProjectDescription(project)}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {(project.techStack || [])
                        .slice(0, 4)
                        .map((technology) => (
                          <Badge key={technology}>{technology}</Badge>
                        ))}
                    </div>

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
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
