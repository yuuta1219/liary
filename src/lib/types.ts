export type LieStatus = "safe" | "suspicious" | "busted";

export type Lie = {
  id: string;
  content: string;
  truth?: string;
  targets: string[];
  tags: string[];
  status: LieStatus;
  date: string;
  createdAt: string;
  note?: string;
};

export const STATUS_LABELS: Record<LieStatus, string> = {
  safe: "Safe",
  suspicious: "Suspicious",
  busted: "Busted",
};

export const STATUS_COLORS: Record<LieStatus, string> = {
  safe: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  suspicious: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  busted: "bg-red-500/10 text-red-400 border border-red-500/20",
};
