export default function ProgressChart({ value = 0 }) {
  return (
    <div className="h-2 rounded-full bg-[#eeeae3] overflow-hidden">
      <div
        className="h-full bg-[#16866A] rounded-full"
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </div>
  );
}
