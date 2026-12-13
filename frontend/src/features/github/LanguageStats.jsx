export default function LanguageStats({ repos = [] }) {
  const counts = {};
  repos.forEach((r) => {
    if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
  });
  const rows = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  return (
    <div className="card p-6">
      <h3 className="font-bold mb-4">Languages across repositories</h3>
      {rows.length ? (
        rows.map(([name, n]) => (
          <div
            key={name}
            className="flex justify-between text-xs py-2 border-b border-[#f1ede5]"
          >
            <span>{name}</span>
            <span className="muted">{n} repos</span>
          </div>
        ))
      ) : (
        <p className="text-xs muted">No language data available yet.</p>
      )}
    </div>
  );
}
