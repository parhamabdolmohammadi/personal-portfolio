// Star ratings are out of this many stars.
const MAX_STARS = 5;

/**
 * e.g. ★★★★☆ — filled stars in cyan, the rest faded.
 * Half ratings (like 4.5) show the next star half filled.
 */
export default function Stars({
  count,
  className = "text-xs",
}: {
  count: number;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={`${count} out of ${MAX_STARS} stars`}
      className={`shrink-0 ${className}`}
    >
      {Array.from({ length: MAX_STARS }, (_, i) => {
        // How much of this star is filled: 1, 0.5 or 0
        const fill = Math.min(Math.max(count - i, 0), 1);
        return (
          <span key={i} aria-hidden className="relative inline-block">
            <span className="text-foreground/20">★</span>
            {fill > 0 && (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden text-brand"
                style={{ width: `${fill * 100}%` }}
              >
                ★
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
