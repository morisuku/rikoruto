// ============================================================
//  Y2K クローム 3D アイコン 132 — LP 設定
//  公開前・発売前に書き換えるのはこのファイルだけです。
//  表示の確認は URL に ?now=2027-01-09T20:01 のように付けると、その時刻の表示になります。
// ============================================================
window.LP_CONFIG = {
  // 発売日時（日本時間）。この時刻までは購入ボタンが「◯月◯日 発売」になり、押せない
  // 2026-12-22 本人の希望で前倒し（もとは 2027-01-09 20:00）
  launchAt: "2026-12-22T00:00:00+09:00",

  // 発売記念価格の終了日時（日本時間）。過ぎると自動で通常価格の表示に戻る
  // ※ Stripe のプロモーションコード（promoCode）の期限を、この 1 分後まで有効にしておく
  saleEnd: "2027-01-18T23:59:00+09:00",

  price: { sale: 2980, regular: 3980 },

  // Stripe の Payment Link（通常価格 ¥3,980 の 1 本。「プロモーションコードを許可」をオン）
  //   発売記念の間は購入ボタンに ?prefilled_promo_code=<promoCode> を付け、¥1,000 引きが入った状態で開く
  //   link が空のあいだは、発売後でもボタンが「準備中」になる
  // 2026-12-22 作成: 商品「Y2K クローム 3D アイコン 132」¥3,980、Payment Link plink_1UpF0ADmTurrB9Zuh040eyfA
  //   （支払い後は thanks.html?session_id={CHECKOUT_SESSION_ID} へ。プロモーションコード可・税の自動徴収なし）
  //   クーポン「発売記念価格（3D アイコン）」¥1,000 引き・この商品だけ・2027/1/19 0:00 まで、コード Y2KLAUNCH
  stripe: {
    link: "https://buy.stripe.com/9B67sL5nd4llg6QgiO3cc08",
    promoCode: "Y2KLAUNCH",
  },

  // 購入後ページが注文を確かめに行く窓口（CosMake と同じ Google Apps Script。2026-12-22 にアイコンパックの分岐を追加）
  // 窓口は Stripe の注文を確認して、ICONS_URL（素材の Drive のリンク）を返し、同じ内容をメールで送る
  claimUrl: "https://script.google.com/macros/s/AKfycbz8M6UT_nZiKIfpHykVNuUXeMxsKam35vJ5Fik0o5xfXhnUNMlyHGnd_KYgGeyu3iOM/exec",

  // 無料お試し 5 個（Google ドライブの共有リンク）。空のあいだはボタンが「近日公開」になる
  //   2026-12-22: Drive「Y2K 3Dアイコン 無料お試し」（usayomogi85）
  freeUrl: "https://drive.google.com/drive/folders/1v1qLRjI7Ws6H7MkJpwQ9Q-OjcQdqRtqL?usp=sharing",

  contactEmail: "info@rikoruto.jp",
};
