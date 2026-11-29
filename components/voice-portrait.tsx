"use client";
import { useState } from "react";
import type { Voice } from "@/lib/voices";
import { assetPath } from "@/lib/site-content";

export function VoicePortrait({ voice }: { voice: Voice }) {
  const [failed, setFailed] = useState(false);
  const initial = Array.from(voice.name.trim())[0]?.toUpperCase() ?? "";
  return (
    <span className="voice-portrait">
      {voice.portrait && !failed ? (
        <img
          src={assetPath(voice.portrait.src)}
          alt={voice.portrait.alt ?? `${voice.name}さんの写真`}
          width={72}
          height={72}
          loading="lazy"
          style={{ objectPosition: voice.portrait.position ?? "center" }}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="voice-initial" aria-hidden="true">
          {initial}
        </span>
      )}
    </span>
  );
}
