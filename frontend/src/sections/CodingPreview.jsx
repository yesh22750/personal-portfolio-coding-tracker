import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import SectionTitle from "../components/common/SectionTitle";
import useCoding from "../hooks/useCoding";
import { getStats, getStreak } from "../utils/calculations";
import { CODEKATA_STATS } from "../utils/constants";
import ActivityHeatmap from "../components/charts/ActivityHeatmap";

export default function CodingPreview() {
  const { problems } = useCoding();
  const stats = getStats(problems);
  const streak = getStreak(problems);

  const metrics = [
    {
      label: "CodeKata completed",
      value: CODEKATA_STATS.completed,
      icon: "solar:cup-star-bold-duotone",
    },
    {
      label: "Report entries",
      value: CODEKATA_STATS.total,
      icon: "solar:document-text-bold-duotone",
    },
    {
      label: "Completion rate",
      value: `${CODEKATA_STATS.completionRate}%`,
      icon: "solar:chart-square-bold-duotone",
    },
    {
      label: "Manual coding streak",
      value: `${streak} days`,
      icon: "solar:fire-bold-duotone",
    },
  ];

  return (
    <section id="coding" className="section-pad">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between">
          <SectionTitle
            eyebrow="CONSISTENCY OVER PERFECTION"
            title="My coding journey."
            description="A transparent look at my CodeKata achievements and the coding practice I log."
          />

          <Link to="/dashboard/coding" className="btn-secondary mb-10">
            Open tracker
            <Icon icon="solar:arrow-up-right-linear" />
          </Link>
        </div>

        <div className="card p-7 md:p-9">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <div className="flex items-center gap-2 mb-2">
                  <Icon
                    icon={metric.icon}
                    className="text-[#176b49] text-lg"
                  />
                  <p className="text-xs muted">{metric.label}</p>
                </div>

                <p className="stat-number">{metric.value}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#f8f6ef] border border-[#eee9e1] p-5 mb-8">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-3">
              <div>
                <p className="font-bold text-sm">CodeKata achievement</p>
                <p className="text-xs muted mt-1">
                  Java · Verified report statistics
                </p>
              </div>

              <span className="text-sm font-bold text-[#176b49]">
                {CODEKATA_STATS.completionRate}% completed
              </span>
            </div>

            <div className="w-full h-2.5 rounded-full bg-[#e6e1d6] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#176b49]"
                style={{
                  width: `${CODEKATA_STATS.completionRate}%`,
                }}
              />
            </div>

            <p className="text-xs muted mt-3">
              {CODEKATA_STATS.completed} completed out of{" "}
              {CODEKATA_STATS.total} numbered entries.
            </p>
          </div>

          <div className="border-t border-[#eee9e1] pt-7">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
              <div>
                <p className="font-bold text-sm">Manual coding activity</p>
                <p className="text-xs muted mt-1">
                  Problems recorded in the personal tracker
                </p>
              </div>

              <span className="text-xs muted">
                {stats.total} manually logged
              </span>
            </div>

            <ActivityHeatmap items={problems} />
          </div>
        </div>
      </div>
    </section>
  );
}