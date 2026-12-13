import ProgressChart from "../../components/charts/ProgressChart";
export default function TopicProgress({ items = [] }) {
  const topics = [...new Set(items.map((x) => x.topic))];
  return (
    <div className="space-y-4">
      {topics.length ? (
        topics.map((t) => {
          const n = items.filter(
            (x) => x.topic === t && x.status === "Solved",
          ).length;
          return (
            <div key={t}>
              <div className="flex justify-between text-xs mb-2">
                <span className="font-semibold">{t}</span>
                <span className="muted">{n} solved</span>
              </div>
              <ProgressChart value={Math.min(100, n * 12)} />
            </div>
          );
        })
      ) : (
        <p className="text-xs muted">Topics appear here as you log problems.</p>
      )}
    </div>
  );
}
