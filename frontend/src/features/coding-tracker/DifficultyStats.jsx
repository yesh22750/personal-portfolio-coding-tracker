export default function DifficultyStats({ stats }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {[
        ["Easy", stats.easy, "#16866A"],
        ["Medium", stats.medium, "#C6A66B"],
        ["Hard", stats.hard, "#B97868"],
      ].map(([x, n, c]) => (
        <div key={x} className="bg-[#faf9f6] rounded-xl p-3">
          <div
            className="w-2 h-2 rounded-full mb-2"
            style={{ background: c }}
          />
          <p className="text-xs muted">{x}</p>
          <p className="display text-2xl font-extrabold">{n}</p>
        </div>
      ))}
    </div>
  );
}
