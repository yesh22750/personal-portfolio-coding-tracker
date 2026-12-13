import { getStreak } from "../../utils/calculations";
export default function StreakTracker({ items }) {
  return (
    <div className="card p-5">
      <p className="text-xs muted">Current streak</p>
      <p className="display text-4xl font-extrabold mt-2">
        {getStreak(items)} <span className="text-sm font-semibold">days</span>
      </p>
      <p className="text-xs text-[#16866A] mt-2">
        Keep showing up consistently.
      </p>
    </div>
  );
}
