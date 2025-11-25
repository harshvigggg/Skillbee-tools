import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

export default function SalaryBarChart({ india, germany }) {
  const data = [
    {
      name: "India",
      salary: india,
      fill: "#6B7280", // gray
    },
    {
      name: "Germany",
      salary: germany,
      fill: "#2563EB", // blue
    },
  ];

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="40%">
          <XAxis
            dataKey="name"
            tick={{ fontFamily: "Inter", fontSize: 14 }}
            axisLine={false}
          />
          <YAxis
            tick={{ fontFamily: "Inter", fontSize: 12 }}
            axisLine={false}
          />
          <Tooltip />
          <Bar dataKey="salary" radius={[6, 6, 0, 0]}>
            <LabelList
              dataKey="salary"
              position="top"
              formatter={(val) => `₹${val.toLocaleString()}`}
              style={{ fontFamily: "Inter", fontSize: "14px", fill: "#111" }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
