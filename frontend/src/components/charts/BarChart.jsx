import {
  ResponsiveContainer,
  BarChart as ReBar,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
export default function BarChart({ data = [] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <ReBar data={data}>
          <XAxis dataKey="topic" tick={{ fontSize: 10 }} />
          <YAxis tick={{ fontSize: 10 }} />
          <Tooltip />
          <Bar dataKey="count" fill="#16866A" radius={[6, 6, 0, 0]} />
        </ReBar>
      </ResponsiveContainer>
    </div>
  );
}
