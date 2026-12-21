const paths = {
  person: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0",
  plane: "M3 9l8 1 7-7c2-2 5 1 3 3l-7 7 1 8-2 1-3-7-4 3v3l-3-3-2-2 3-1 3-4-6-1z",
  check: "m5 12 4 4L19 6",
  plus: "M5 12h14M12 5v14",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5.5 4-5.5 16 0 20 5.5-4 5.5-16 0-20Z",
  families: "M12 21S2 15 2 8.5C2 3 8 1.5 12 6c4-4.5 10-3 10 2.5C22 15 12 21 12 21Z",
  business: "M2 21h20M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M9 7h1m4 0h1m-6 4h1m4 0h1m-5 10v-5h4v5",
  responders: "M12 2c3 2 6 3 9 3v6c0 5-4 9-9 11-5-2-9-6-9-11V5c3 0 6-1 9-3Zm-3.5 9.5h7M12 8v7",
  book: "M12 6C8 3 4 4 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-2 0-6-1-10 2Zm0 0v14",
  menu: "M3 5h18M3 12h18M3 19h18",
  close: "M5 5l14 14m0-14L5 19",
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function FlightPath() {
  const route = "M2 86C46 40 95 120 121 65C134 32 91 37 99 62C106 84 158 69 189 31";
  return (
    <svg aria-hidden="true" className="flight" viewBox="0 0 230 104" fill="none">
      <defs>
        <mask id="flight-trail" maskUnits="userSpaceOnUse" x="0" y="0" width="230" height="104">
          <path className="flight-ink" d={route} stroke="white" strokeWidth="5" pathLength="1" />
        </mask>
      </defs>
      <path
        d={route}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="5 6"
        mask="url(#flight-trail)"
      />
      <g className="flight-plane" style={{ offsetPath: `path("${route}")` }}>
        <path d="M186 19 229 2l-15 43-10-15-9 8 2-13z" fill="currentColor" />
        <path d="m197 25 27-19-20 24-9 8" stroke="#fcfaf4" strokeWidth="1.7" />
      </g>
    </svg>
  );
}

export function StoryRoute() {
  const route = "M6 65C61 6 87 99 155 79C218 60 196 6 169 26C162 31 159 38 159 38C149 8 111 19 123 49C138 87 244 117 325 40";
  return (
    <svg
      aria-hidden="true"
      className="story-route mt-5 w-72 max-w-full text-[#ffcd80] lg:w-96"
      viewBox="0 0 374 108"
      fill="none"
    >
      <circle cx="6" cy="65" r="4" fill="currentColor" />
      <path d={route} stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" pathLength="1" />
      <g style={{ offsetPath: `path("${route}")` }}>
        <path d="M309 26 370 4l-20 61-16-18-14 11 4-18z" fill="currentColor" />
        <path d="M324 40 364 10l-30 37-14 11" stroke="var(--color-teal-deep)" strokeWidth="2" />
      </g>
    </svg>
  );
}
