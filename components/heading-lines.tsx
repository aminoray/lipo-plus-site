export function HeadingLines({
  text,
  mobileOnly = false,
}: {
  text: string;
  mobileOnly?: boolean;
}) {
  return text.split("\n").map((line) => (
    <span
      className={`about-heading-line${mobileOnly ? " about-heading-line--mobile" : ""}`}
      key={line}
    >
      {line}
    </span>
  ));
}
