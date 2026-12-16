import { Box, Dots } from "@/components/pipeline-iso";
import { isoBox, isoPath, px, S } from "@/lib/iso";

/**
 * Case file 03: what happens to a risky line in a transcript. The top lane
 * runs transcript -> first pass -> research, which checks three sources; the
 * line then drops to the red team and comes back along the lower lane through
 * a human reviewer to the clean copy. Everything tagged cmp-s1 to cmp-s3 is
 * dimmed until the scene reaches that step.
 */

const SOURCES = [
  { id: "web", u: 4.5, dx: 0, dur: 3.4 },
  { id: "filings", u: 6.6, dx: 6, dur: 2.8 },
  { id: "company", u: 8.7, dx: 14, dur: 4.2 },
];

const NODES = [
  ...SOURCES.map((s) => ({ id: s.id, u: s.u - 0.45, v: -1.85, w: 0.9, d: 0.9, h: 0.5, label: s.id, stage: "cmp-s1" })),
  { id: "first", u: 2.9, v: 1.05, w: 1.4, d: 1.4, h: 0.7, label: "first pass", stage: "cmp-s1" },
  { id: "research", u: 5.8, v: 0.95, w: 1.6, d: 1.6, h: 1.0, label: "research", stage: "cmp-s1" },
  { id: "redteam", u: 5.8, v: 5.2, w: 1.6, d: 1.6, h: 1.0, label: "red team", stage: "cmp-s2" },
  { id: "reviewer", u: 2.9, v: 5.3, w: 1.4, d: 1.4, h: 0.5, label: "reviewer", stage: "cmp-s3" },
];

// Lane centrelines: the AI's lane on top, the way back out below.
const TOP = 1.75;
const LOW = 6.0;

const sourcePath = (u: number) => isoPath([[u, -1.4], [u, -0.1], [6.6, -0.1], [6.6, TOP]]);
const readPath = isoPath([[1.0, TOP], [6.6, TOP]]);
const attackPath = isoPath([[6.6, TOP], [6.6, LOW]]);
const reviewPath = isoPath([[6.6, LOW], [1.0, LOW]]);

const EDGES = [
  { d: readPath, stage: "cmp-s1" },
  ...SOURCES.map((s) => ({ d: sourcePath(s.u), stage: "cmp-s1" })),
  { d: attackPath, stage: "cmp-s2" },
  { d: reviewPath, stage: "cmp-s3" },
];

// Left-hand labels hang from their right edge, so the larger phone size grows
// away from the box beside them.
const LABELS: { text: string; at: [number, number]; dx: number; dy: number; anchor: "middle" | "end"; className: string }[] = [
  { text: "transcript", at: [1.8, 2.55], dx: 17.5, dy: 20, anchor: "end", className: "" },
  { text: "first pass", at: [4.3, 2.45], dx: 25.5, dy: 20, anchor: "end", className: "cmp-n cmp-s1" },
  { text: "research", at: [7.4, 2.55], dx: 14, dy: 20, anchor: "middle", className: "cmp-n cmp-s1" },
  { text: "red team", at: [7.4, 6.8], dx: 0, dy: 20, anchor: "middle", className: "cmp-n cmp-s2" },
  { text: "reviewer", at: [4.3, 6.7], dx: 34.8, dy: 20, anchor: "end", className: "cmp-n cmp-s3" },
  { text: "clean copy", at: [1.8, 6.8], dx: 19.5, dy: 22, anchor: "end", className: "cmp-n cmp-s3 max-sm:translate-x-[11px]" },
];

const NOTES = [
  { text: "one risky line", fill: "var(--color-red)" },
  { text: "needs a dated public quote", fill: "var(--color-blue)" },
  { text: "reads it like a client would", fill: "var(--color-red)" },
  { text: "nothing goes out without them", fill: "var(--color-blue)" },
];

const INK = "var(--color-ink)";

/** Three stacked pages of text. The third line is the one the story follows. */
function Sheets({ v, line }: { v: number; line: { stroke: string; strokeWidth: number; strokeLinecap: "round" | "butt" } }) {
  const u = 0.2;
  const size = 1.6;
  return (
    <>
      {[0, 0.1, 0.2].map((z) => (
        <polygon key={z} points={isoBox(u, v, size, size, z).top} fill="#ffffff" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      ))}
      <g transform={`translate(0 ${-0.2 * S})`} stroke="#b9c3dd" strokeWidth="2" strokeLinecap="round" fill="none">
        {[0, 1, 2, 3, 4].map((i) => {
          const at = v + 0.28 + (i * (size - 0.5)) / 4;
          const end = u + size - 0.25 - (i === 1 || i === 4 ? 0.35 : 0);
          return <path key={i} d={isoPath([[u + 0.25, at], [end, at]])} {...(i === 2 ? line : {})} />;
        })}
      </g>
    </>
  );
}

