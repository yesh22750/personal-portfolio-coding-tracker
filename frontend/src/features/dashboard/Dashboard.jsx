import { greeting } from "../../utils/formatDate";
import useAuth from "../../hooks/useAuth";
import useCoding from "../../hooks/useCoding";
import { getStats, getStreak } from "../../utils/calculations";

import OverviewCards from "./OverviewCards";
import RecentActivity from "./RecentActivity";
import QuickActions from "./QuickActions";
import ActivityHeatmap from "../../components/charts/ActivityHeatmap";
import LineChart from "../../components/charts/LineChart";

// Imported from the CodeKata completion report
const CODEKATA_STATS = {
  completed: 252,
  total: 258,
  highestProblemNumber: 263,
};

export default function Dashboard() {
  const { user } = useAuth();
  const { problems } = useCoding();

  const stats = getStats(problems);

  const completionRate = (
    (CODEKATA_STATS.completed / CODEKATA_STATS.total) *
    100
  ).toFixed(1);

  const chart = Array.from({ length: 7 }, (_, i) => ({
    day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
    solved: problems.filter(
      (p) => new Date(p.solvedAt || p.createdAt).getDay() === (i + 1) % 7,
    ).length,
  }));

  return (
    <div className="space-y-7 fade-up">
      {/* Welcome section */}
      <div>
        <p className="eyebrow">YOUR WORKSPACE</p>

        <h1 className="display text-3xl md:text-4xl font-extrabold mt-2">
          {greeting()}, {user?.name || "Yeshwanth"}.
        </h1>

        <p className="text-sm muted mt-2">
          A clear view of your progress, projects and practice.
        </p>
      </div>

      <QuickActions />

      {/* CodeKata achievement */}
      <section className="card p-6 md:p-7 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full bg-emerald-100/50 blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-700 text-lg">✦</span>

                <p className="eyebrow">CODEKATA ACHIEVEMENT</p>
              </div>

              <h2 className="display text-2xl md:text-3xl font-extrabold mt-3">
                Consistency builds expertise.
              </h2>

              <p className="text-sm muted mt-2">
                Your completed coding challenges from CodeKata.
              </p>
            </div>

            <span className="pill">Verified report summary</span>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
            <div>
              <p className="text-xs muted">Problems solved</p>

              <p className="display text-4xl font-extrabold mt-2">
                {CODEKATA_STATS.completed}
              </p>

              <p className="text-xs muted mt-1">Completed challenges</p>
            </div>

            <div>
              <p className="text-xs muted">Numbered entries</p>

              <p className="display text-4xl font-extrabold mt-2">
                {CODEKATA_STATS.total}
              </p>

              <p className="text-xs muted mt-1">In the CodeKata report</p>
            </div>

            <div>
              <p className="text-xs muted">Completion rate</p>

              <p className="display text-4xl font-extrabold mt-2 text-emerald-700">
                {completionRate}%
              </p>

              <p className="text-xs muted mt-1">Report completion</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-7">
            <div className="flex justify-between items-center text-xs muted mb-2">
              <span>Overall CodeKata progress</span>

              <span className="font-semibold">
                {CODEKATA_STATS.completed} / {CODEKATA_STATS.total}
              </span>
            </div>

            <div className="h-3 w-full rounded-full bg-emerald-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${completionRate}%`,
                  background: "linear-gradient(90deg, #176b49, #65a982)",
                }}
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-2 mt-5 text-xs muted">
            <span>
              Highest problem number: #{CODEKATA_STATS.highestProblemNumber}
            </span>

            <span>Keep learning. Keep solving.</span>
          </div>
        </div>
      </section>

      {/* Existing overview cards */}
      <OverviewCards stats={stats} />

      {/* Coding activity and recent problems */}
      <div className="grid xl:grid-cols-[1.4fr_.8fr] gap-5">
        <div className="card p-6">
          <div className="flex justify-between mb-6">
            <div>
              <h2 className="font-bold">Coding activity</h2>

              <p className="text-xs muted mt-1">
                Weekly snapshot of logged problems
              </p>
            </div>

            <span className="pill">{getStreak(problems)} day streak</span>
          </div>

          <LineChart data={chart} />
        </div>

        <div className="card p-6">
          <h2 className="font-bold">Recent problems</h2>

          <p className="text-xs muted mt-1 mb-6">
            Latest additions to your log
          </p>

          <RecentActivity items={problems} />
        </div>
      </div>

      {/* Consistency map */}
      <div className="card p-6">
        <h2 className="font-bold mb-2">Consistency map</h2>

        <p className="text-xs muted mb-5">
          Your last 12 weeks of manual DSA activity
        </p>

        <ActivityHeatmap items={problems} />
      </div>
    </div>
  );
}
