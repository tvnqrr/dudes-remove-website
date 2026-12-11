"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, MessageSquareText, Phone } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SERVICE_ICON } from "./Brand";
import { Reveal, SectionHead } from "./Reveal";
import Truck from "./Truck";
import { BRAND, LOADS, SERVICES } from "@/lib/site";
import { useQuote } from "@/lib/quote";

type Form = { name: string; phone: string; address: string; notes: string };

function Step({ n, title, children, id }: { n: string; title: string; children: React.ReactNode; id?: string }) {
  return (
    <div id={id} className="scroll-mt-28 border-t border-hair pt-7 first:border-0 first:pt-0">
      <div className="mb-5 flex items-center gap-3">
        <span className="mono grid h-7 w-7 place-items-center rounded-lg bg-lime text-[12px] font-bold text-ink-dark">{n}</span>
        <h3 className="display text-[28px]">{title}</h3>
      </div>
      {children}
    </div>
  );
}

export default function Estimator() {
  const { load, setLoad, cats, toggleCat } = useQuote();
  const [f, setF] = useState<Form>({ name: "", phone: "", address: "", notes: "" });
  const [ref, setRef] = useState("DR-0000");
  const [date, setDate] = useState("");
  const [copied, setCopied] = useState(false);
  const L = LOADS.find((l) => l.id === load)!;

  useEffect(() => {
    setRef(`DR-${Math.floor(1000 + Math.random() * 9000)}`);
    setDate(new Date().toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" }));
  }, []);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((p) => ({ ...p, [k]: e.target.value }));
  const catNames = SERVICES.filter((s) => cats.includes(s.id)).map((s) => s.name);
  const missing = [!f.name.trim() && "name", !f.phone.trim() && "phone", !f.address.trim() && "address"].filter(Boolean) as string[];
  const ready = missing.length === 0;

  const summary = useMemo(
    () =>
      [
        `Hey Dudes Remove! Quick estimate request (${ref})`,
        `Load: ${L.name} (${L.frac === "FULL" ? "full truck" : `${L.frac} truck`})`,
        `Hauling: ${catNames.length ? catNames.join(", ") : "Not sure yet"}`,
        f.name && `Name: ${f.name}`,
        f.phone && `Phone: ${f.phone}`,
        f.address && `Pickup: ${f.address}`,
        f.notes && `Notes: ${f.notes}`,
        `Can you confirm my price?`,
      ]
        .filter(Boolean)
        .join("\n"),
    [ref, L, catNames, f],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      const t = document.createElement("textarea");
      t.value = summary;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="estimator" className="relative overflow-clip py-24 sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          index="03"
          eyebrow="Load estimator"
          title={<>Build your load.<br /><span className="text-lime">Send it in one text.</span></>}
          body="Pick how much truck you'll fill, tick what's going and where we're headed. You get a clean summary to text or call in. The crew confirms your price."
        />

        <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          {/* builder */}
          <Reveal>
            <div className="card space-y-8 p-5 sm:p-8">
              <Step n="1" title="How much is going?">
                <div className="rounded-2xl border border-hair bg-black/40 p-3 sm:p-5">
                  <Truck fill={L.fill} label={L.frac === "FULL" ? "FULL TRUCK" : `${L.frac} TRUCK`} />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {LOADS.map((l) => {
                    const on = l.id === load;
                    return (
                      <button key={l.id} onClick={() => setLoad(l.id)} aria-pressed={on} className={`relative rounded-xl border px-3 py-3 text-left transition-colors last:col-span-2 sm:last:col-span-1 ${on ? "border-lime text-ink-dark" : "border-hair-strong text-ink hover:border-lime/60"}`}>
                        {on && <motion.span layoutId="est-load" className="absolute inset-0 rounded-[11px] bg-lime" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                        <span className="mono relative block text-[18px] font-bold">{l.frac}</span>
                        <span className={`relative mt-0.5 block text-[12px] leading-tight ${on ? "text-ink-dark/80" : "text-muted"}`}>{l.name}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-[14px] text-muted">
                  <span className="text-lime">Fits:</span> {L.fits}
                </p>
              </Step>

              <Step n="2" title="What's in it?">
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s) => {
                    const Icon = SERVICE_ICON[s.id];
                    const on = cats.includes(s.id);
                    return (
                      <button key={s.id} onClick={() => toggleCat(s.id)} aria-pressed={on} className={`inline-flex items-center gap-2 rounded-xl border py-2 pl-2 pr-3.5 text-[14px] font-medium transition-colors ${on ? "border-lime bg-lime/10 text-lime" : "border-hair-strong text-muted hover:text-ink"}`}>
                        <span className={`grid h-8 w-8 place-items-center rounded-lg ${on ? "bg-lime text-ink-dark" : "bg-white/5 text-lime"}`}>
                          {on ? <Check size={16} /> : <Icon width={18} height={18} />}
                        </span>
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </Step>

              <Step n="3" title="Where & who?" id="quote">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] text-muted">Name</span>
                    <input className="field" value={f.name} onChange={set("name")} placeholder="Your name" autoComplete="name" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] text-muted">Phone</span>
                    <input className="field mono" value={f.phone} onChange={set("phone")} placeholder="(289) 555-0123" inputMode="tel" autoComplete="tel" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-[13px] text-muted">Pickup address</span>
                    <input className="field" value={f.address} onChange={set("address")} placeholder="Street, city" autoComplete="street-address" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-[13px] text-muted">Notes (stairs, parking, what&apos;s heavy)</span>
                    <textarea className="field" rows={3} value={f.notes} onChange={set("notes")} placeholder="e.g. Old couch in the basement, fridge in the garage" />
                  </label>
                </div>
              </Step>
            </div>
          </Reveal>

          {/* receipt */}
          <Reveal delay={0.1} className="lg:sticky lg:top-28">
            <div className="relative">
              <div className="receipt-edge rotate-180" />
              <div className="bg-bone px-6 pb-7 pt-5 text-ink-dark sm:px-8">
                <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-black/15 pb-4">
                  <div>
                    <p className="display text-[30px] leading-none">Quick estimate</p>
                    <p className="mono mt-1.5 text-[11px] uppercase tracking-[0.14em] text-black/50">Not final until the crew confirms</p>
                  </div>
                  <div className="mono text-right text-[12px] text-black/60">
                    <p className="font-bold text-ink-dark">{ref}</p>
                    <p>{date}</p>
                  </div>
                </div>

                <dl className="mono space-y-3 py-5 text-[13px]">
                  <Row k="Load" v={L.name} />
                  <div>
                    <div className="flex justify-between"><dt className="text-black/50">Truck space</dt><dd className="font-bold">{L.frac === "FULL" ? "FULL" : L.frac}</dd></div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-black/10">
                      <motion.div className="h-full rounded-full bg-[#65a30d]" initial={false} animate={{ width: `${L.fill * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
                    </div>
                  </div>
                  <Row k="Hauling" v={catNames.length ? catNames.join(", ") : "Tap services above"} dim={!catNames.length} />
                  <Row k="Name" v={f.name || "—"} dim={!f.name} />
                  <Row k="Phone" v={f.phone || "—"} dim={!f.phone} />
                  <Row k="Pickup" v={f.address || "—"} dim={!f.address} />
                  {f.notes && <Row k="Notes" v={f.notes} />}
                </dl>

                <div className="flex items-center justify-between gap-4 border-y-2 border-dashed border-black/15 py-4">
                  <span className="mono text-[12px] uppercase tracking-[0.14em] text-black/50">Price</span>
                  <span className="text-right text-[14px] font-semibold">Confirmed by the crew by text</span>
                </div>

                <div className="relative mt-5 min-h-[30px]">
                  <AnimatePresence mode="wait" initial={false}>
                    {ready ? (
                      <motion.span key="ready" initial={{ scale: 1.6, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: -4 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 400, damping: 18 }} className="display inline-block rounded-md border-[3px] border-[#4d7c0f] px-3 py-1 text-[22px] text-[#4d7c0f]">
                        Ready to send
                      </motion.span>
                    ) : (
                      <motion.span key="todo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mono text-[12px] text-black/50">
                        Add your {missing.join(", ")} to send it
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-5 grid gap-2.5">
                  <a href={`${BRAND.sms}?&body=${encodeURIComponent(summary)}`} className="btn !h-12 bg-ink-dark text-lime hover:bg-black">
                    <MessageSquareText size={18} /> Text this to the Dudes
                  </a>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a href={BRAND.tel} className="btn !h-12 !px-3 border border-black/15 !text-[14px] text-ink-dark hover:border-black/40">
                      <Phone size={16} /> <span className="mono">{BRAND.phone}</span>
                    </a>
                    <button onClick={copy} className="btn !h-12 !px-3 border border-black/15 !text-[14px] text-ink-dark hover:border-black/40">
                      {copied ? <><Check size={16} className="text-[#4d7c0f]" /> Copied</> : <><Copy size={16} /> Copy summary</>}
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-[12px] leading-relaxed text-black/50">Quick estimate only. Your price is confirmed by the crew once they know what&apos;s going.</p>
              </div>
              <div className="receipt-edge" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v, dim }: { k: string; v: string; dim?: boolean }) {
  return (
    <div className="flex justify-between gap-6">
      <dt className="shrink-0 text-black/50">{k}</dt>
      <dd className={`text-right ${dim ? "text-black/35" : "font-bold"} break-words`}>{v}</dd>
    </div>
  );
}
