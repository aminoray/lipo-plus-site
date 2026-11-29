import { LineFriendButton } from "@/components/line-friend-button";

export function LineInvitation() {
  return (
    <aside
      className="line-invitation section-shell"
      aria-labelledby="line-invitation-title"
    >
      <div>
        <span className="eyebrow">LIPO PLUS OFFICIAL LINE</span>
        <h2 id="line-invitation-title">
          LINE登録で
          <br className="line-coupon-break" />
          1,000円OFFクーポンGET
        </h2>
        <p>公式LINEを友だち追加して、毎日の習慣に小さなプラスを。</p>
      </div>
      <LineFriendButton />
    </aside>
  );
}
