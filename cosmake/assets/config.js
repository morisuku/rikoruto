// ============================================================
//  CosMake（Face・Skin）LP と購入後ページの設定
// ============================================================
window.LP_CONFIG = {
  // ライセンスの窓口（license-gas/Code.gs を公開したウェブアプリの URL。…/exec で終わる）
  // 購入後ページはここに注文番号を送り、ライセンスキーと Drive のリンクを受け取る
  // （Drive のリンクは Apps Script 側の DRIVE_URL に入れる。このファイルには書かない）
  licenseUrl: "https://script.google.com/macros/s/AKfycbz8M6UT_nZiKIfpHykVNuUXeMxsKam35vJ5Fik0o5xfXhnUNMlyHGnd_KYgGeyu3iOM/exec",

  // ---- LP（index.html）----
  // 発売するまで false。false の間は購入ボタンが「近日発売」になり、Stripe には飛ばない
  // （localhost で ?open=1 を付けると、発売後の見た目を確かめられる）
  open: false,
  // 発売の日時。これを過ぎると open:false のままでも自動で発売後の表示になる（購入ボタンが開く・検索に出す）
  openAt: "2026-11-27T00:00:00+09:00",
  // 発売日を表に出すとき（例 "12月14日"）。空なら「近日発売」だけ
  launchText: "11月27日（金）",

  // 値段（税込・円）。セールが終わったあとも、この値段で売る
  price: { face: 9800, skin: 9800, set: 14800 },

  // 発売記念価格（ブラックフライデーに合わせた販売開始セール）
  //  - end を過ぎると自動で上の通常の値段に戻る（null にすればセールの表示を全部消せる）
  //  - 発売前（open:false）は「発売記念価格（期間）」の予告として表示する
  //  - 発売後は購入ボタンのリンクに promo のコードを付けて、Stripe の画面で最初から値引きが入った状態で開く
  //    （値引きの本体は Stripe のプロモーションコード。期限も Stripe 側で切れるようにしておく）
  //  - localhost では ?now=2026-11-28 のように付けると、その日時の見た目を確かめられる
  sale: {
    price: { face: 7800, skin: 7800, set: 11800 },
    start: "2026-11-27T00:00:00+09:00",
    end: "2026-12-04T23:59:59+09:00",
    periodText: "11月27日（金）〜12月4日（金）23:59",
    endText: "12月4日（金）23:59",
    afterText: "12月5日（土）",
    promo: { face: "CMMAC", skin: "CMMAC", set: "CMMACSET" }, // 11/30 作成（12/4 23:59 で切れる）。前のコード CMLAUNCH・CMLAUNCHSET は 12/1 23:59 まで。空ならリンクにコードを付けない
  },

  // Stripe の Payment Link（本番）
  stripe: {
    face: "https://buy.stripe.com/3cI4gz5nd3hh8Eo0jQ3cc05",
    skin: "https://buy.stripe.com/dRmfZheXN2dd6wg8Qm3cc06",
    set: "https://buy.stripe.com/14AeVd16X5ppaMw1nU3cc07",
  },

  // 体験版（× 印つき・期限なし）のダウンロード先。空なら「近日公開」
  trialUrl: "https://drive.google.com/file/d/1jJQcfQntWa_rrycW3m2siVjnRPJykgxM/view?usp=sharing",   // 体験版 = 製品版と同じ zip（Drive「CosMake 配布」、1.1.1）

  // Mac 版の体験版（Mac の配布用ファイルを Drive に置いたら、その共有リンクを入れる。空なら出さない）
  trialUrlMac: "https://drive.google.com/file/d/141eYnKW_Kt4EXA1_iBK-O-UWeaS7Zety/view?usp=sharing",   // 1.1.1

  // 更新履歴（新しい順。[種類, 内容] を並べる。空なら欄ごと隠れる）
  history: [
    { version: "1.1.1", date: "2026年12月3日",
      items: [
        ["Mac", "GPU（Metal）で計算するようになり、書き出しが速くなりました（当方の Mac で Face＋Skin が約3倍）"],
        ["修正", "Mac で、Face の目の項目と Skin を一緒に使うと、アプリが終了することがある不具合を直しました"],
        ["修正", "Premiere で「左右をリンク」がオンのとき、右側の項目が最初から灰色で表示されるようにしました"],
        ["Match", "Mac で、エフェクトの［Match］から CosMake Match を自動で見つけるようにしました"],
        ["Match", "肌の加工がほとんどない写真では、Skin の値が入らないようにしました"],
      ] },
    { version: "1.1.0", date: "2026年11月30日",
      items: [
        ["Mac", "Mac 版を追加（macOS 12 以降・Apple シリコン）"],
        ["Face", "目の大きさ、目の明るさ、白目を白く、充血除去、黒目の明るさを追加。左右を別々に調整でき、かける範囲・位置・ぼかしも変えられます"],
        ["Face", "加工で髪が動かないようにする「髪を動かさない」を追加（オン・オフ）"],
        ["Skin", "肌の白さ・肌の明るさ・色温度を、自然になじむように調整"],
        ["Skin", "歯のホワイトニングを追加"],
        ["Match", "Mac 版を追加（macOS 14 以降・Apple シリコン）。肌の白さ・明るさの新しい計算に合わせました（Windows 版も）"],
        ["修正", "DaVinci Resolve で、ライセンスの登録後に × 印が残りにくいようにしました"],
      ],
      note: "目の明るさなど・髪・歯の新しい項目を使うときは、前に［解析］したクリップをもう一度［解析］してください。" },
    { version: "1.0.0", date: "2026年11月27日",
      items: [
        ["", "発売（Windows 版）"],
        ["修正", "シミ消しを強くしたときに出ることがあった、黒い点とちらつきを直しました"],
      ] },
  ],

  // サポート・SNS（空ならリンクを出さない）
  contactEmail: "info@rikoruto.jp",
  discordUrl: "",
  xUrl: "",
  youtubeUrl: "",

  // ほかの人物のサンプル（LP の「ほかの人でも、こう変わります。」の欄）。空なら欄ごと隠れる
  //  動画は lp/tools/make_samples.py で作る（左半分=補正前・右半分=補正後、720x720 ずつ）
  //  例: { video: "assets/samples/04.mp4", before: "assets/samples/04-before.jpg", after: "assets/samples/04-after.jpg",
  //        label: "笑顔のほうれい線", fx: "Face＋Skin・ほうれい線 0.8" },
  samples: [
    // 11/27 非表示（ミスあり）: { video: "assets/samples/04.mp4", before: "assets/samples/04-before.jpg", after: "assets/samples/04-after.jpg", label: "年配の女性・肌のしわとシミ", fx: "Face＋Skin" },
    // 11/27 非表示（ミスあり）: { video: "assets/samples/06.mp4", before: "assets/samples/06-before.jpg", after: "assets/samples/06-after.jpg", label: "メガネの男性", fx: "Face＋Skin" },
    { video: "assets/samples/07.mp4", before: "assets/samples/07-before.jpg", after: "assets/samples/07-after.jpg", label: "男性・頬のシミ", fx: "Face＋Skin" },
    { video: "assets/samples/12.mp4", before: "assets/samples/12-before.jpg", after: "assets/samples/12-after.jpg", label: "笑顔の女性", fx: "Face＋Skin" },
  ],
};
