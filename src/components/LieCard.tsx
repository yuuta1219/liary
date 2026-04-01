"use client";

import { Lie, LieStatus, STATUS_LABELS, STATUS_COLORS } from "@/lib/types";

type LieCardProps = {
  lie: Lie;
  onStatusChange: (id: string, status: LieStatus) => void;
  onDelete: (id: string) => void;
};

const NEXT_STATUS: Record<LieStatus, LieStatus> = {
  safe: "suspicious",
  suspicious: "busted",
  busted: "safe",
};

export function LieCard({ lie, onStatusChange, onDelete }: LieCardProps) {
  return (
    <div className="group bg-[#111] border border-[#1a1a1a] rounded-xl p-6 hover:border-[#c8b88a]/10 transition-all duration-500">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm text-white/80 leading-relaxed flex-1">
          {lie.content}
        </p>
        <button
          onClick={() => onStatusChange(lie.id, NEXT_STATUS[lie.status])}
          className={`shrink-0 text-[10px] font-medium tracking-wider uppercase px-3 py-1.5 rounded-full cursor-pointer transition-all duration-300 ${STATUS_COLORS[lie.status]}`}
          title="Click to change status"
        >
          {STATUS_LABELS[lie.status]}
        </button>
      </div>

      {lie.truth && (
        <div className="mt-4 bg-white/[0.02] border border-white/[0.04] rounded-lg px-4 py-3">
          <span className="text-[10px] tracking-[0.15em] uppercase text-white/20 block mb-1">Truth</span>
          <p className="text-xs text-white/40 leading-relaxed">{lie.truth}</p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {lie.targets.map((t) => (
          <span key={t} className="text-[10px] tracking-wider uppercase bg-white/[0.04] text-white/40 px-2.5 py-1 rounded-full">
            {t}
          </span>
        ))}
        {lie.tags.map((t) => (
          <span key={t} className="text-[10px] tracking-wider bg-[#c8b88a]/10 text-[#c8b88a]/60 px-2.5 py-1 rounded-full">
            {t}
          </span>
        ))}
        <span className="text-[10px] text-white/15 ml-auto">{lie.date}</span>
      </div>

      {lie.note && (
        <p className="mt-3 text-[11px] text-white/20 italic">{lie.note}</p>
      )}

      <div className="mt-4 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => onDelete(lie.id)}
          className="text-[10px] tracking-wider uppercase text-white/20 hover:text-red-400 transition-colors duration-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
