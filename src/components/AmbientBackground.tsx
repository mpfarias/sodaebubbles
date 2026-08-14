"use client";

import { useEffect, useState } from "react";

const COLORS = ["#00E5FF", "#FF2095", "#FFD600", "#39FF14", "#A855F7"];

export function AmbientBackground() {
  const [bubbles, setBubbles] = useState<
    { id: number; size: number; left: number; duration: number; delay: number; color: string }[]
  >([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setBubbles(
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        size: 8 + Math.random() * 22,
        left: Math.random() * 100,
        duration: 10 + Math.random() * 16,
        delay: -Math.random() * 18,
        color: COLORS[i % COLORS.length],
      }))
    );
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <span className="animate-drift absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-cyan opacity-35 blur-[80px]" />
      <span
        className="animate-drift absolute -left-32 bottom-[10%] h-[22rem] w-[22rem] rounded-full bg-pink opacity-30 blur-[80px]"
        style={{ animationDelay: "-6s" }}
      />
      <span
        className="animate-drift absolute right-[10%] top-[45%] h-64 w-64 rounded-full bg-lime opacity-15 blur-[80px]"
        style={{ animationDelay: "-12s" }}
      />
      {bubbles.map((b) => (
        <span
          key={b.id}
          className="bubble"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
            borderColor: b.color,
          }}
        />
      ))}
    </div>
  );
}
