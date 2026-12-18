type SealProps = {
  /** Unique per page: used for the SVG text path id. */
  id: string;
  ringText: string;
  className?: string;
  title?: string;
};

/**
 * Placeholder certification seal. Replace with the final badge artwork once the
 * name and logo are decided.
 */
export function Seal({ id, ringText, className, title }: SealProps) {
  const pathId = `seal-ring-${id}`;
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <path id={pathId} d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="var(--color-teal)" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="var(--color-paper)" strokeOpacity="0.35" />
      <circle cx="100" cy="100" r="56" fill="none" stroke="var(--color-paper)" strokeOpacity="0.35" />
      <text
        fill="var(--color-paper)"
        fontFamily="var(--font-text)"
        fontSize="13"
        fontWeight="600"
        letterSpacing="3.2"
      >
        <textPath href={`#${pathId}`} startOffset="0">
          {ringText}
        </textPath>
      </text>
      {/* Simple mark: an adult and a child under one roof — stands in for the future logo. */}
      <g fill="none" stroke="var(--color-paper)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M66 96 L100 68 L134 96" />
        <circle cx="89" cy="99" r="7.5" fill="var(--color-paper)" stroke="none" />
        <path d="M75 134 C75 114 103 114 103 134" />
        <circle cx="115" cy="111" r="5.5" fill="var(--color-clay-wash)" stroke="var(--color-clay-wash)" />
        <path d="M106 134 C106 121 124 121 124 134" stroke="var(--color-clay-wash)" />
      </g>
    </svg>
  );
}
