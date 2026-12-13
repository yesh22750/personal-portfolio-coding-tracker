import SectionTitle from "../components/common/SectionTitle";
import usePortfolio from "../hooks/usePortfolio";
import { Icon } from "@iconify/react";

export default function EducationSection() {
  const {
    education = [],
    educationLoading,
    educationError,
    refreshEducation,
    refreshPortfolio,
  } = usePortfolio();

  const handleRefresh = () => {
    if (refreshEducation) {
      refreshEducation();
    } else if (refreshPortfolio) {
      refreshPortfolio();
    }
  };

  return (
    <section className="section-pad bg-[#FAF9F6]">
      <div className="container-wide">

        <SectionTitle
          eyebrow="EDUCATION & TRAINING"
          title="My learning journey."
          description="My academic background and technical training."
        />

        {educationLoading ? (
          <div className="py-16 text-center muted">
            Loading education details...
          </div>
        ) : educationError ? (
          <div className="card p-6 text-center">
            <p className="text-amber-700">{educationError}</p>

            <button
              className="btn-secondary mt-4"
              onClick={handleRefresh}
            >
              Try again
            </button>
          </div>
        ) : education.length === 0 ? (
          <div className="card p-8 text-center">
            <h3 className="display text-xl font-bold">
              Education details coming soon
            </h3>
            <p className="muted mt-2">
              Education records will appear here once published.
            </p>
          </div>
        ) : (
          <div className="relative mx-auto max-w-4xl">

            <div className="absolute left-5 top-5 bottom-5 w-px bg-[#D9E8DD] md:left-7" />

            <div className="space-y-6">
              {education.map((item, index) => (
                <article
                  key={item._id || index}
                  className="relative pl-14 md:pl-20"
                >
                  <div className="absolute left-0 top-5 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#EAF3ED] text-[#16866A] md:h-14 md:w-14">
                    <Icon
                      icon={
                        index === 0
                          ? "solar:graduation-cap-bold"
                          : "solar:code-square-bold"
                      }
                      className="text-xl md:text-2xl"
                    />
                  </div>

                  <div className="card p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                    <p className="eyebrow">
                      {item.type || "EDUCATION & TRAINING"}
                    </p>

                    <h3 className="display mt-2 text-xl font-extrabold md:text-2xl">
                      {item.degree || item.qualification || item.title}
                    </h3>

                    <p className="mt-2 font-semibold text-[#16866A]">
                      {item.institution || item.school || item.organization}
                    </p>

                    {item.field && (
                      <p className="muted mt-2 text-sm">
                        Field: {item.field}
                      </p>
                    )}

                    {item.description && (
                      <p className="muted mt-3 text-sm leading-6">
                        {item.description}
                      </p>
                    )}

                    {(item.startDate || item.endDate || item.year) && (
                      <p className="muted mt-4 text-sm">
                        {item.startDate || item.year}
                        {item.endDate
                          ? ` — ${item.endDate}`
                          : ""}
                      </p>
                    )}

                    {item.status && (
                      <span className="mt-4 inline-flex rounded-full bg-[#EAF3ED] px-3 py-1 text-xs font-semibold text-[#16866A]">
                        {item.status}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}