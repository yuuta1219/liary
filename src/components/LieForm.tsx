"use client";

import { useState, KeyboardEvent } from "react";
import { Lie } from "@/lib/types";

type LieFormProps = {
  existingTargets: string[];
  onSubmit: (lie: Omit<Lie, "id" | "createdAt">) => void;
};

export function LieForm({ existingTargets, onSubmit }: LieFormProps) {
  const [content, setContent] = useState("");
  const [truth, setTruth] = useState("");
  const [targets, setTargets] = useState<string[]>([]);
  const [targetInput, setTargetInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [note, setNote] = useState("");

  const addTarget = () => {
    const v = targetInput.trim();
    if (v && !targets.includes(v)) { setTargets([...targets, v]); setTargetInput(""); }
  };

  const addTag = () => {
    const v = tagInput.trim();
    if (v && !tags.includes(v)) { setTags([...tags, v]); setTagInput(""); }
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>, fn: () => void) => {
    if (e.key === "Enter") { e.preventDefault(); fn(); }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit({
      content: content.trim(),
      truth: truth.trim() || undefined,
      targets: targets.length > 0 ? targets : ["Everyone"],
      tags,
      status: "safe",
      date,
      note: note.trim() || undefined,
    });
  };

  const inputClass = "w-full bg-[#161616] border border-[#2a2a2a] rounded-lg px-4 py-3.5 text-[14px] text-white/90 placeholder:text-white/20 focus:border-[#c8b88a]/50 focus:ring-1 focus:ring-[#c8b88a]/30 focus:outline-none transition-all duration-300";
  const btnClass = "px-5 py-3.5 bg-[#161616] text-white/50 text-[11px] tracking-[0.15em] uppercase rounded-lg border border-[#2a2a2a] hover:border-[#c8b88a]/40 hover:text-[#c8b88a] transition-all duration-300 cursor-pointer";

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* The Lie */}
      <div>
        <label className="block text-[11px] tracking-[0.25em] uppercase text-[#c8b88a]/60 mb-3">
          The Lie <span className="text-[#c8b88a]">*</span>
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What did you say?"
          className={`${inputClass} resize-none leading-relaxed`}
          rows={3}
          required
        />
      </div>

      {/* The Truth */}
      <div>
        <label className="block text-[11px] tracking-[0.25em] uppercase text-white/25 mb-3">
          The Truth
        </label>
        <textarea
          value={truth}
          onChange={(e) => setTruth(e.target.value)}
          placeholder="What actually happened?"
          className={`${inputClass} resize-none leading-relaxed`}
          rows={2}
        />
      </div>

      {/* Targets */}
      <div>
        <label className="block text-[11px] tracking-[0.25em] uppercase text-white/25 mb-3">
          Told To
        </label>
        <div className="flex gap-2 mb-3">
          <input
            value={targetInput}
            onChange={(e) => setTargetInput(e.target.value)}
            onKeyDown={(e) => onKey(e, addTarget)}
            placeholder="Name"
            list="target-list"
            className={`flex-1 ${inputClass}`}
          />
          <datalist id="target-list">
            {existingTargets.map((t) => <option key={t} value={t} />)}
          </datalist>
          <button type="button" onClick={addTarget} className={btnClass}>Add</button>
          <button
            type="button"
            onClick={() => { if (!targets.includes("Everyone")) setTargets([...targets, "Everyone"]); }}
            className={btnClass}
          >
            All
          </button>
        </div>
        {targets.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {targets.map((t) => (
              <span key={t} className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] text-white/60 text-[12px] px-3.5 py-2 rounded-full">
                {t}
                <button type="button" onClick={() => setTargets(targets.filter((x) => x !== t))} className="text-white/20 hover:text-red-400 transition-colors text-sm leading-none">&times;</button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Tags */}
      <div>
        <label className="block text-[11px] tracking-[0.25em] uppercase text-white/25 mb-3">
          Tags
        </label>
        <div className="flex gap-2 mb-3">
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => onKey(e, addTag)}
            placeholder="Add a tag"
            className={`flex-1 ${inputClass}`}
          />
          <button type="button" onClick={addTag} className={btnClass}>Add</button>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span key={t} className="inline-flex items-center gap-2 bg-[#c8b88a]/[0.08] border border-[#c8b88a]/15 text-[#c8b88a]/80 text-[12px] px-3.5 py-2 rounded-full">
                {t}
                <button type="button" onClick={() => setTags(tags.filter((x) => x !== t))} className="text-[#c8b88a]/30 hover:text-red-400 transition-colors text-sm leading-none">&times;</button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Date + Note side by side on desktop */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-[11px] tracking-[0.25em] uppercase text-white/25 mb-3">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] tracking-[0.25em] uppercase text-white/25 mb-3">
            Note
          </label>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Anything else?"
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-[#c8b88a] text-[#080808] py-4 text-[11px] font-semibold tracking-[0.25em] uppercase hover:bg-[#d4c89a] transition-all duration-500 cursor-pointer"
      >
        Record This Lie
      </button>
    </form>
  );
}
