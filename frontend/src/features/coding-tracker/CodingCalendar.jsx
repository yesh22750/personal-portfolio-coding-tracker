import ActivityHeatmap from "../../components/charts/ActivityHeatmap";
export default function CodingCalendar({ items }) {
  return (
    <div className="card p-6">
      <h3 className="font-bold">Activity calendar</h3>
      <p className="text-xs muted mt-1 mb-5">
        Recent 12-week practice footprint
      </p>
      <ActivityHeatmap items={items} />
    </div>
  );
}