export function ComplianceIso() {
  const desk = px(3.6, LOW, 0.5);

  return (
    <svg
      viewBox="-226 -30 606 320"
      role="img"
      aria-label="Isometric diagram: a transcript with one risky line goes through a first pass and a research agent that checks the web, filings and company documents, then a red team, then a human reviewer, and comes out as a clean copy with that line blacked out."
      className="h-auto w-full"
    >
      {/* Drafting grid */}
      <g opacity="0.5" stroke="var(--color-bluesoft)" strokeWidth="1" fill="none">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={`u${i}`} d={isoPath([[i - 0.6, -2.8], [i - 0.6, 7.6]])} />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <path key={`v${i}`} d={isoPath([[-0.8, i - 2.8], [10.6, i - 2.8]])} />
        ))}
      </g>

      {/* Each edge twice: a faint trace that is always there, and the lit line the scene draws over it */}
      <g fill="none" stroke="var(--color-blue)" strokeWidth="1.8">
        {EDGES.map((e) => (
          <path key={e.d} d={e.d} opacity="0.16" />
        ))}
        {EDGES.map((e) => (
          <path key={e.d} d={e.d} className={`cmp-e ${e.stage}`} pathLength={1} />
        ))}
      </g>

      {/* Traffic, under the boxes so it passes behind them */}
      <Dots path={readPath} count={2} dur={4.6} color="var(--color-blue)" className="cmp-dots cmp-s1" />
      {SOURCES.map((s) => (
        <Dots key={s.id} path={sourcePath(s.u)} count={1} dur={s.dur} color="var(--color-blue)" className="cmp-dots cmp-s1" />
      ))}
      <Dots path={attackPath} count={1} dur={3.2} color="var(--color-blue)" className="cmp-dots cmp-s2" />
      <Dots path={reviewPath} count={2} dur={4.6} color="var(--color-blue)" className="cmp-dots cmp-s3" />

      {/* Nodes, back to front */}
      <Sheets v={0.95} line={{ stroke: "var(--color-red)", strokeWidth: 3.4, strokeLinecap: "round" }} />
      {NODES.map((n) => (
        <g key={n.id} className={`cmp-n ${n.stage}`}>
          <Box n={n} />
        </g>
      ))}
      <g className="cmp-n cmp-s3" transform={`translate(${desk.x.toFixed(1)} ${desk.y.toFixed(1)})`} stroke={INK} strokeWidth="1.4" strokeLinejoin="round">
        <path d="M-12 3 C-12 -16 12 -16 12 3 Z" fill="var(--color-bluesoft)" />
        <circle cy="-21" r="8" fill="#ffffff" />
      </g>
      <g className="cmp-n cmp-s3">
        <Sheets v={5.2} line={{ stroke: INK, strokeWidth: 5, strokeLinecap: "butt" }} />
      </g>

      {/* Labels and notes. Sizes step up on phones, where the figure renders at about half scale. */}
      <g fontFamily="var(--font-geist-mono)" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">
        <g className="text-[14.5px] max-sm:text-[16.5px]" fontWeight="600" fill={INK}>
          {LABELS.map((l) => {
            const at = px(...l.at);
            return (
              <text key={l.text} className={l.className} x={(at.x + l.dx).toFixed(1)} y={(at.y + l.dy).toFixed(1)} textAnchor={l.anchor}>
                {l.text}
              </text>
            );
          })}
        </g>
        <g className="text-[12.5px] max-sm:text-[15px]" fontWeight="500" fill="var(--color-muted)">
          {SOURCES.map((s) => {
            const at = px(s.u, -1.4);
            return (
              <text key={s.id} className="cmp-n cmp-s1" x={(at.x + s.dx).toFixed(1)} y={(at.y - 42).toFixed(1)} textAnchor="middle">
                {s.id}
              </text>
            );
          })}
        </g>
        <g className="text-[13.5px] max-sm:text-[16px]" fontWeight="700">
          {NOTES.map((n, i) => (
            <text key={n.text} className={`scene-note t-${i}`} x="372" y="262" textAnchor="end" fill={n.fill}>
              {n.text}
            </text>
          ))}
        </g>
      </g>
    </svg>
  );
}
