"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Reveal, SectionHead } from "./Reveal";
import { BRAND } from "@/lib/site";
import { scrollToId } from "@/lib/quote";

const JOBS = [
  { id: 1, title: "Backyard clear-out", tag: "Mattress, bed frame, drawers" },
  { id: 2, title: "Garage furniture", tag: "Couch, chairs, desk, boxes" },
  { id: 3, title: "Roofing tear-off", tag: "Shingles, boards, cardboard" },
  { id: 4, title: "Scrap metal pile", tag: "Siding, flashing, sheet metal" },
];

function Shot({ src, label, alt, lime }: { src: string; label: string; alt: string; lime?: boolean }) {
  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-hair bg-elev">
      <Image src={src} alt={alt} fill sizes="(min-width:1024px) 300px, 45vw" className="object-cover" />
      <span className={`mono absolute left-3 top-3 rounded-md px-2.5 py-1 text-[11px] font-bold tracking-[0.14em] ${lime ? "bg-lime text-ink-dark" : "bg-black/75 text-ink backdrop-blur"}`}>{label}</span>
    </div>
  );
}

export default function BeforeAfter() {
  const [job, setJob] = useState(0);
  const j = JOBS[job];

  return (
    <section id="results" className="relative overflow-clip py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          index="02"
          eyebrow="Before / After"
          title={<>Real jobs.<br /><span className="text-lime">Real clean.</span></>}
          body="Straight from the Dudes' own jobs. Tap a job to see what was there and what was left."
        />

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <Reveal>
            <div className="card p-3 sm:p-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={j.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="grid grid-cols-2 gap-2.5 sm:gap-4">
                  <Shot src={`/media/job${j.id}-before.webp`} label="BEFORE" alt={`${j.title}: before the Dudes Remove crew`} />
                  <Shot src={`/media/job${j.id}-after.webp`} label="AFTER" alt={`${j.title}: after the Dudes Remove crew`} lime />
                </motion.div>
              </AnimatePresence>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 sm:px-2">
                <div>
                  <p className="display text-[28px]">{j.title}</p>
                  <p className="mono text-[12px] uppercase tracking-[0.12em] text-muted">{j.tag}</p>
                </div>
                <button onClick={() => scrollToId("estimator")} className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-lime">
                  Get one like this <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.05}>
              <div className="grid grid-cols-4 gap-2 lg:grid-cols-2">
                {JOBS.map((x, i) => (
                  <button key={x.id} onClick={() => setJob(i)} aria-pressed={i === job} className={`group relative aspect-square overflow-hidden rounded-xl border-2 transition-colors ${i === job ? "border-lime" : "border-transparent opacity-60 hover:opacity-100"}`}>
                    <Image src={`/media/job${x.id}-before.webp`} alt={x.title} fill sizes="160px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/90 to-transparent p-2 pt-6 text-left text-[12px] font-semibold lg:block">{x.title}</span>
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* crew */}
        <Reveal className="mt-6">
          <div className="card grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
              <Image src="/media/crew.webp" alt="The Dudes Remove crew in front of their loaded trailer" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover object-[50%_35%]" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="eyebrow mb-4">The crew</p>
              <h3 className="display text-[clamp(2.6rem,5vw,4.4rem)]">Meet the<br /><span className="text-lime">Dudes.</span></h3>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted">
                The guys who show up, load the trailer and leave the spot clean. Call or text and you&apos;re talking to the crew.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={BRAND.tel} className="btn btn-lime"><Phone size={18} /> <span className="mono">{BRAND.phone}</span></a>
                <button onClick={() => scrollToId("estimator")} className="btn btn-ghost">Estimate your load <ArrowRight size={17} className="arrow" /></button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
