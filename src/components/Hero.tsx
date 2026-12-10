"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brush, IconInstagram, IconTikTok } from "./Brand";
import Truck from "./Truck";
import { BRAND, LOADS, SERVICES, type LoadId } from "@/lib/site";
import { scrollToId, useQuote } from "@/lib/quote";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const { setLoad } = useQuote();
  const [idx, setIdx] = useState(2);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % LOADS.length), 2400);
    return () => clearInterval(t);
  }, [auto]);

  const pick = (i: number) => { setAuto(false); setIdx(i); setLoad(LOADS[i].id as LoadId); };
  const load = LOADS[idx];

  return (
    <section id="top" ref={ref} className="grain relative overflow-clip pb-16 pt-28 sm:pt-32 lg:min-h-[100svh] lg:pb-24">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-lime/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-10 lg:px-8">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mb-7 flex flex-wrap items-center gap-2.5">
            <span className="mono inline-flex items-center gap-2 rounded-full border border-line bg-lime/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-lime">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-lime" /> Booking now
            </span>
            <span className={`mono inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] ${BRAND.area ? "border border-hair-strong text-ink" : "border border-dashed border-lime/50 text-muted"}`} title={BRAND.area ? undefined : "Service area: set before going live"}>
              <MapPin size={12} className="text-lime" /> {BRAND.area || "[Service Area / Region]"}
            </span>
          </motion.div>

          <h1 className="display">
            <motion.span initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05, ease }} className="block text-[clamp(2.1rem,4.6vw,3.7rem)] text-lime">
              Got something funky?
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease }} className="mt-2 block text-[clamp(3.5rem,9vw,7.7rem)]">
              We can remove
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25, ease }} className="block text-[clamp(3.5rem,9vw,7.7rem)]">
              that{" "}
              <span className="relative inline-block px-[0.12em]">
                <motion.span initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 0.7, delay: 0.75, ease }} className="absolute -inset-x-[0.06em] -bottom-[0.16em] -top-[0.02em] -rotate-2">
                  <Brush className="h-full w-full" />
                </motion.span>
                <span className="relative text-ink-dark">junky.</span>
              </span>
            </motion.span>
          </h1>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4, ease }}>
            <p className="mono mt-8 text-[15px] font-bold tracking-[0.2em] text-ink">JUNK HAULING MADE SIMPLE.</p>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-muted">
              Furniture, appliances, household junk, yard waste, reno debris and office clean-outs. Pick your load, tell us what&apos;s going, and the crew texts back your price.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BRAND.tel} className="btn btn-lime">
                <Phone size={18} /> Text / Call <span className="mono">{BRAND.phone}</span>
              </a>
              <button onClick={() => scrollToId("estimator")} className="btn btn-ghost">
                Estimate Your Load <ArrowRight size={17} className="arrow" />
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[13px] text-muted">Watch the crew:</span>
              <a href={BRAND.tiktok} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-hair-strong px-3.5 py-2 text-[13px] font-medium transition-colors hover:border-lime hover:text-lime">
                <IconTikTok width={15} height={15} /> TikTok <span className="mono text-muted">{BRAND.handle}</span>
              </a>
              <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-hair-strong px-3.5 py-2 text-[13px] font-medium transition-colors hover:border-lime hover:text-lime">
                <IconInstagram width={15} height={15} /> Instagram <span className="mono text-muted">{BRAND.handle}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* truck showcase */}
        <motion.div initial={{ opacity: 0, y: 30, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }} style={{ y: cardY }}>
          <div className="card relative overflow-hidden p-5 shadow-[0_40px_120px_-40px_rgba(163,230,53,0.35)] sm:p-7">
            <div className="hatch pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative mb-4 flex items-center justify-between">
              <span className="eyebrow">Load meter</span>
              <span className="mono text-[11px] uppercase tracking-[0.14em] text-muted">{auto ? "Auto preview" : "Your pick"}</span>
            </div>
            <div className="relative">
              <Truck fill={load.fill} label={load.frac === "FULL" ? "FULL TRUCK" : `${load.frac} TRUCK`} />
            </div>
            <div className="relative mt-5 grid grid-cols-5 gap-1.5 rounded-2xl border border-hair bg-black/40 p-1.5">
              {LOADS.map((l, i) => (
                <button key={l.id} onClick={() => pick(i)} className={`relative rounded-xl py-2.5 text-center transition-colors ${i === idx ? "text-ink-dark" : "text-muted hover:text-ink"}`} aria-pressed={i === idx}>
                  {i === idx && <motion.span layoutId="hero-load" className="absolute inset-0 rounded-xl bg-lime" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="mono relative text-[13px] font-bold">{l.frac}</span>
                </button>
              ))}
            </div>
            <div className="relative mt-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="display text-[30px] text-ink">{load.name}</p>
                <p className="text-[14px] text-muted">Fits: {load.fits}</p>
              </div>
              <button onClick={() => { setLoad(load.id); scrollToId("estimator"); }} className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-lime">
                Estimate this load <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* service marquee */}
      <div className="relative mt-16 -rotate-[1.5deg] border-y border-lime/40 bg-lime py-3 lg:mt-20">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
              {[...SERVICES, ...SERVICES].map((s, i) => (
                <span key={`${k}-${i}`} className="display flex items-center text-[30px] text-ink-dark">
                  <span className="px-6">{s.name}</span>
                  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden><path d="M10 0l2.4 7.6L20 10l-7.6 2.4L10 20l-2.4-7.6L0 10l7.6-2.4z" fill="#070807" /></svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
