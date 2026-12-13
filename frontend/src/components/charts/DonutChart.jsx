import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
export default function DonutChart({ data = [] }) {
  const colors = ["#16866A", "#C6A66B", "#D9CFC0"];
  return (
    <div className="h-48">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={52}
            outerRadius={76}
            paddingAngle={4}
          >
            {data.map((d, i) => (
              <Cell key={d.name} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
