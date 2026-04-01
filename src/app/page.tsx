"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-[1.6s] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-[#080808] text-white">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            className="object-cover anim-ken-burns opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/30 to-transparent" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end px-8 pb-24 sm:px-16 sm:pb-32 max-w-7xl mx-auto">
          <p className="anim-fade-in d1 text-[10px] tracking-[0.5em] uppercase text-[#c8b88a]/70 mb-8">
            Every secret, accounted for
          </p>
          <h1 className="anim-fade-up d2 font-display text-[clamp(4rem,14vw,11rem)] font-light leading-[0.85] tracking-[-0.02em] text-white italic">
            Liary
          </h1>
          <div className="anim-line d4 mt-10 h-px w-20 bg-[#c8b88a]/40" />
          <p className="anim-fade-up d5 mt-8 text-[13px] text-white/35 font-light tracking-wide max-w-sm leading-[1.9]">
            The quiet art of keeping your stories straight.
          </p>
        </div>

        <div className="absolute bottom-8 right-8 flex flex-col items-center gap-3 anim-fade-in d7">
          <span className="text-[9px] tracking-[0.3em] uppercase text-white/20 [writing-mode:vertical-lr]">
            Scroll
          </span>
          <div className="w-px h-16 bg-white/10 overflow-hidden">
            <div className="w-full h-full bg-[#c8b88a]/50 anim-scroll-line" />
          </div>
        </div>
      </section>

      {/* ═══════════ STATEMENT ═══════════ */}
      <section className="py-44 sm:py-56 px-8 sm:px-16 max-w-7xl mx-auto">
        <Reveal>
          <div className="max-w-4xl">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#c8b88a]/50 mb-12">
              Philosophy
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light italic leading-[1.3] tracking-tight text-white/90">
              A lie only becomes a problem
              <br />
              when you lose track of it.
            </h2>
            <div className="mt-14 h-px w-16 bg-white/10" />
            <p className="mt-10 text-[13px] text-white/25 font-light leading-[2.2] max-w-md">
              We don&apos;t judge. We organize.
              <br />
              Because the truth about lies is that they need structure.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ═══════════ IMAGE BREAK ═══════════ */}
      <Reveal>
        <div className="relative h-[70vh] sm:h-[85vh] overflow-hidden mx-4 sm:mx-8">
          <Image
            src="/images/break1.jpg"
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#080808]/10" />
        </div>
      </Reveal>

      {/* ═══════════ THREE PILLARS ═══════════ */}
      <section className="py-44 sm:py-56 px-8 sm:px-16 max-w-7xl mx-auto">
        <Reveal>
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#c8b88a]/50 mb-24">
            How it works
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3">
          {[
            {
              num: "01",
              title: "Record",
              headline: "Capture the moment.",
              desc: "Who you told, what you said, what actually happened. One entry, no friction.",
            },
            {
              num: "02",
              title: "Track",
              headline: "Know the status.",
              desc: "Safe. Suspicious. Busted. Every lie has a lifecycle — stay ahead of it.",
            },
            {
              num: "03",
              title: "Analyze",
              headline: "See the pattern.",
              desc: "Who gets your lies the most? What kind do you tell? The data tells the story.",
            },
          ].map((item) => (
            <Reveal key={item.num}>
              <div className="group py-14 md:px-10 border-t border-white/[0.06] md:border-t-0 md:border-l md:first:border-l-0 md:first:pl-0">
                <span className="font-display text-[11px] tracking-[0.15em] text-[#c8b88a]/30 italic">
                  {item.num}
                </span>
                <p className="mt-2 text-[10px] tracking-[0.25em] uppercase text-white/15">
                  {item.title}
                </p>
                <h3 className="mt-8 font-display text-2xl font-light italic tracking-tight text-white/90">
                  {item.headline}
                </h3>
                <p className="mt-4 text-xs text-white/20 font-light leading-[2]">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══════════ SPLIT ═══════════ */}
      <section className="grid md:grid-cols-2 min-h-screen">
        <Reveal>
          <div className="relative h-[60vh] md:h-full overflow-hidden">
            <Image
              src="/images/split.jpg"
              alt=""
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#080808]/10" />
          </div>
        </Reveal>
        <Reveal>
          <div className="flex items-center px-8 sm:px-16 py-24 md:py-0 h-full bg-[#0c0c0c]">
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#c8b88a]/50 mb-10">
                Privacy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-light italic leading-[1.4] tracking-tight text-white/90">
                Your secrets
                <br />
                never leave your device.
              </h2>
              <div className="mt-10 h-px w-12 bg-white/10" />
              <p className="mt-8 text-[13px] text-white/20 font-light leading-[2.2] max-w-sm">
                Zero servers. Zero transmission. Everything lives in your browser&apos;s local storage — encrypted by your own machine, invisible to the world.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ═══════════ IMAGE BREAK 2 ═══════════ */}
      <Reveal>
        <div className="relative h-[50vh] sm:h-[65vh] overflow-hidden mx-4 sm:mx-8 my-4">
          <Image
            src="/images/break2.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
      </Reveal>

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-44 sm:py-56 px-8 sm:px-16">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#c8b88a]/50 mb-8">
              Ready?
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-light italic leading-[1.2] tracking-tight text-white/90">
              Take control of
              <br />
              your narrative.
            </h2>
            <div className="mt-14">
              <Link
                href="/lies/new"
                className="inline-block bg-[#c8b88a] text-[#080808] px-12 py-4 text-[11px] font-medium tracking-[0.25em] uppercase hover:bg-[#d4c89a] transition-all duration-500 hover:-translate-y-px"
              >
                Get Started
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="border-t border-white/[0.04] py-14 px-8 sm:px-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <span className="font-display text-sm italic text-white/20">Liary</span>
          <div className="flex items-center gap-8 text-[10px] tracking-[0.15em] uppercase text-white/15">
            <Link href="/lies" className="hover:text-[#c8b88a] transition-colors duration-500">Records</Link>
            <Link href="/dashboard" className="hover:text-[#c8b88a] transition-colors duration-500">Dashboard</Link>
            <Link href="/lies/new" className="hover:text-[#c8b88a] transition-colors duration-500">New</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
