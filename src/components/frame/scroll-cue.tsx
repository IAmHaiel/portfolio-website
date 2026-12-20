/*
 * DESIGN.md §2.1 bottom-center scroll cue: a thin hand-drawn-style down arrow.
 * Static in Phase 2; purely decorative, so it is hidden from assistive tech.
 */
export function ScrollCue() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="16"
      height="32"
      viewBox="0 0 16 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-text-muted"
    >
      <path d="M8.2 2.5C7.6 9 8.7 15.5 7.9 22.5C7.8 24.6 7.9 26.8 8 29" />
      <path d="M3.2 23.6C5 25.4 6.6 27.2 8 29.2C9.3 27.1 11 25.2 12.9 23.3" />
    </svg>
  );
}
