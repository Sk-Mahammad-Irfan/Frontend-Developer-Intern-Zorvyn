import { useState, useEffect } from "react";
import { fmt } from "../utils";

export default function StatCard({
  label,
  value,
  sub,
  subColor = "text-white/30",
  delay = 0,
  accent = "text-white",
}) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const STEPS = 40;
    const DURATION = 900;
    let step = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        step++;
        setDisplayed(Math.floor((step / STEPS) * value));
        if (step >= STEPS) {
          setDisplayed(value);
          clearInterval(interval);
        }
      }, DURATION / STEPS);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <div
      className="glass rounded-2xl p-6 card-hover animate-fade-up glow-gold"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both" }}
    >
      <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">
        {label}
      </p>
      <p className={`font-serif text-3xl mb-2 ${accent}`}>{fmt(displayed)}</p>
      <p className={`text-xs font-mono ${subColor}`}>{sub}</p>
    </div>
  );
}
