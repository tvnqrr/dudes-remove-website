"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import { useRef } from "react";
import { SERVICE_ICON } from "./Brand";
import { Reveal, SectionHead } from "./Reveal";
import { SERVICES } from "@/lib/site";
import { scrollToId, useQuote } from "@/lib/quote";

export default function Services() {
  const { cats, toggleCat } = useQuote();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.15 });

  return (
    <section id="services" ref={ref} className="relative overflow-clip py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          index="01"
          eyebrow="What we haul"
          title={<>Five kinds of junk.<br /><span className="text-lime">One phone number.</span></>}
          body="Tap the ones you've got. They drop straight into your quote below, so the crew knows what's coming before they show up."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICON[s.id];
            const on = cats.includes(s.id);
            return (
              <Reveal key={s.id} delay={i * 0.06} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className={`card card-hover group relative flex h-full flex-col overflow-hidden p-6 sm:p-7 ${on ? "!border-lime/70" : ""}`}
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/0 blur-3xl transition-colors duration-500 group-hover:bg-lime/15" />
                  <div className="relative flex items-start justify-between">
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl border transition-colors ${on ? "border-lime bg-lime text-ink-dark" : "border-line bg-lime/[0.06] text-lime"}`}>
                      <Icon />
                    </span>
                    <span className="mono text-[12px] text-muted">0{i + 1}</span>
                  </div>
                  <h3 className={`display relative mt-6 ${i < 2 ? "text-[40px]" : "text-[34px]"}`}>{s.name}</h3>
                  <p className="relative mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
                  <div className="relative mt-4 flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <span key={it} className="mono rounded-md border border-hair px-2 py-1 text-[11px] uppercase tracking-wide text-muted">{it}</span>
                    ))}
                  </div>
                  <div className="relative mt-auto pt-6">
                    <button
                      onClick={() => toggleCat(s.id)}
                      aria-pressed={on}
                      className={`btn !h-11 w-full !rounded-xl !text-[14px] ${on ? "btn-lime" : "btn-ghost"}`}
                    >
                      {on ? <><Check size={16} /> Added to quote</> : <><Plus size={16} /> Select for Quote</>}
                    </button>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {inView && cats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed inset-x-0 bottom-20 z-40 flex justify-center px-4 md:bottom-6"
          >
            <button onClick={() => scrollToId("estimator")} className="flex items-center gap-3 rounded-full border border-lime/60 bg-[rgba(10,12,9,0.92)] py-2 pl-2 pr-5 text-[14px] font-semibold text-ink shadow-[0_20px_60px_-20px_rgba(163,230,53,0.6)] backdrop-blur-xl">
              <span className="mono grid h-8 min-w-8 place-items-center rounded-full bg-lime px-2 text-[13px] font-bold text-ink-dark">{cats.length}</span>
              {cats.length === 1 ? "service" : "services"} in your quote
              <span className="flex items-center gap-1 text-lime">Pick load size <ArrowRight size={15} /></span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
