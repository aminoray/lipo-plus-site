import { ExternalLinkIcon } from "@/components/external-link-icon";
import type { StoryParagraphContent } from "@/lib/founder-content";

export function StoryParagraph({
  paragraph,
}: {
  paragraph: StoryParagraphContent;
}) {
  if (paragraph.quote) {
    return (
      <blockquote className="story-quote">
        <p>{paragraph.text}</p>
      </blockquote>
    );
  }
  return (
    <p>
      {paragraph.emphasis ? <strong>{paragraph.text}</strong> : paragraph.text}
      {paragraph.reference && (
        <a
          className="story-reference"
          href={paragraph.reference.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {paragraph.reference.label}
          <ExternalLinkIcon />
          <span className="sr-only">（新しいタブで開きます）</span>
        </a>
      )}
    </p>
  );
}
