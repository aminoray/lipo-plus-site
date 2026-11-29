"use client";

import { useEffect, useRef, useState } from "react";

const emptyValues = {
  topic: "",
  name: "",
  email: "",
  message: "",
  acknowledged: false,
};
export function ContactForm() {
  const [values, setValues] = useState(emptyValues);
  const [stage, setStage] = useState<"edit" | "review" | "complete">("edit");
  const [ready, setReady] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (stage !== "edit") heading.current?.focus();
  }, [stage]);

  if (stage === "complete")
    return (
      <section className="form-result">
        <span className="eyebrow">CONTACT PREVIEW</span>
        <h2 ref={heading} tabIndex={-1}>
          送信完了画面のプレビューです。
        </h2>
        <p>
          お問い合わせは送信されていません。
          <br />
          入力内容は保存・送信していません。
        </p>
        <button
          className="button button-outline"
          onClick={() => {
            setValues(emptyValues);
            setStage("edit");
          }}
        >
          フォームに戻る
        </button>
      </section>
    );

  if (stage === "review")
    return (
      <section className="contact-review">
        <h2 ref={heading} tabIndex={-1}>
          入力内容の確認
        </h2>
        <p className="prototype-note">
          デモの確認画面です。次へ進んでもお問い合わせは送信されません。
        </p>
        <dl className="review-details">
          <div>
            <dt>お問い合わせの種類</dt>
            <dd>{values.topic}</dd>
          </div>
          <div>
            <dt>お名前</dt>
            <dd>{values.name}</dd>
          </div>
          <div>
            <dt>メールアドレス</dt>
            <dd>{values.email}</dd>
          </div>
          <div>
            <dt>お問い合わせ内容</dt>
            <dd className="preserve-lines">{values.message}</dd>
          </div>
        </dl>
        <div className="form-actions">
          <button
            className="button button-outline"
            onClick={() => setStage("edit")}
          >
            内容を修正する
          </button>
          <button
            className="button button-solid"
            onClick={() => {
              setValues(emptyValues);
              setStage("complete");
            }}
          >
            送信完了画面を見る（デモ）
          </button>
        </div>
      </section>
    );

  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        setStage("review");
      }}
    >
      <p className="prototype-note">
        送信されないデモフォームです。テスト用の内容でお試しください。入力内容は保存されません。
      </p>
      <label>
        お問い合わせの種類 <span className="required-label">必須</span>
        <select
          required
          value={values.topic}
          onChange={(event) =>
            setValues({ ...values, topic: event.target.value })
          }
        >
          <option value="">選択してください</option>
          <option>商品について</option>
          <option>ご注文・配送について</option>
          <option>お取扱い・法人のお問い合わせ</option>
          <option>取材・掲載について</option>
          <option>その他</option>
        </select>
      </label>
      <label>
        お名前 <span className="required-label">必須</span>
        <input
          required
          maxLength={80}
          autoComplete="off"
          value={values.name}
          placeholder="テスト 太郎"
          onChange={(event) =>
            setValues({ ...values, name: event.target.value })
          }
        />
      </label>
      <label>
        メールアドレス <span className="required-label">必須</span>
        <input
          required
          type="email"
          maxLength={254}
          autoComplete="off"
          value={values.email}
          placeholder="test@example.com"
          onChange={(event) =>
            setValues({ ...values, email: event.target.value })
          }
        />
      </label>
      <label>
        お問い合わせ内容 <span className="required-label">必須</span>
        <textarea
          required
          rows={7}
          maxLength={2000}
          value={values.message}
          placeholder="テスト用のお問い合わせ内容を入力してください。"
          onChange={(event) =>
            setValues({ ...values, message: event.target.value })
          }
        />
        <span className="quiet-note">{values.message.length} / 2,000文字</span>
      </label>
      <label className="checkbox-label">
        <input
          type="checkbox"
          required
          checked={values.acknowledged}
          onChange={(event) =>
            setValues({ ...values, acknowledged: event.target.checked })
          }
        />
        <span>送信されないデモフォームであることを確認しました。</span>
      </label>
      <button type="submit" className="button button-solid" disabled={!ready}>
        入力内容を確認する（デモ）
      </button>
    </form>
  );
}
