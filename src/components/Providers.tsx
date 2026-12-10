"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { QuoteProvider } from "@/lib/quote";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <QuoteProvider>{children}</QuoteProvider>
    </MotionConfig>
  );
}
