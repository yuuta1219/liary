"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useLies } from "@/hooks/useLies";
import { LieCard } from "@/components/LieCard";
import { LieStatus, STATUS_LABELS } from "@/lib/types";

export default function LiesPage() {
  const { lies, loaded, updateStatus, removeLie, uniqueTargets } = useLies();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<LieStatus | "all">("all");
  const [targetFilter, setTargetFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return lies.filter((lie) => {
      if (statusFilter !== "all" && lie.status !== statusFilter) return false;
      if (targetFilter !== "all" && !lie.targets.includes(targetFilter)) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!lie.content.toLowerCase().includes(q) && !(lie.truth?.toLowerCase().includes(q))) return false;
      }
      return true;
    });
  }, [lies, search, statusFilter, targetFilter]);

  if (!loaded) return null;

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-20 px-8 sm:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#c8b88a]/60 mb-3">
              All Records
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-light italic tracking-tight text-white/90">
              Your Lies
            </h1>
          </div>
          <Link
            href="/lies/new"
            className="bg-[#c8b88a] text-[#080808] px-6 py-3 text-[10px] font-medium tracking-[0.2em] uppercase hover:bg-[#d4c89a] transition-all duration-300"
          >
            New Lie
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search lies..."
            className="flex-1 rounded-lg px-4 py-3 text-sm"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as LieStatus | "all")}
            className="rounded-lg px-4 py-3 text-sm"
          >
            <option value="all">All Status</option>
            {(Object.entries(STATUS_LABELS) as [LieStatus, string][]).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          <select
            value={targetFilter}
            onChange={(e) => setTargetFilter(e.target.value)}
            className="rounded-lg px-4 py-3 text-sm"
          >
            <option value="all">All Targets</option>
            {uniqueTargets.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-xl italic text-white/20 mb-2">
              {lies.length === 0 ? "No lies recorded yet." : "No lies match your filters."}
            </p>
            {lies.length === 0 && (
              <Link href="/lies/new" className="text-[11px] tracking-[0.15em] uppercase text-[#c8b88a]/60 hover:text-[#c8b88a] transition-colors">
                Record your first lie
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((lie) => (
              <LieCard key={lie.id} lie={lie} onStatusChange={updateStatus} onDelete={removeLie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
