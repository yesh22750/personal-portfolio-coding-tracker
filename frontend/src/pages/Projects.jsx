import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import Badge from "../components/common/Badge";
import CodeAtmosphere from "../components/common/CodeAtmosphere";
import usePortfolio from "../hooks/usePortfolio";

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  const githubUrl = project.githubUrl || project.repoUrl || "";
  const liveUrl = project.liveUrl || "";
  const technologies = project.technologies || project.techStack || [];
  const description = project.description || "A project built through experimentation and continuous learning.";
  const details = project.details || project.longDescription || "";

  return (
    <motion.article
      className="project-modern-card flex flex-col h-full"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.3) }}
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
            <span aria-hidden="true">⌘</span>
            <small>BUILT WITH PURPOSE</small>
          </div>
        )}
        <span className="project-card-category">
          {project.category || "PROJECT"}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          {project.featured && (
            <span className="project-featured-label">FEATURED</span>
          )}
        </div>

        <p className="muted mt-3 leading-relaxed">{description}</p>

        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5">
            {technologies.map((technology) => (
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
                <p className="eyebrow mb-2">ABOUT THIS PROJECT</p>
                <p className="muted leading-relaxed">
                  {details || description}
                </p>
                {project.highlights?.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((item, itemIndex) => (
                      <li key={itemIndex} className="muted text-sm">
                        <span className="text-[#16866A] mr-2">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="project-details-button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
          >
            {expanded ? "Show less ↑" : "Explore project ↓"}
          </button>

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project-link-button"
            >
              Live Demo ↗
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="project-link-button"
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const {
    projects = [],
    projectsLoading,
    projectsError,
    refreshProjects,
  } = usePortfolio();

  return (
    <section className="section-pad projects-experience">
      <CodeAtmosphere />

      <div className="container-wide relative z-10">
        <SectionTitle
          eyebrow="SELECTED WORK & EXPERIMENTS"
          title="Projects built with curiosity."
          description="A collection of applications, experiments and ideas transformed into working projects."
        />

        {projectsLoading ? (
          <div className="py-20 text-center muted">
            Loading projects...
          </div>
        ) : projectsError ? (
          <div className="py-16 text-center">
            <p className="text-red-600 mb-4">
              Unable to load projects right now.
            </p>
            <button
              type="button"
              onClick={refreshProjects}
              className="project-details-button"
            >
              Try again
            </button>
          </div>
        ) : projects.length === 0 ? (
          <div className="py-20 text-center card">
            <p className="text-xl font-semibold">Projects are on the way.</p>
            <p className="muted mt-2">
              New work and experiments will appear here soon.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard
                key={project._id || project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
