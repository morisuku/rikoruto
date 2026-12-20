// ============================================================
//  CosMake（Face・Skin）LP と購入後ページの設定
// ============================================================
window.LP_CONFIG = {
  // ライセンスの窓口（license-gas/Code.gs を公開したウェブアプリの URL。…/exec で終わる）
  // 購入後ページはここに注文番号を送り、ライセンスキーと Drive のリンクを受け取る
  // （Drive のリンクは Apps Script 側の DRIVE_URL に入れる。このファイルには書かない）
  licenseUrl: "https://script.google.com/macros/s/AKfycbz8M6UT_nZiKIfpHykVNuUXeMxsKam35vJ5Fik0o5xfXhnUNMlyHGnd_KYgGeyu3iOM/exec",

  // 体験版・購入ボタンが押された数を窓口の clicks シートに記録する（窓口の Code.gs を 2026-12-20 以降の版にしてから true にする）
  countHits: true,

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
    // 英語の LP 用（2026-12-04）
    periodTextEn: "Nov 27 – Dec 4, 23:59 JST",
    endTextEn: "Dec 4, 23:59 JST",
    afterTextEn: "Dec 5",
    promo: { face: "CMMAC", skin: "CMMAC", set: "CMMACSET" }, // 11/30 作成（12/4 23:59 で切れる）。前のコード CMLAUNCH・CMLAUNCHSET は 12/1 23:59 まで。空ならリンクにコードを付けない
  },

  // Stripe の Payment Link（本番）
  stripe: {
    face: "https://buy.stripe.com/3cI4gz5nd3hh8Eo0jQ3cc05",
    skin: "https://buy.stripe.com/dRmfZheXN2dd6wg8Qm3cc06",
    set: "https://buy.stripe.com/14AeVd16X5ppaMw1nU3cc07",
  },

  // 体験版（× 印つき・期限なし）のダウンロード先。空なら「近日公開」
  trialUrl: "https://drive.google.com/file/d/1mF4iUwwSzu0D160-jHeOPkPpocspGEcC/view?usp=sharing",   // 体験版 = 製品版と同じ zip（Drive「CosMake 配布」、1.2.0）

  // Mac 版の体験版（Mac の配布用ファイルを Drive に置いたら、その共有リンクを入れる。空なら出さない）
  trialUrlMac: "https://drive.google.com/file/d/19hO8L-NP3GNg-Oh_g02yxtJvyN7lKBA6/view?usp=sharing",   // 1.2.0

  // 英語の LP の体験版（英語版の zip を Drive に置いたら、その共有リンクを入れる。空なら上の日本語版のリンクを出す）
  trialUrlEn: "https://drive.google.com/file/d/11p8KJrCRnyRE7PThMrQRFRYiWeqIPkfb/view?usp=sharing",      // CosMake_v1.2.0_Windows_EN.zip
  trialUrlMacEn: "https://drive.google.com/file/d/1g3DFrWofI0DTOTklB_Z5JNlIsOATELH0/view?usp=sharing",   // CosMake_v1.2.0_Mac_EN.zip

  // 更新履歴（新しい順。[種類, 内容] を並べる。空なら欄ごと隠れる）
  //  英語の LP では dateEn・itemsEn・noteEn を使う（無ければ日本語のまま出る）
  history: [
    { version: "1.2.0", date: "2026年12月20日",
      items: [
        ["Skin", "「化粧」を追加：口紅（濃さ・色・つや）とチーク（濃さ・色・広さ・位置）"],
        ["Match", "加工してもらった写真から、口紅とチークの濃さ・色も合わせるようにしました"],
        ["プリセット", "化粧の値も保存・読み込みできます（Premiere と DaVinci Resolve で同じファイルを使えます）"],
        ["修正", "動物の顔などを人の顔と間違えて解析することがある不具合を直しました"],
        ["英語版", "画面が英語の版を追加（Windows・Mac。ファイル名の最後が _EN）"],
      ],
      note: "1.1.0 より前の版で［解析］したクリップで化粧を使うときは、もう一度［解析］してください。",
      dateEn: "Dec 20, 2026",
      itemsEn: [
        ["Skin", "New Makeup group: Lipstick (amount, color, gloss) and Blush (amount, color, size, position)"],
        ["Match", "Now also matches lipstick and blush amount and color from the retouched photo"],
        ["Presets", "Makeup values are saved and loaded too (the same file works in Premiere and DaVinci Resolve)"],
        ["Fix", "Fixed analysis sometimes treating an animal's face as a person's face"],
        ["English", "Added the English version for Windows and Mac (files ending in _EN)"],
      ],
      noteEn: "To use makeup on clips you analyzed with a version earlier than 1.1.0, press [Analyze] again." },
    { version: "1.1.1", date: "2026年12月3日",
      items: [
        ["Mac", "GPU（Metal）で計算するようになり、書き出しが速くなりました（当方の Mac で Face＋Skin が約3倍）"],
        ["修正", "Mac で、Face の目の項目と Skin を一緒に使うと、アプリが終了することがある不具合を直しました"],
        ["修正", "Premiere で「左右をリンク」がオンのとき、右側の項目が最初から灰色で表示されるようにしました"],
        ["Match", "Mac で、エフェクトの［Match］から CosMake Match を自動で見つけるようにしました"],
        ["Match", "肌の加工がほとんどない写真では、Skin の値が入らないようにしました"],
      ],
      dateEn: "Dec 3, 2026",
      itemsEn: [
        ["Mac", "Now computes on the GPU (Metal) for faster exports (about 3× faster for Face + Skin on our Mac)"],
        ["Fix", "Fixed a crash on Mac when Face's eye controls and Skin were used together"],
        ["Fix", "In Premiere, right-side controls now appear grayed out from the start when \"Link left/right\" is on"],
        ["Match", "On Mac, the effect's [Match] button now finds CosMake Match automatically"],
        ["Match", "Skin values are no longer filled in for photos with almost no skin retouching"],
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
      note: "目の明るさなど・髪・歯の新しい項目を使うときは、前に［解析］したクリップをもう一度［解析］してください。",
      dateEn: "Nov 30, 2026",
      itemsEn: [
        ["Mac", "Added the Mac version (macOS 12 or later, Apple silicon)"],
        ["Face", "Added eye size, eye brightness, whiten eyes, remove redness and iris brightness. Left and right can be adjusted separately, with area, position and feather controls"],
        ["Face", "Added \"Keep hair still\" so retouching doesn't move the hair (on/off)"],
        ["Skin", "Skin fairness, brightness and color temperature now blend in more naturally"],
        ["Skin", "Added teeth whitening"],
        ["Match", "Added the Mac version (macOS 14 or later, Apple silicon). Updated to the new skin fairness/brightness calculation (Windows too)"],
        ["Fix", "In DaVinci Resolve, the × mark is less likely to remain after registering your license"],
      ],
      noteEn: "To use the new eye, hair and teeth controls, press [Analyze] again on clips you analyzed before." },
    { version: "1.0.0", date: "2026年11月27日",
      items: [
        ["", "発売（Windows 版）"],
        ["修正", "シミ消しを強くしたときに出ることがあった、黒い点とちらつきを直しました"],
      ],
      dateEn: "Nov 27, 2026",
      itemsEn: [
        ["", "Released (Windows)"],
        ["Fix", "Fixed black dots and flicker that could appear with strong spot removal"],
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
    { video: "assets/samples/07.mp4", before: "assets/samples/07-before.jpg", after: "assets/samples/07-after.jpg", label: "男性・頬のシミ", fx: "Face＋Skin", labelEn: "Man · spots on the cheek", fxEn: "Face + Skin" },
    { video: "assets/samples/12.mp4", before: "assets/samples/12-before.jpg", after: "assets/samples/12-after.jpg", label: "笑顔の女性", fx: "Face＋Skin", labelEn: "Smiling woman", fxEn: "Face + Skin" },
  ],
};
