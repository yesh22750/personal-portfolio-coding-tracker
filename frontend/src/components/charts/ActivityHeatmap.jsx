export default function ActivityHeatmap({ items = [] }) {
  const days = Array.from({ length: 84 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (83 - i));
    const n = items.filter(
      (x) =>
        new Date(x.solvedAt || x.createdAt).toDateString() ===
        date.toDateString(),
    ).length;
    return { date, n };
  });
  return (
    <div className="grid grid-rows-7 grid-flow-col gap-[4px] overflow-x-auto pb-2">
      {days.map((d, i) => (
        <div
          key={i}
          title={`${d.date.toDateString()}: ${d.n} solved`}
          className="w-[11px] h-[11px] rounded-[3px]"
          style={{
            background:
              d.n === 0
                ? "#f1eee8"
                : d.n === 1
                  ? "#b6d9c8"
                  : d.n === 2
                    ? "#6db697"
                    : "#16866A",
          }}
        />
      ))}
    </div>
  );
}
