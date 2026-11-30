"use client";

import { useState } from "react";
import { assetPath } from "@/lib/site-content";

export function ShareButton({ path, label = "URLをコピー" }: { path: string; label?: string }) {
  const [status, setStatus] = useState("");
  const [fallback, setFallback] = useState("");
  async function copy() {
    const url = new URL(assetPath(path), window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setFallback("");
      setStatus("URLをコピーしました。");
    } catch {
      setFallback(url);
      setStatus("下のURLを選択してコピーしてください。");
    }
  }
  return (
    <div className="dt-share">
      <button className="dt-pill dt-share-button" onClick={copy}>{label}</button>
      <span className="dt-copy-status" role="status">{status}</span>
      {fallback && <input aria-label="共有URL" readOnly value={fallback} onFocus={(event) => event.currentTarget.select()} />}
    </div>
  );
}
