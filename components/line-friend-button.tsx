"use client";

import { ExternalLinkIcon } from "@/components/external-link-icon";

import { useId, useRef } from "react";
import { site, assetPath } from "@/lib/site-content";

export function LineFriendButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const label = (
    <>
      <img
        className="line-brand-icon"
        src={assetPath("/images/logos/line-brand-icon.png")}
        alt=""
        width={40}
        height={40}
      />
      <span className="line-button-copy">
        <span>LINE登録で</span>
        <strong>1,000円OFFクーポンGET</strong>
      </span>
    </>
  );
  if (site.line.friendUrl) {
    return (
      <a
        className="line-button"
        href={site.line.friendUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LINE登録で1,000円OFFクーポンGET（新しいタブで開きます）"
      >
        {label}
        <ExternalLinkIcon />
      </a>
    );
  }
  return (
    <>
      <button
        type="button"
        className="line-button"
        aria-haspopup="dialog"
        aria-label="LINE登録で1,000円OFFクーポンGET"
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
          <p>
            LINE公式の友だち追加リンクは、公開時にご案内します。1,000円OFFクーポンの配布時期・利用条件も、あわせてお知らせします。
          </p>
          <form method="dialog">
            <button className="button button-solid">閉じる</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
