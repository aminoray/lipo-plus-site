/** The supplied overlapping-window icon, drawn as a crisp, color-inheriting SVG. */
export function ExternalLinkIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`external-link-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fillRule="evenodd"
        d="M4.5 0H24V19.5H4.5V0ZM6.4 1.9V17.6H22.1V1.9H6.4Z"
      />
      <path d="M0 4.5H1.9V22.1H19.5V24H0V4.5Z M11.1 5.9H18.3V13.1H16.4V9.15L10.96 14.6L9.6 13.24L15.04 7.8H11.1V5.9Z" />
    </svg>
  );
}
