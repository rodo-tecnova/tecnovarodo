export default function CircuitDivider() {
  return (
    <div className="relative mx-auto my-2 h-10 w-full max-w-6xl px-6">
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <line x1="0" y1="20" x2="520" y2="20" stroke="var(--color-line)" strokeWidth="1" />
        <line x1="680" y1="20" x2="1200" y2="20" stroke="var(--color-line)" strokeWidth="1" />
        <path
          d="M520 20 L560 20 L580 8 L620 8 L640 20 L680 20"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
        />
        <circle cx="580" cy="8" r="3" fill="var(--color-accent)" />
        <circle cx="640" cy="20" r="3" fill="var(--color-signal)" />
      </svg>
    </div>
  );
}
