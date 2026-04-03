import { useState, useMemo } from "react";
import { CAT_COLORS } from "../data";
import { fmt, fmtShort } from "../utils";

const R = 52,
  CX = 70,
  CY = 70;

export default function SpendingDonut({ transactions }) {
  const [hov, setHov] = useState(null);

  const { slices, total } = useMemo(() => {
    const byCategory = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
      });

    const total = Object.values(byCategory).reduce((s, v) => s + v, 0);
    const entries = Object.entries(byCategory)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    let angle = -Math.PI / 2;
    const slices = entries.map(([cat, val]) => {
      const pct = val / total;
      const a1 = angle;
      const a2 = angle + pct * 2 * Math.PI;
      angle = a2;
      const x1 = CX + R * Math.cos(a1),
        y1 = CY + R * Math.sin(a1);
      const x2 = CX + R * Math.cos(a2),
        y2 = CY + R * Math.sin(a2);
      const large = pct > 0.5 ? 1 : 0;
      return {
        cat,
        val,
        pct,
        path: `M ${CX} ${CY} L ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} Z`,
        color: CAT_COLORS[cat] || "#888",
      };
    });
    return { slices, total };
  }, [transactions]);

  return (
    <div
      className="glass rounded-2xl p-6 animate-fade-up"
      style={{ animationDelay: "350ms", animationFillMode: "both" }}
    >
      <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-1">
        Spending
      </p>
      <p className="font-serif text-lg text-white mb-5">By Category</p>

      <div className="flex items-center gap-6">
        <div className="relative flex-shrink-0">
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle cx={CX} cy={CY} r={R} fill="rgba(255,255,255,0.03)" />
            {slices.map((s, i) => (
              <path
                key={i}
                d={s.path}
                fill={s.color}
                opacity={hov === null || hov === i ? 1 : 0.3}
                onMouseEnter={() => setHov(i)}
                onMouseLeave={() => setHov(null)}
                style={{
                  cursor: "pointer",
                  transition: "opacity 0.2s",
                  filter:
                    hov === i ? `drop-shadow(0 0 6px ${s.color})` : "none",
                }}
              />
            ))}

            <circle cx={CX} cy={CY} r={32} fill="#060b18" />

            {hov !== null ? (
              <>
                <text
                  x={CX}
                  y={CY - 4}
                  textAnchor="middle"
                  fill="white"
                  fontSize="11"
                  fontFamily="DM Serif Display"
                >
                  {(slices[hov].pct * 100).toFixed(0)}%
                </text>
                <text
                  x={CX}
                  y={CY + 9}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.4)"
                  fontSize="7"
                  fontFamily="JetBrains Mono"
                >
                  {fmtShort(slices[hov].val)}
                </text>
              </>
            ) : (
              <>
                <text
                  x={CX}
                  y={CY - 3}
                  textAnchor="middle"
                  fill="white"
                  fontSize="9"
                  fontFamily="DM Serif Display"
                >
                  {fmtShort(total)}
                </text>
                <text
                  x={CX}
                  y={CY + 9}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.3)"
                  fontSize="7"
                  fontFamily="JetBrains Mono"
                >
                  total
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="flex flex-col gap-2.5 flex-1 min-w-0">
          {slices.map((s, i) => (
            <div
              key={i}
              className="flex items-center gap-2 cursor-pointer"
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
            >
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background: s.color,
                  boxShadow: hov === i ? `0 0 6px ${s.color}` : "none",
                  transition: "box-shadow 0.2s",
                }}
              />
              <span className="text-xs text-white/50 truncate flex-1">
                {s.cat}
              </span>
              <span className="text-xs font-mono text-white/60 flex-shrink-0">
                {(s.pct * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
