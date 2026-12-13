import {
  ResponsiveContainer,
  LineChart as ReLine,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
export default function LineChart({ data = [] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <ReLine data={data}>
          <CartesianGrid stroke="#eee9e1" strokeDasharray="3 3" />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: "#928a80" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#928a80" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="solved"
            stroke="#16866A"
            strokeWidth={3}
            dot={{ r: 3, fill: "#16866A" }}
          />
        </ReLine>
      </ResponsiveContainer>
    </div>
  );
}
