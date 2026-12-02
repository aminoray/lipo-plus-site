import Link from "next/link";
import { heroSlides } from "@/lib/hero-slides";
import { assetPath } from "@/lib/site-content";

function ScenePhoto({ slide }: { slide: (typeof heroSlides)[number] }) {
  return (
    <img
      src={assetPath(slide.src)}
      alt={slide.alt}
      width={slide.width}
      height={slide.height}
      loading="lazy"
      style={{ objectPosition: slide.mobilePosition }}
    />
  );
}

export function PreviewEverydayGallery() {
  const moments = [
    {
      slide: heroSlides[1],
      eyebrow: "MORNING",
      caption: "朝の光と、わたしの時間。",
    },
    {
      slide: heroSlides[2],
      eyebrow: "TAKE A BREAK",
      caption: "ひと息つく、午後。",
    },
    {
      slide: heroSlides[7],
      eyebrow: "MY SPACE",
      caption: "いつもの場所に、ひとつ。",
    },
  ];
  return (
    <section
      id="everyday"
      className="dt-e-everyday dt-section"
      aria-labelledby="dt-e-everyday-title"
    >
      <div className="dt-e-gallery-heading">
        <span className="dt-kicker">LIPO PLUS IN YOUR DAY</span>
        <h2 id="dt-e-everyday-title">
          何気ない時間に、
          <br />
          小さなプラスを。
        </h2>
        <p>
          朝の光も、ひと息つく午後も。
          <br />
          自分のペースで過ごす、いつもの一日。
        </p>
      </div>
      <div className="dt-e-moments">
        {moments.map(({ slide, eyebrow, caption }) => (
          <figure key={slide.id}>
            <div className="dt-e-scene">
              <ScenePhoto slide={slide} />
            </div>
            <figcaption>
              <span>{eyebrow}</span>
              <p>{caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function PreviewPhotoJournal() {
  const stories = [
    {
      slide: heroSlides[5],
      href: "/c-lab/vitamin-c-basics/",
      category: "ビタミンCの基礎知識",
      title: "ビタミンCを、もっと身近に。",
    },
    {
      slide: heroSlides[4],
      href: "/c-lab/how-to-enjoy/",
      category: "LIPO PLUSの飲み方",
      title: "自分に合う飲み方を。",
    },
  ];
  return (
    <section
      id="journal"
      className="dt-e-journal dt-section"
      aria-labelledby="dt-e-journal-title"
    >
      <div className="dt-e-gallery-heading">
        <span className="dt-kicker">C LAB / JOURNAL</span>
        <h2 id="dt-e-journal-title">知ることも、日々のプラスに。</h2>
      </div>
      <div className="dt-e-journal-grid">
        {stories.map(({ slide, href, category, title }) => (
          <Link key={href} href={href} className="dt-e-story">
            <div className="dt-e-scene">
              <ScenePhoto slide={slide} />
            </div>
            <div className="dt-e-story-copy">
              <span>{category}</span>
              <h3>{title}</h3>
              <span className="dt-text-link">読みものを見る</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
