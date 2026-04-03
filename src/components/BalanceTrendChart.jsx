import { useState } from "react";
import { MONTHLY_DATA } from "../data";
import { fmtShort } from "../utils";

const W = 520,
  H = 180,
  PAD = 40;

export default function BalanceTrendChart() {
  const data = MONTHLY_DATA;
  const maxVal = Math.max(...data.map((d) => Math.max(d.income, d.expenses)));
  const toX = (i) => PAD + (i / (data.length - 1)) * (W - PAD * 2);
  const toY = (v) => PAD + (1 - v / maxVal) * (H - PAD * 1.5);

  const linePath = (key) =>
    data
      .map((d, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(d[key])}`)
      .join(" ");

  const areaPath = (key) =>
    `${linePath(key)} L${toX(data.length - 1)},${H} L${toX(0)},${H} Z`;

  const [hovered, setHovered] = useState(null);

  return (
    <div
      className="glass rounded-2xl p-6 animate-fade-up"
      style={{ animationDelay: "300ms", animationFillMode: "both" }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-xs font-mono text-white/30 uppercase tracking-widest">
            Balance Trend
          </p>
          <p className="font-serif text-lg text-white">Last 7 Months</p>
        </div>
        <div className="flex gap-5 text-xs font-mono">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-0.5 bg-green-400 rounded" />
            <span className="text-white/40">Income</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-0.5 bg-red-400 rounded" />
            <span className="text-white/40">Expense</span>
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          style={{ minWidth: "300px", height: "160px" }}
        >
          <defs>
            <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f87171" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f87171" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((r) => (
            <line
              key={r}
              x1={PAD}
              y1={toY(maxVal * r)}
              x2={W - PAD}
              y2={toY(maxVal * r)}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
              strokeDasharray="4,4"
            />
          ))}

          <path d={areaPath("income")} fill="url(#gIncome)" />
          <path d={areaPath("expenses")} fill="url(#gExpense)" />

          <path
            d={linePath("income")}
            fill="none"
            stroke="#4ade80"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="chart-line"
          />
          <path
            d={linePath("expenses")}
            fill="none"
            stroke="#f87171"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="chart-line-2"
          />

          {data.map((d, i) => (
            <g
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: "pointer" }}
            >
              <rect
                x={toX(i) - 20}
                y={PAD}
                width={40}
                height={H - PAD}
                fill="transparent"
              />

              <circle
                cx={toX(i)}
                cy={toY(d.income)}
                r={hovered === i ? 5 : 3}
                fill="#4ade80"
                stroke="#060b18"
                strokeWidth="2"
                style={{ transition: "r 0.15s" }}
              />
              <circle
                cx={toX(i)}
                cy={toY(d.expenses)}
                r={hovered === i ? 5 : 3}
                fill="#f87171"
                stroke="#060b18"
                strokeWidth="2"
                style={{ transition: "r 0.15s" }}
              />

              {hovered === i && (
                <g>
                  <rect
                    x={toX(i) - 45}
                    y={toY(d.income) - 40}
                    width={90}
                    height={36}
                    rx={6}
                    fill="rgba(6,11,24,0.95)"
                    stroke="rgba(245,200,66,0.3)"
                    strokeWidth="1"
                  />
                  <text
                    x={toX(i)}
                    y={toY(d.income) - 24}
                    textAnchor="middle"
                    fill="#4ade80"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                  >
                    {fmtShort(d.income)}
                  </text>
                  <text
                    x={toX(i)}
                    y={toY(d.income) - 12}
                    textAnchor="middle"
                    fill="#f87171"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                  >
                    {fmtShort(d.expenses)}
                  </text>
                </g>
              )}

              <text
                x={toX(i)}
                y={H - 2}
                textAnchor="middle"
                fill="rgba(255,255,255,0.3)"
                fontSize="9"
                fontFamily="JetBrains Mono"
              >
                {d.month}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
