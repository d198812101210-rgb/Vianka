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
      <g transform="translate(48 48) scale(1.92)">
        <g fill="none" stroke="var(--color-paper)" strokeLinecap="round" strokeWidth="3.3">
          <path d="M27 48C19 42 3 32 3 20 3 8 17 4 27 15 37 4 51 8 51 20c0 12-16 22-24 28Z" />
          <path d="M6 28Q15 23 27 28T48 28M13 36Q20 32 28 36T41 36" />
        </g>
        <path d="M18 23a9 9 0 0 1 18 2q-4 1-9-1.5T18 23" fill="#ffcd80" />
      </g>
    </svg>
  );
}
