"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { heroSlides, heroTiming } from "@/lib/hero-slides";
import { assetPath } from "@/lib/site-content";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import "swiper/css";
import "swiper/css/effect-fade";

export function HeroSlideshow() {
  const root = useRef<HTMLDivElement>(null);
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const shouldPlay = playing && !reduced && inView && pageVisible && !hovered;

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(
      ([entry]) =>
        setInView(entry.isIntersecting && entry.intersectionRatio >= 0.2),
      { threshold: [0, 0.2] },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    if (shouldPlay) swiper.autoplay.start();
    else swiper.autoplay.stop();
  }, [swiper, shouldPlay]);

  const move = (direction: "previous" | "next") => {
    setPlaying(false);
    if (direction === "previous") swiper?.slidePrev();
    else swiper?.slideNext();
  };

  return (
    <div
      ref={root}
      className="hero-slideshow"
      data-autoplay={shouldPlay ? "running" : "paused"}
      data-concept={heroSlides[active].concept}
      role="region"
      aria-roledescription="カルーセル"
      aria-label="LIPO PLUSの商品写真"
      onFocusCapture={(event) => {
        // Focusing the pause control must not change its action before a click.
        if (!(event.target as HTMLElement).closest(".hero-playback"))
          setPlaying(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? "previous" : "next");
        }
      }}
    >
      <div className="home-hero-photo">
        <Swiper
          modules={[Autoplay, EffectFade, A11y]}
          className="hero-swiper"
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={reduced ? 0 : heroTiming.fade}
          slidesPerView={1}
          loop
          autoplay={{
            enabled: false,
            delay: heroTiming.hold,
            disableOnInteraction: true,
          }}
          onSwiper={setSwiper}
          onRealIndexChange={(instance) => {
            root.current?.style.setProperty("--slide-progress", "0");
            setActive(instance.realIndex);
          }}
          onAutoplayTimeLeft={(_, __, progress) => {
            root.current?.style.setProperty(
              "--slide-progress",
              String(Math.max(0, Math.min(1, 1 - progress))),
            );
          }}
          onSliderFirstMove={() => setPlaying(false)}
          a11y={{
            containerRoleDescriptionMessage: "商品写真のスライドショー",
            itemRoleDescriptionMessage: "商品写真",
            slideLabelMessage: "{{index}} / {{slidesLength}}",
          }}
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={slide.src} aria-hidden={index !== active}>
              <img
                className="hero-slide-image"
                src={assetPath(slide.src)}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                fetchPriority={index === 0 ? "high" : "low"}
                loading={index === 0 ? "eager" : "lazy"}
                style={
                  {
                    "--hero-position": slide.position,
                    "--hero-mobile-position": slide.mobilePosition,
                  } as CSSProperties
                }
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div
        className="hero-controls"
        aria-label="スライドショーの操作"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
      >
        <span className="hero-slide-count" aria-hidden="true">
          <b>{String(active + 1).padStart(2, "0")}</b>
          <span> / {String(heroSlides.length).padStart(2, "0")}</span>
          <span className="hero-slide-label">
            {heroSlides[active].concept}｜{heroSlides[active].label}
          </span>
        </span>
        <div className="hero-progress">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`${index + 1}枚目：${slide.label}`}
              title={`${slide.concept}｜${slide.label}`}
              aria-current={active === index ? "true" : undefined}
              disabled={!swiper}
              onClick={() => {
                setPlaying(false);
                swiper?.slideToLoop(index);
              }}
            >
              <span className="hero-progress-track">
                <span />
              </span>
            </button>
          ))}
        </div>
        <div className="hero-navigation">
          <button
            type="button"
            className="hero-control hero-previous"
            aria-label="前の写真"
            onClick={() => move("previous")}
            disabled={!swiper}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 12H4m6-6-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="hero-control hero-next"
            aria-label="次の写真"
            onClick={() => move("next")}
            disabled={!swiper}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 12h16m-6-6 6 6-6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="hero-control hero-playback"
            aria-label={
              reduced
                ? "自動再生は端末の設定により停止中"
                : playing
                  ? "スライドショーを一時停止"
                  : "スライドショーを再生"
            }
            disabled={!swiper || reduced}
            onClick={() => setPlaying(!playing)}
          >
            {playing && !reduced ? (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M8 5v14M16 5v14" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m8 5 11 7-11 7Z" />
              </svg>
            )}
          </button>
        </div>
      </div>
      <p
        className="sr-only"
        aria-live={shouldPlay ? "off" : "polite"}
        aria-atomic="true"
      >
        {active + 1} / {heroSlides.length}：{heroSlides[active].label}
      </p>
    </div>
  );
}
