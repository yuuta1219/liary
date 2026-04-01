"use client";

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Lie, STATUS_LABELS, LieStatus } from "@/lib/types";

const STATUS_CHART_COLORS: Record<LieStatus, string> = {
  safe: "#34d399",
  suspicious: "#fbbf24",
  busted: "#f87171",
};

const TOOLTIP_STYLE = {
  contentStyle: {
    background: "#111",
    border: "1px solid #222",
    borderRadius: "8px",
    fontSize: "11px",
    color: "#999",
  },
};

export function StatusPieChart({ lies }: { lies: Lie[] }) {
  const data = (["safe", "suspicious", "busted"] as LieStatus[])
    .map((s) => ({ name: STATUS_LABELS[s], value: lies.filter((l) => l.status === s).length, color: STATUS_CHART_COLORS[s] }))
    .filter((d) => d.value > 0);
  if (data.length === 0) return null;
  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" stroke="none" label={({ name, value }) => `${name} ${value}`}>
          {data.map((e, i) => <Cell key={i} fill={e.color} />)}
        </Pie>
        <Tooltip {...TOOLTIP_STYLE} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function TargetBarChart({ lies }: { lies: Lie[] }) {
  const counts: Record<string, number> = {};
  lies.forEach((l) => l.targets.forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
  const data = Object.entries(counts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 8);
  if (data.length === 0) return null;
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} layout="vertical" margin={{ left: 10 }}>
        <XAxis type="number" allowDecimals={false} tick={{ fill: "#444", fontSize: 10 }} axisLine={false} tickLine={false} />
        <YAxis type="category" dataKey="name" width={80} tick={{ fill: "#666", fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip {...TOOLTIP_STYLE} />
        <Bar dataKey="count" fill="#c8b88a" radius={[0, 4, 4, 0]} name="Lies" />
      </BarChart>
    </ResponsiveContainer>
  );
}
