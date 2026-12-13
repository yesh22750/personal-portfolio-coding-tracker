export default function WeeklyProgress({ items = [] }) {
  const count = items.filter(
    (x) =>
      Date.now() - new Date(x.solvedAt || x.createdAt).getTime() < 7 * 86400000,
  ).length;
  return (
    <div className="card p-5">
      <p className="text-xs muted">Last 7 days</p>
      <p className="display text-3xl font-extrabold mt-2">
        {count} <span className="text-sm font-semibold">logged</span>
      </p>
      <p className="text-xs muted mt-2">Manually recorded problems</p>
    </div>
  );
}
