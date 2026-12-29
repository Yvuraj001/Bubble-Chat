const strokes = {
  user: "M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2 M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  hash: "M10 3 6 21M18 3l-4 18M4 8h17M3 16h17",
  back: "M20 12H4m7-7-7 7 7 7",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4.65 2.5C12.5 12.3 12 12.6 12 14m0 3h.01",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  shuffle:
    "M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c1.7 0 3.2-1.4 4.7-3.3m4.6-5.5C15.7 7.3 17 6 18.5 6H21m-3-3 3 3-3 3",
  close: "M6 6l12 12M6 18 18 6",
  link: "M10 14l4-4m-2.5-3.5L14 4a4.25 4.25 0 1 1 6 6l-3 3a4.25 4.25 0 0 1-6 0m2-2a4.25 4.25 0 0 0-6 0l-3 3a4.25 4.25 0 1 0 6 6l2.5-2.5",
  check: "m5 12 4 4L19 6",
  leave: "M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m6-13 5 5-5 5m5-5H9",
  reply: "m10 5-7 6 7 6v-4c5 0 8 1 11 6 0-7-4-10-11-10z",
  send: "M12 20V4m-7 7 7-7 7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d={strokes[name]} />
    </svg>
  );
}
