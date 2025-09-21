import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Янв", revenue: 4000 },
  { name: "Фев", revenue: 3000 },
  { name: "Мар", revenue: 5000 },
  { name: "Апр", revenue: 2000 },
  { name: "Май", revenue: 7000 }
];

export default function ChartExample() {
  return (
    <div className="p-4 bg-white rounded-xl shadow-md w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="revenue" fill="#4F46E5" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
