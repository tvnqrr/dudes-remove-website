"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ index, eyebrow, title, body }: { index: string; eyebrow: string; title: ReactNode; body?: ReactNode }) {
  return (
    <Reveal className="mb-10 grid gap-5 md:mb-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
      <div>
        <p className="eyebrow mb-4">
          {index} / {eyebrow}
        </p>
        <h2 className="display text-[clamp(2.8rem,6vw,5.2rem)]">{title}</h2>
      </div>
      {body && <p className="max-w-md text-[16px] leading-relaxed text-muted lg:justify-self-end">{body}</p>}
    </Reveal>
  );
}
