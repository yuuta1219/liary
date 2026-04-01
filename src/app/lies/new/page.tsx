"use client";

import { useRouter } from "next/navigation";
import { LieForm } from "@/components/LieForm";
import { useLies } from "@/hooks/useLies";

export default function NewLiePage() {
  const router = useRouter();
  const { addLie, uniqueTargets } = useLies();

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-20 px-8 sm:px-16">
      <div className="max-w-xl mx-auto">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#c8b88a]/60 mb-4">
          New Record
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-light italic tracking-tight text-white/90 mb-12">
          Record a Lie
        </h1>
        <div className="bg-[#111] border border-[#1a1a1a] rounded-2xl p-8 sm:p-10">
          <LieForm
            existingTargets={uniqueTargets}
            onSubmit={(lie) => {
              addLie(lie);
              router.push("/lies");
            }}
          />
        </div>
      </div>
    </div>
  );
}
