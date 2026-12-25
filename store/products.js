// ============================================================
//  リコルト ストア — 商品一覧
//  新しい商品を出すときは、この配列に 1 件足すだけでストアに並びます。
//  （並び順 = ここに書いた順。上に書いたものほど先に出ます）
//
//  ★ここを変えたら、公開する前に「node _tools/build.mjs」を 1 回動かしてください。
//    同じ内容を store/index.html に書き出します（AI や一部の検索ロボットは、この書き出しのほうを読みます）
//
//  category : "plugin"（プラグイン） / "app"（アプリ） / "template"（テンプレート） /
//             "material"（素材） / "project"（プロジェクトファイル）
//  status   : "sale"（販売中） / "soon"（準備中。ボタンが押せない表示になる）
//  thumb    : { img: "画像のパス", pos: "表示位置（CSS の object-position）" }
//             または { style: "kit" | "note" | "soon" }（画像なしの図柄）
//  url      : 商品ページ。サイト内なら "/cosmake/" のように、外部なら https:// から
//  external : 外部サイト（note など）なら true（新しいタブで開き、↗ が付く）
//  price    : 表示する値段（文字のまま出ます）。from: true で「〜」が付く
//             期間限定の値段は sale: { text, until（終わる日時・日本時間）, note } を足す。
//             期間中は sale の値段が大きく、text の値段が線で消した形で並び、期限を過ぎると自動で text だけに戻る
//  badges   : 価格の上に出る小さな札（「無料体験版あり」など）
// ============================================================
window.STORE_PRODUCTS = [
  {
    id: "cosmake",
    category: "plugin",
    status: "sale",
    name: "CosMake",
    kana: "動画の小顔・肌補正エフェクト",
    desc: "人を撮った動画の顔と肌を、動画のまま整えるエフェクト。輪郭を細くする Face と、肌をなめらかにする Skin。1 回の購入で Premiere Pro と DaVinci Resolve の両方に使えます。",
    apps: ["Premiere Pro", "DaVinci Resolve"],
    os: "Windows / Mac",
    price: { text: "¥9,800", from: true, note: "Face・Skin セット ¥14,800（税込・買い切り）" },
    badges: ["無料体験版あり"],
    url: "/cosmake/",
    thumb: { img: "/store/assets/cosmake-before-after.jpg", pos: "50% 50%" },  // 左が補正前・右が補正後
  },
  {
    id: "editcraft-kit",
    category: "plugin",
    status: "sale",
    name: "Editcraft Kit",
    kana: "Premiere Pro 編集ツールキット",
    desc: "無音カット（複数人の会話にも対応）、トランジション配置、モーション＋SE、イージング、mogrt 管理、ズーム演出、修正メモ。編集を速くする 7 つのツールを 1 つのパネルにまとめました。",
    apps: ["Premiere Pro"],
    os: "Windows / Mac",
    price: { text: "¥7,980", note: "税込・買い切り" },
    badges: ["無料プリセット配布中"],
    url: "/editcraft-kit/",
    thumb: { style: "kit" },
  },
  // Drop Disc は保留中のため、一覧に出していない（2026-12-25〜）。戻すときは、下の /* と */ の行と、
  // store/index.html の下のほうにある「特定商取引法に基づく表記」のリンクのコメントを外す
  /*
  {
    id: "drop-disc",
    category: "app",
    status: "sale",
    name: "Drop Disc",
    kana: "ブルーレイ・DVD 作成アプリ",
    desc: "動画を 1 本入れてボタンを押すだけ。プレーヤーに入れたらそのまま再生が始まる、メニューなしのディスクを作れます。焼いたあとの読み直し確認と、ナイトモード付き。",
    apps: [],
    os: "Windows 10 / 11",
    price: { text: "¥3,980", note: "発売記念 ¥2,980・税込・買い切り" },  // 発売したら y2k-icons と同じ sale の形に
    badges: ["近日発売"],  // 発売したら [] に
    url: "/drop-disc/",
    thumb: { img: "/store/assets/drop-disc.jpg", pos: "50% 50%" },
  },
  */
  {
    id: "y2k-icons",
    category: "material",
    status: "sale",
    name: "Y2K クローム 3D アイコン 132",
    kana: "動く 3D アイコン素材（透過・ループ）",
    desc: "背景が透ける、動く 3D クロームアイコン 132 個。サムネイル・ショート・解説動画に置くだけ。透過 ProRes 4444（1080×1080）と透過 PNG 付き。",
    apps: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    os: "Windows / Mac",
    price: {
      text: "¥3,980", note: "税込・買い切り",
      sale: { text: "¥2,980", until: "2027-01-18T23:59:00+09:00", note: "発売記念価格（1/18 まで）・税込・買い切り" },  // 期限は /y2k-icons/ の saleEnd と同じ
    },
    badges: ["無料お試し 5 個"],
    url: "/y2k-icons/",
    thumb: { img: "/store/assets/y2k-icons.jpg", pos: "50% 50%" },
  },
  {
    id: "note-templates",
    category: "template",
    status: "sale",
    name: "編集テンプレート",
    kana: "Premiere Pro / After Effects",
    desc: "テロップやモーションなど、Premiere Pro・After Effects 向けの編集テンプレートを note で販売しています。制作の効率化にお使いください。",
    apps: ["Premiere Pro", "After Effects"],
    os: "",
    price: { text: "¥500", from: true, note: "note で販売中（価格は各記事に記載）" },
    badges: [],
    url: "https://note.com/morisuku",
    external: true,
    thumb: { style: "note" },
  },
  {
    id: "materials-soon",
    category: "project",
    status: "soon",
    name: "素材・プロジェクトファイル",
    kana: "準備中",
    desc: "リコルトの制作で使っている素材や、編集の組み方がそのまま見られるプロジェクトファイルを、順次こちらで販売していく予定です。",
    apps: [],
    os: "",
    price: { text: "近日公開", note: "" },
    badges: [],
    url: "",
    thumb: { style: "soon" },
  },
];
