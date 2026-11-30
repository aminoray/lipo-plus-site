"use client";

import { ExternalLinkIcon } from "@/components/external-link-icon";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard, A11y } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { voices, voiceSource } from "@/lib/voices";
import { useReducedMotion } from "./use-reduced-motion";
import { VoicePortrait } from "@/components/voice-portrait";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function ReviewSlider() {
  const swiper = useRef<SwiperInstance | null>(null);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  return (
    <div
      className={`voices-carousel${ready ? " is-ready" : ""}`}
      role="region"
      aria-label="お客様の声スライダー"
      tabIndex={0}
      onFocusCapture={() => swiper.current?.keyboard.enable()}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node))
          swiper.current?.keyboard.disable();
      }}
    >
      <Swiper
        modules={[Navigation, Pagination, Keyboard, A11y]}
        slidesPerView={1}
        spaceBetween={24}
        speed={reduced ? 0 : 400}
        navigation
        pagination={{ clickable: true }}
        keyboard={{ enabled: false, onlyInViewport: true, pageUpDown: false }}
        autoplay={false}
        breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        a11y={{
          prevSlideMessage: "前のお客様の声",
          nextSlideMessage: "次のお客様の声",
          paginationBulletMessage: "{{index}}番目のお客様の声を表示",
          slideLabelMessage: "{{index}} / {{slidesLength}}",
          containerRoleDescriptionMessage: "お客様の声のカルーセル",
          itemRoleDescriptionMessage: "お客様の声",
        }}
        onSwiper={(instance) => {
          swiper.current = instance;
          setReady(true);
          requestAnimationFrame(() => {
            if (!instance.destroyed) instance.update();
          });
        }}
      >
        {voices.map((voice) => (
          <SwiperSlide key={voice.name}>
            <article className="voice-card">
              <div className="voice-person">
                <VoicePortrait
                  key={voice.portrait?.src ?? voice.name}
                  voice={voice}
                />
                <div>
                  <span className="eyebrow">CUSTOMER VOICE</span>
                  <span className="voice-name">{voice.name} さん</span>
                </div>
              </div>
              <h3>{voice.title}</h3>
              <p>{voice.summary}</p>
              <footer>
                <time dateTime={voice.date}>
                  {voice.date.replaceAll("-", ".")}
                </time>
              </footer>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
      <p className="voices-source">
        公式サイト掲載コメントの要約です。個人の感想です。
        <br />
        <a href={voiceSource} target="_blank" rel="noopener noreferrer">
          公式サイトで元のコメントを読む <ExternalLinkIcon />
        </a>
      </p>
    </div>
  );
}
