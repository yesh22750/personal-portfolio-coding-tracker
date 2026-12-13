import { Icon } from "@iconify/react";
import { formatDate } from "../../utils/formatDate";
export default function ProblemCard({ item, onEdit, onDelete }) {
  return (
    <div className="card p-5 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-bold text-sm">{item.title}</h3>
          <span className="pill">{item.difficulty}</span>
        </div>
        <p className="text-xs muted mt-2">
          {item.platform} · {item.topic} · {formatDate(item.solvedAt)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          title="Edit"
          onClick={() => onEdit(item)}
          className="p-2 text-[#817970]"
        >
          <Icon icon="solar:pen-2-linear" />
        </button>
        <button
          title="Delete"
          onClick={() => onDelete(item)}
          className="p-2 text-[#b66a5b]"
        >
          <Icon icon="solar:trash-bin-trash-linear" />
        </button>
      </div>
    </div>
  );
}
