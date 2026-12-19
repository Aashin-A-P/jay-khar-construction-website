"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { mountHomeInteractions } from "./home-interactions.mjs";

export function HomeExperience({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const frame = requestAnimationFrame(() => {
      if (page.current) cleanup = mountHomeInteractions(page.current);
    });
    return () => {
      cancelAnimationFrame(frame);
      cleanup?.();
    };
  }, []);

  return (
    <div className="construction-home" ref={page}>
      {children}
    </div>
  );
}
