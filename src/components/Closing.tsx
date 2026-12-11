"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Calculator, MessageSquareText, Phone, Plus } from "lucide-react";
import { Brush, IconInstagram, IconTikTok, Logo } from "./Brand";
import { Reveal, SectionHead } from "./Reveal";
import { BRAND } from "@/lib/site";
import { scrollToId } from "@/lib/quote";

const SOCIALS = [
  { name: "TikTok", href: BRAND.tiktok, Icon: IconTikTok, cta: "Watch on TikTok" },
  { name: "Instagram", href: BRAND.instagram, Icon: IconInstagram, cta: "Follow on Instagram" },
];

const FAQ = [
  { q: "How do I get a price?", a: `Pick your load size and what's going in the estimator, then text or call ${BRAND.phone}. Send a photo if you can. The crew confirms your price with you.` },
  { q: "What do you take?", a: "Furniture & appliances, household junk, yard waste, renovation debris and office or commercial clear-outs. Not sure about an item? Text a pic and ask." },
  { q: "Do I have to carry anything out?", a: "No. Point at it and the crew does the lifting and loading, whether it's in the basement, the garage or the backyard." },
  { q: "Where do you work?", a: `${BRAND.area ? `We serve ${BRAND.area}.` : "We serve [Service Area / Region]."} Text ${BRAND.phone} with your address and we'll let you know.` },
];

export default function Closing() {
  return (
    <>
      {/* socials */}
      <section id="socials" className="relative overflow-clip py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHead
            index="04"
            eyebrow="Socials"
            title={<>See the Dudes<br /><span className="text-lime">in action.</span></>}
            body={<>Follow <span className="mono text-ink">{BRAND.handle}</span> on TikTok and Instagram to see the crew and the truck at work.</>}
          />
          <div className="grid gap-4 md:grid-cols-2">
            {SOCIALS.map(({ name, href, Icon, cta }, i) => (
              <Reveal key={name} delay={i * 0.08}>
                <motion.a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="card card-hover group relative flex min-h-[300px] flex-col overflow-hidden p-7 sm:p-9"
                >
                  <Icon className="pointer-events-none absolute -bottom-10 -right-8 h-64 w-64 text-lime opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.12]" />
                  <div className="relative flex items-center gap-4">
                    <span className="relative block h-16 w-16 overflow-hidden rounded-full ring-2 ring-lime">
                      <img src="/media/logo-round.png" alt="" width={64} height={64} className="h-full w-full" />
                    </span>
                    <div>
                      <p className="mono text-[17px] font-bold text-ink">{BRAND.handle}</p>
                      <p className="flex items-center gap-1.5 text-[14px] text-muted"><Icon width={14} height={14} /> {name}</p>
                    </div>
                    <span className="ml-auto rounded-lg bg-lime px-4 py-2 text-[13px] font-bold text-ink-dark">Follow</span>
                  </div>
                  <p className="display relative mt-auto pt-12 text-[clamp(3rem,6vw,4.6rem)] text-ink">{BRAND.handle.toUpperCase()}</p>
                  <span className="relative mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-lime">
                    {cta} <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section id="faq" className="relative py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <Reveal>
            <p className="eyebrow mb-4">05 / Quick answers</p>
            <h2 className="display text-[clamp(2.8rem,5.4vw,4.6rem)]">Before you<br />text us.</h2>
          </Reveal>
          <div className="space-y-3">
            {FAQ.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <details className="card group overflow-hidden open:border-lime/50">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 px-6 py-5 text-[17px] font-semibold">
                    {f.q}
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-hair-strong text-lime transition-transform duration-300 group-open:rotate-45 group-open:border-lime">
                      <Plus size={17} />
                    </span>
                  </summary>
                  <p className="px-6 pb-6 text-[15px] leading-relaxed text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* footer */}
      <footer id="footer" className="grain relative overflow-clip border-t border-line pb-28 pt-20 md:pb-10">
        <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-lime/10 blur-[140px]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="text-center">
            <p className="display text-[clamp(2.2rem,5vw,4rem)] text-lime">Got something funky?</p>
            <a href={BRAND.tel} className="group relative mx-auto mt-4 inline-block px-4">
              <span className="absolute inset-x-0 bottom-[6%] top-[20%] -rotate-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Brush className="h-full w-full" />
              </span>
              <span className="mono relative block text-[clamp(2.6rem,9vw,7.5rem)] font-bold tracking-tight text-ink transition-colors group-hover:text-ink-dark">{BRAND.phone}</span>
            </a>
            <p className="mono mt-3 text-[14px] tracking-[0.2em] text-muted">JUNK HAULING MADE SIMPLE.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={BRAND.tel} className="btn btn-lime"><Phone size={18} /> Call the Dudes</a>
              <a href={BRAND.sms} className="btn btn-ghost"><MessageSquareText size={18} /> Text a pic</a>
              <button onClick={() => scrollToId("estimator")} className="btn btn-ghost">Estimate your load <ArrowRight size={17} className="arrow" /></button>
            </div>
          </Reveal>

          <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-hair pt-8 md:flex-row">
            <Logo size={72} />
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-muted">
              {[["services", "Services"], ["estimator", "Load Estimator"], ["socials", "Socials"], ["faq", "FAQ"]].map(([id, l]) => (
                <button key={id} onClick={() => scrollToId(id)} className="transition-colors hover:text-lime">{l}</button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href={BRAND.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Dudes Remove on TikTok" className="grid h-10 w-10 place-items-center rounded-xl border border-hair-strong transition-colors hover:border-lime hover:text-lime"><IconTikTok /></a>
              <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" aria-label="Dudes Remove on Instagram" className="grid h-10 w-10 place-items-center rounded-xl border border-hair-strong transition-colors hover:border-lime hover:text-lime"><IconInstagram /></a>
            </div>
          </div>
          <p className="mono mt-6 text-center text-[12px] text-muted md:text-left">© {new Date().getFullYear()} Dudes Remove · {BRAND.handle} · {BRAND.phone}</p>
        </div>
      </footer>

      {/* mobile action bar */}
      <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1.5 rounded-2xl border border-hair-strong bg-[rgba(10,12,9,0.92)] p-1.5 backdrop-blur-xl md:hidden">
        <a href={BRAND.tel} className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-lime text-[14px] font-bold text-ink-dark"><Phone size={16} /> Call</a>
        <a href={BRAND.sms} className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-hair-strong text-[14px] font-semibold"><MessageSquareText size={16} /> Text</a>
        <button onClick={() => scrollToId("estimator")} className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-hair-strong text-[14px] font-semibold"><Calculator size={16} /> Quote</button>
      </div>
    </>
  );
}
