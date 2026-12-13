import SectionTitle from "../components/common/SectionTitle";
import usePortfolio from "../hooks/usePortfolio";
import Badge from "../components/common/Badge";

export default function Projects() {
  const {
    projects = [],
    projectsLoading,
    projectsError,
    refreshProjects,
  } = usePortfolio();

  return (
    <section className="section-pad">
      <div className="container-wide">

        <SectionTitle
          eyebrow="PORTFOLIO"
          title="Projects & experiments"
          description="A collection of work, experiments and things I've learned by building."
        />

        {/* Loading */}
        {projectsLoading ? (
          <div className="py-16 text-center">
            <p className="muted">Loading projects...</p>
          </div>
        ) : projectsError ? (
          /* Error */
          <div className="card p-6">
            <p className="text-amber-700">{projectsError}</p>

            <button
              className="btn-secondary mt-4"
              onClick={refreshProjects}
            >
              Try again
            </button>
          </div>
        ) : projects.length === 0 ? (
          /* Empty state */
          <div className="card p-10 text-center">
            <div className="text-4xl mb-4">✦</div>

            <h3 className="display text-xl font-bold">
              No projects yet
            </h3>

            <p className="muted mt-2">
              Projects will appear here once they are published.
            </p>
          </div>
        ) : (
          /* Projects */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {projects.map((project) => {
              const githubUrl =
                project.githubUrl || project.repoUrl || "";

              const liveUrl = project.liveUrl || "";

              const technologies =
                project.technologies || project.techStack || [];

              return (
                <article
                  className="card p-6 flex flex-col h-full"
                  key={project._id || project.title}
                >

                  {/* Project Image */}
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-44 w-full rounded-xl object-cover mb-5"
                    />
                  ) : (
                    <div className="h-44 rounded-xl bg-[#eaf1eb] grid place-items-center text-5xl text-[#16866A] mb-5">
                      ⌘
                    </div>
                  )}

                  {/* Category */}
                  <p className="eyebrow">
                    {project.category || "PROJECT"}
                  </p>

                  {/* Title */}
                  <h3 className="display font-extrabold text-xl mt-2">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm muted leading-6 mt-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  {technologies.length > 0 && (
                    <div className="flex gap-2 flex-wrap mt-4">
                      {technologies.map((technology, index) => (
                        <Badge key={`${technology}-${index}`}>
                          {technology}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Project Links */}
                  <div className="flex flex-wrap gap-3 mt-auto pt-6">

                    {liveUrl && (
                      <a
                        className="btn-primary text-sm inline-flex items-center gap-2"
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                        <span>↗</span>
                      </a>
                    )}

                    {githubUrl && (
                      <a
                        className="btn-secondary text-sm inline-flex items-center gap-2"
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                        <span>↗</span>
                      </a>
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