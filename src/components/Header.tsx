"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Brand";
import { BRAND } from "@/lib/site";
import { scrollToId } from "@/lib/quote";

const NAV = [
  { id: "services", label: "Services" },
  { id: "results", label: "Before / After" },
  { id: "estimator", label: "Load Estimator" },
  { id: "socials", label: "Socials" },
  { id: "quote", label: "Get Quote" },
];

export default function Header() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      setScrolled(window.scrollY > 12);
      let cur = "";
      let best = -Infinity;
      for (const n of NAV) {
        const t = document.getElementById(n.id)?.getBoundingClientRect().top ?? Infinity;
        if (t < window.innerHeight * 0.4 && t > best) { best = t; cur = n.id; }
      }
      const foot = document.getElementById("footer");
      if (foot && foot.getBoundingClientRect().top < window.innerHeight * 0.5) cur = "";
      setActive(cur);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  const go = (id: string) => { setOpen(false); scrollToId(id); };

  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-lime" style={{ scaleX }} />
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
        <div
          className={`mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-4 rounded-[18px] border px-3 pl-4 backdrop-blur-xl transition-colors duration-300 ${
            scrolled || open ? "border-hair-strong bg-[rgba(10,12,9,0.82)]" : "border-transparent bg-[rgba(10,12,9,0.35)]"
          }`}
        >
          <a href="#top" onClick={(e) => { e.preventDefault(); go("top"); }} aria-label="Dudes Remove home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => go(n.id)} className={`relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${active === n.id ? "text-ink-dark" : "text-muted hover:text-ink"}`}>
                {active === n.id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{n.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={BRAND.tel} className="mono hidden items-center gap-2 rounded-xl px-3 py-2 text-[14px] font-medium text-ink transition-colors hover:text-lime xl:flex">
              <Phone size={15} className="text-lime" /> {BRAND.phone}
            </a>
            <button onClick={() => go("estimator")} className="btn btn-lime hidden !h-11 !rounded-xl !px-4 !text-[14px] sm:inline-flex">
              Get Instant Quote <ArrowRight size={16} className="arrow" />
            </button>
            <button onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-xl border border-hair-strong text-ink lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mx-auto mt-2 max-w-7xl rounded-[18px] border border-hair-strong bg-[rgba(10,12,9,0.95)] p-3 backdrop-blur-xl lg:hidden"
            >
              {NAV.map((n) => (
                <button key={n.id} onClick={() => go(n.id)} className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-[16px] font-medium text-ink hover:bg-white/5">
                  {n.label} <ArrowRight size={16} className="text-lime" />
                </button>
              ))}
              <a href={BRAND.tel} className="btn btn-lime mt-2 w-full">
                <Phone size={17} /> Call {BRAND.phone}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
