import type { SVGProps } from "react";

/** WhatsApp glyph (lucide no longer ships brand icons) */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.45-9.45 9.45m8.04-17.49A11.3 11.3 0 0 0 12.05.68C5.78.68.68 5.78.68 12.04c0 2 .52 3.96 1.52 5.68L.58 23.6l6.02-1.58a11.3 11.3 0 0 0 5.44 1.39h.01c6.26 0 11.36-5.1 11.36-11.37 0-3.03-1.18-5.89-3.32-8.03" />
    </svg>
  );
}

/** V Care mark: a "V" cupped like two hands, with a marigold dot */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="20" fill="var(--color-leaf)" />
        <path
          d="M9.5 13.5c3.2 0 5 1.6 6.4 4.8L20 27.8l4.1-9.5c1.4-3.2 3.2-4.8 6.4-4.8"
          fill="none"
          stroke="#fff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="12" r="3.4" fill="var(--color-marigold)" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] font-bold tracking-tight text-leaf">V Care</span>
        <span className="block text-[0.72rem] font-semibold text-ink-soft">Health Services</span>
      </span>
    </span>
  );
}

/** The toran — a marigold-and-mango-leaf garland hung over the doorway, in scalloped swags. */
export function Toran({ className = "" }: { className?: string }) {
  const width = 1200;
  const swags = 5;
  const perSwag = 6; // hanging pieces per swag
  const swagW = width / swags;
  const top = 10;
  const depth = 34;
  const ropeY = (x: number) => top + depth * Math.sin(Math.PI * ((x % swagW) / swagW));
  const rope = Array.from({ length: swags })
    .map((_, i) => `M${i * swagW} ${top} Q ${i * swagW + swagW / 2} ${top + depth * 2} ${(i + 1) * swagW} ${top}`)
    .join(" ");
  const pieces = Array.from({ length: swags * perSwag }).map((_, i) => {
    const x = (i + 0.5) * (swagW / perSwag);
    return { x, y: ropeY(x), leaf: i % 2 === 1, alt: Math.floor(i / 2) % 2 === 0 };
  });
  return (
    <svg viewBox={`0 0 ${width} 130`} preserveAspectRatio="xMidYMin slice" className={className} aria-hidden="true">
      <path d={rope} fill="none" stroke="var(--color-marigold-deep)" strokeWidth="2" />
      {pieces.map((p, i) => (
        <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
          {p.leaf ? (
            <path d="M0 0 C 9 16, 7 36, 0 50 C -7 36, -9 16, 0 0 Z" fill={p.alt ? "var(--color-leaf)" : "#2f7a5f"} />
          ) : (
            <>
              <line x1="0" y1="0" x2="0" y2="32" stroke="var(--color-marigold-deep)" strokeWidth="1.5" />
              <circle cx="0" cy="13" r="10" fill={p.alt ? "var(--color-marigold)" : "#f0b24c"} />
              <circle cx="0" cy="13" r="5" fill="var(--color-marigold-deep)" opacity=".35" />
              <circle cx="0" cy="33" r="7" fill={p.alt ? "#f0b24c" : "var(--color-marigold)"} />
            </>
          )}
        </g>
      ))}
      {/* knots where swags meet */}
      {Array.from({ length: swags + 1 }).map((_, i) => (
        <circle key={`k${i}`} cx={i * swagW} cy={top} r="6" fill="var(--color-marigold-deep)" />
      ))}
    </svg>
  );
}
