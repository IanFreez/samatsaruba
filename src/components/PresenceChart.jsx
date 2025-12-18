import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function AbsensiChart({ data }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      {/* Title */}
      <h2 className="font-semibold mb-2">Absensi</h2>

      <div className="w-full h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={22} barGap={8}>
            {/* Grid */}
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e5e7eb"
            />

            {/* Axis */}
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#374151", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
            />

            {/* Tooltip */}
            <Tooltip
              cursor={{ fill: "rgba(0,0,0,0.04)" }}
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #e5e7eb",
                fontSize: 12,
              }}
            />

            {/* Legend */}
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />

            {/* Bars */}
            <Bar
              dataKey="hadir"
              name="Hadir"
              fill="#3b82f6"
              radius={[6, 6, 0, 0]}
            />
            <Bar
              dataKey="tidakHadir"
              name="Tidak Hadir"
              fill="#fbbf24"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
