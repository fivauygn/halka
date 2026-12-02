const MEMBERS = 6;
const CENTER = 160;
const RADIUS = 112;

/** Members sit on a ring; a gold spoke steps from one member to the next, the way the pot
 * moves to whoever's turn it is. The motion stops when the user prefers reduced motion. */
export function HalkaRing({ className }: { className?: string }) {
  const beads = Array.from({ length: MEMBERS }, (_, i) => {
    const angle = (i / MEMBERS) * 2 * Math.PI - Math.PI / 2;
    return { x: CENTER + RADIUS * Math.cos(angle), y: CENTER + RADIUS * Math.sin(angle) };
  });

  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-label="Six members on a ring; the pot moves to each member in turn"
    >
      <circle
        cx={CENTER}
        cy={CENTER}
        r={RADIUS}
        fill="none"
        className="stroke-card-border"
        strokeWidth="2"
        strokeDasharray="2 8"
        strokeLinecap="round"
      />

      <g className="halka-turn">
        <line
          x1={CENTER}
          y1={CENTER}
          x2={CENTER}
          y2={CENTER - RADIUS + 26}
          className="stroke-gold"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx={CENTER} cy={CENTER - RADIUS} r="30" className="fill-gold/25 stroke-gold" strokeWidth="2" />
      </g>

      {beads.map(({ x, y }, i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="20" fill="#1c4f8c" />
          <circle cx={x} cy={y} r="16" fill="#f4ead2" />
          <circle cx={x} cy={y} r="12" fill="#0e93a0" />
          <circle cx={x} cy={y} r="7" fill="#f4ead2" />
          <circle cx={x} cy={y} r="4" fill="#0c2224" />
        </g>
      ))}

      <circle cx={CENTER} cy={CENTER} r="34" className="fill-gold" />
      <circle cx={CENTER} cy={CENTER} r="26" fill="none" className="stroke-gold-light" strokeWidth="2" />
    </svg>
  );
}
