"use client";

const COLORS = ["#FFD700", "#FF6B6B", "#4ECDC4", "#A855F7", "#F97316", "#3B82F6", "#EC4899", "#22C55E"];
const SHAPES = ["rounded-full", "rounded-sm", "rounded-none"];

export function Confetti() {
  const pieces = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${(i * 3.7 + 5) % 100}%`,
    color: COLORS[i % COLORS.length],
    delay: `${(i * 0.7) % 8}s`,
    duration: `${6 + (i % 5)}s`,
    size: 6 + (i % 6),
    shape: SHAPES[i % SHAPES.length],
  }));

  return (
    <div aria-hidden="true">
      {pieces.map((p) => (
        <div
          key={p.id}
          className={`confetti-piece ${p.shape}`}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: 0.6,
          }}
        />
      ))}
    </div>
  );
}
