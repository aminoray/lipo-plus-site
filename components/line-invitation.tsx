import { LineFriendButton } from "@/components/line-friend-button";

export function LineInvitation() {
  return (
    <aside
      className="line-invitation section-shell"
      aria-labelledby="line-invitation-title"
    >
      <div>
        <span className="eyebrow">LIPO PLUS OFFICIAL LINE</span>
        <h2 id="line-invitation-title">もっと身近に、LIPO PLUS。</h2>
        <p>公式LINEアカウントの友だち追加はこちらから。</p>
      </div>
      <LineFriendButton />
    </aside>
  );
}
