import { formatDate } from "../../utils/formatDate";
export default function RecentActivity({ items = [] }) {
  return (
    <div className="space-y-4">
      {items.slice(0, 5).map((x) => (
        <div className="flex items-center justify-between gap-3" key={x._id}>
          <div>
            <p className="text-sm font-bold">{x.title}</p>
            <p className="text-xs muted">
              {x.topic} · {x.platform}
            </p>
          </div>
          <div className="text-right">
            <span className="pill">{x.difficulty}</span>
            <p className="text-[10px] muted mt-1">{formatDate(x.solvedAt)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
