"use client";

import { useId, useRef } from "react";
import { site } from "@/lib/site-content";

export function LineFriendButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const label = <>LINEで友だち追加</>;
  if (site.line.friendUrl) {
    return (
      <a
        className="line-button"
        href={site.line.friendUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </a>
    );
  }
  return (
    <>
      <button
        type="button"
        className="line-button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {label}
      </button>
      <dialog
        ref={dialog}
        className="line-dialog"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="line-dialog-inner">
          <span className="eyebrow">DESIGN PREVIEW</span>
          <h2 id={titleId}>友だち追加は準備中です。</h2>
          <p>LINE公式の友だち追加リンクは、公開時にご案内します。</p>
          <form method="dialog">
            <button className="button button-solid">閉じる</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
