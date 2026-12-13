/**
 * Jagged, hand-torn paper edge.
 *
 * Renders an SVG whose top boundary is an irregular torn line and whose
 * bottom is straight — solid-filled with `currentColor`, so colour it with
 * a Tailwind text-* class (e.g. `text-paper`). Position it so its bottom
 * overlaps the sheet it caps, and the torn silhouette reads against
 * whatever sits behind the sheet.
 */
const POINTS = [
  26, 34, 22, 38, 28, 42, 24, 36, 30, 44, 26, 34, 22, 40, 28, 36, 24, 42, 30,
  26, 38, 24, 34, 28, 40, 26, 32, 22,
];

export default function TornPaperEdge({ className = "" }) {
  const step = 1440 / (POINTS.length - 1);
  const top = POINTS.map((y, i) => `${(i * step).toFixed(1)},${y}`).join(" ");

  return (
    <svg
      className={className}
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <polygon points={`0,60 ${top} 1440,60`} fill="currentColor" />
    </svg>
  );
}