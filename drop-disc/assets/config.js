// ============================================================
//  Drop Disc — LP 設定
//  表示の確認は URL に ?now=2027-01-19T00:01 のように付けると、その時刻の表示になります。
// ============================================================
window.LP_CONFIG = {
  // 販売中なら true。false のあいだは購入ボタンが「準備中」、札が「近日発売」になる
  // 発売するとき: 1) Stripe の Payment Link を有効に戻す（今は停止中） 2) ここを true にする
  //               3) store/products.js の drop-disc の札を消し、値段を y2k-icons と同じ sale の形にする
  // 発売記念の期限を延ばすときは、saleEnd・ページの日付・Stripe のクーポンを合わせて直す
  // 新しい版を出すとき: 1) 新しい ZIP を Google ドライブの配布フォルダに置く 2) update.html の「更新の記録」に足す
  //                    3) version.json の version を上げる（アプリを開いた人に、note の一文と一緒にお知らせが出る）
  onSale: false,

  // 発売記念価格の終了日時（日本時間）。過ぎると自動で通常価格の表示に戻る
  // ※ Stripe のプロモーションコード（promoCode）は、この 1 分後（1/19 0:00）まで有効
  saleEnd: "2027-01-18T23:59:00+09:00",

  price: { sale: 2980, regular: 3980 },

  // Stripe の Payment Link（通常価格 ¥3,980 の 1 本。プロモーションコード可・税の自動徴収なし）
  // 2026-12-23 作成: 商品 prod_VrTInvmOIoZZW4、Payment Link plink_1UpkLxDmTurrB9ZuMU4ZEN8X（支払い後は thanks.html へ）
  //   クーポン ¥1,000 引き・この商品だけ・2027/1/19 0:00 まで、コード DROPLAUNCH
  stripe: { link: "https://buy.stripe.com/aFa8wP3f5bNNcUE7Mi3cc09", promoCode: "DROPLAUNCH" },

  // 購入後ページが注文を確かめに行く窓口（CosMake・アイコンパックと同じ Google Apps Script）
  claimUrl: "https://script.google.com/macros/s/AKfycbz8M6UT_nZiKIfpHykVNuUXeMxsKam35vJ5Fik0o5xfXhnUNMlyHGnd_KYgGeyu3iOM/exec",

  contactEmail: "info@rikoruto.jp",

  // 発売前だけ出る「発売のお知らせは X で」の行き先
  newsUrl: "https://x.com/morisuku_kazi",

  // そのディスクに実際に焼いて、家庭用プレーヤーで再生できたら true にする（表が「確認済み」に変わる）
  tested: { bd25: false, bd50: false, dvd5: false, dvd9: false },
};
