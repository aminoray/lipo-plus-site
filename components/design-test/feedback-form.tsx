"use client";

import { useEffect, useRef, useState } from "react";
import { designTests, designTestRound } from "@/lib/design-tests";

export function DesignFeedbackForm() {
  const [choice, setChoice] = useState("");
  const [response, setResponse] = useState("");
  const [status, setStatus] = useState("");
  const output = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("design");
    if (designTests.some((design) => design.slug === requested)) setChoice(requested!);
  }, []);

  async function copyResponse(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selected = designTests.find((design) => design.slug === choice);
    if (!selected) return;
    const text = [
      `LIPO PLUS デザインテスト ROUND ${designTestRound}`,
      `好きな案：${selected.letter}｜${selected.title}`,
      `確認した端末：${data.get("device")}`,
      `文字の読みやすさ：${data.get("readability") || "未回答"} / 5`,
      `色・写真の印象：${data.get("visual") || "未回答"} / 5`,
      `LIPO PLUSらしさ：${data.get("brand") || "未回答"} / 5`,
      `感想：${String(data.get("comment") || "未記入").trim()}`,
    ].join("\n");
    setResponse(text);
    try {
      await navigator.clipboard.writeText(text);
      setStatus("回答をコピーしました。共有元の方に貼り付けて送ってください。");
    } catch {
      setStatus("下に回答を表示しました。選択してコピーしてください。");
      requestAnimationFrame(() => { output.current?.focus(); output.current?.select(); });
    }
  }

  return (
    <section className="dt-feedback" id="feedback" aria-labelledby="feedback-title">
      <div className="dt-feedback-intro">
        <span className="dt-kicker">YOUR FEEDBACK</span>
        <h2 id="feedback-title">どの案が、好きでしたか？</h2>
        <p>同じ端末で見比べて、率直な感想をお聞かせください。</p>
        <p className="dt-fine">回答は自動送信・集計されません。コピーした内容を、URLを共有した方へお送りください。</p>
      </div>
      <form onSubmit={copyResponse} className="dt-feedback-form">
        <fieldset>
          <legend>好きな案 <span>必須</span></legend>
          <div className="dt-choice-grid">
            {designTests.map((design) => <label key={design.slug}>
              <input type="radio" name="choice" value={design.slug} checked={choice === design.slug} onChange={() => setChoice(design.slug)} required />
              <span><b>{design.letter}</b>{design.title}</span>
            </label>)}
          </div>
        </fieldset>
        <label className="dt-field">確認した端末
          <select name="device" aria-label="確認した端末" defaultValue="" required><option value="" disabled>選択してください</option><option>スマートフォン</option><option>パソコン</option><option>タブレット</option><option>複数の端末</option></select>
        </label>
        <p className="dt-fine">選んだ案について、1（低い）〜5（高い）で評価してください。評価は任意です。</p>
        <div className="dt-rating-grid">
          {[["readability", "文字の読みやすさ"], ["visual", "色・写真の印象"], ["brand", "LIPO PLUSらしさ"]].map(([name, label]) => <label className="dt-field" key={name}>{label}
            <select name={name} aria-label={label} defaultValue=""><option value="">未回答</option>{[1,2,3,4,5].map((score) => <option value={score} key={score}>{score}</option>)}</select>
          </label>)}
        </div>
        <label className="dt-field">気に入ったところ・気になるところ <span className="dt-fine">任意</span>
          <textarea name="comment" rows={4} maxLength={2000} placeholder="例：Bの写真が明るくて好き。文字の大きさはCが読みやすかった。" />
        </label>
        <button className="dt-pill" type="submit">回答をコピーする <span aria-hidden="true">→</span></button>
        <p className="dt-copy-status" role="status">{status}</p>
        {response && <label className="dt-field">コピー用の回答<textarea ref={output} rows={8} readOnly value={response} onFocus={(event) => event.currentTarget.select()} /></label>}
      </form>
    </section>
  );
}
