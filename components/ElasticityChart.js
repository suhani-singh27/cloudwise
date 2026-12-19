"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export default function ElasticityChart({ title, data, peakInstances }) {
  const chartData = data.map((item) => ({
    hour: `${String(item.hour).padStart(2, "0")}:00`,
    required: item.requiredInstances,
    active: item.activeInstances,
    fixed: peakInstances,
  }));

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <h4 className="mb-4 text-lg font-semibold">{title}</h4>

      <div className="mb-4 flex flex-wrap gap-4 text-xs text-slate-300">
        <span>Required: Instances needed</span>
        <span>Active: Instances running</span>
        <span>Fixed: Peak instances throughout the day</span>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />

            <XAxis
              dataKey="hour"
              stroke="#cbd5e1"
              tick={{ fontSize: 11 }}
              interval={2}
            />

            <YAxis
              stroke="#cbd5e1"
              allowDecimals={false}
              domain={[0, "auto"]}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #475569",
                borderRadius: "8px",
                color: "#fff",
              }}
            />

            <Legend />

            <Line
              type="stepAfter"
              dataKey="required"
              name="Required Instances"
              stroke="#60a5fa"
              strokeWidth={2}
              dot={false}
            />

            <Line
              type="stepAfter"
              dataKey="active"
              name="Active Instances"
              stroke="#4ade80"
              strokeWidth={2}
              dot={false}
            />

            <Line
              type="stepAfter"
              dataKey="fixed"
              name="Fixed Provisioning"
              stroke="#f87171"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}