export default function Logo({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mindstudy-mark" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(var(--primary))" />
          <stop offset="1" stopColor="hsl(var(--primary) / 0.58)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#mindstudy-mark)" />
      <path
        d="M12 15.5c4-1.4 8-1 12 1.6 4-2.6 8-3 12-1.6v16.4c-4-1.4-8-1-12 1.6-4-2.6-8-3-12-1.6V15.5Z"
        fill="hsl(var(--primary-foreground))"
        opacity="0.94"
      />
      <path
        d="M24 17.1v16.4"
        stroke="hsl(var(--primary))"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}