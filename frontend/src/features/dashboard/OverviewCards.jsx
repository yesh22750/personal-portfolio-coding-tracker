export default function OverviewCards({ stats }) {
  const items = [
    ["Problems solved", stats.total],
    ["Easy", stats.easy],
    ["Medium", stats.medium],
    ["Hard", stats.hard],
  ];
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {items.map(([t, v], i) => (
        <div className="card p-5" key={t}>
          <p className="text-xs muted">{t}</p>
          <p className="stat-number mt-2">{v}</p>
          <p className="text-[10px] text-[#16866A] mt-2">
            {i === 0 ? "Your logged progress" : "Across all logged topics"}
          </p>
        </div>
      ))}
    </div>
  );
}
