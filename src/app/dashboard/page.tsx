"use client";

import Link from "next/link";
import { useLies } from "@/hooks/useLies";
import { StatusPieChart, TargetBarChart } from "@/components/StatsChart";
import { STATUS_LABELS, STATUS_COLORS, LieStatus } from "@/lib/types";

export default function DashboardPage() {
  const { lies, loaded } = useLies();

  if (!loaded) return null;

  const total = lies.length;
  const safe = lies.filter((l) => l.status === "safe").length;
  const suspicious = lies.filter((l) => l.status === "suspicious").length;
  const busted = lies.filter((l) => l.status === "busted").length;
  const bustedRate = total > 0 ? Math.round((busted / total) * 100) : 0;
  const recentLies = lies.slice(0, 5);

  if (total === 0) {
    return (
      <div className="min-h-screen bg-[#080808] pt-32 pb-20 px-8 sm:px-16 flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-2xl italic text-white/20 mb-4">No data yet.</p>
          <Link
            href="/lies/new"
            className="inline-block bg-[#c8b88a] text-[#080808] px-8 py-3 text-[10px] font-medium tracking-[0.2em] uppercase hover:bg-[#d4c89a] transition-all duration-300"
          >
            Record your first lie
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-20 px-8 sm:px-16">
      <div className="max-w-5xl mx-auto">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#c8b88a]/60 mb-3">
          Overview
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-light italic tracking-tight text-white/90 mb-12">
          Dashboard
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {[
            { label: "Total Lies", value: total, color: "text-white/80" },
            { label: "Safe", value: safe, color: "text-emerald-400" },
            { label: "Suspicious", value: suspicious, color: "text-amber-400" },
            { label: "Busted", value: busted, color: "text-red-400" },
          ].map((s) => (
            <div key={s.label} className="bg-[#111] border border-[#1a1a1a] rounded-xl p-5">
              <p className="text-[10px] tracking-[0.15em] uppercase text-white/20 mb-2">{s.label}</p>
              <p className={`font-display text-3xl font-light italic ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Busted Rate */}
        <div className="bg-[#111] border border-[#1a1a1a] rounded-xl p-6 mb-10">
          <p className="text-[10px] tracking-[0.15em] uppercase text-white/20 mb-3">Busted Rate</p>
          <div className="flex items-end gap-2">
            <span className="font-display text-5xl font-light italic text-white/80">{bustedRate}</span>
            <span className="font-display text-xl italic text-white/30 mb-1">%</span>
          </div>
          <div className="mt-5 h-1 bg-white/[0.04] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${bustedRate}%`,
                background: `linear-gradient(90deg, #34d399 0%, #fbbf24 50%, #f87171 100%)`,
              }}
            />
          </div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-3 mb-10">
          <div className="bg-[#111] border border-[#1a1a1a] rounded-xl p-6">
            <p className="text-[10px] tracking-[0.15em] uppercase text-white/20 mb-4">By Status</p>
            <StatusPieChart lies={lies} />
          </div>
          <div className="bg-[#111] border border-[#1a1a1a] rounded-xl p-6">
            <p className="text-[10px] tracking-[0.15em] uppercase text-white/20 mb-4">By Target</p>
            <TargetBarChart lies={lies} />
          </div>
        </div>

        {/* Recent */}
        <div className="bg-[#111] border border-[#1a1a1a] rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <p className="text-[10px] tracking-[0.15em] uppercase text-white/20">Recent Lies</p>
            <Link href="/lies" className="text-[10px] tracking-[0.15em] uppercase text-[#c8b88a]/40 hover:text-[#c8b88a] transition-colors">
              View All
            </Link>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {recentLies.map((lie) => (
              <div key={lie.id} className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-white/60 truncate">{lie.content}</p>
                  <p className="text-[10px] text-white/20 mt-1">
                    {lie.targets.join(", ")} &middot; {lie.date}
                  </p>
                </div>
                <span className={`shrink-0 text-[9px] tracking-wider uppercase font-medium px-2.5 py-1 rounded-full ${STATUS_COLORS[lie.status]}`}>
                  {STATUS_LABELS[lie.status]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
