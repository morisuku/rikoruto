// ============================================================
//  CosMake LP の英語（2026-12-04）
//  index.html の日本語はそのまま。English のときだけ、ここの訳で置き換える。
//
//  text: 要素の文字（空白をまとめた textContent）が左と同じなら、その要素の中身を右の HTML にする。
//        → index.html の日本語を書き換えたら、ここの左も同じに直す（直さないと英語のときに日本語のまま出る）。
//        localhost で ?lang=en を開くと、訳のない日本語がコンソールに警告で出る。
//  attr: alt・aria-label の日本語 → 英語。
//  ui:   スクリプトの中で作る文（値段・セール・ボタン）。
// ============================================================
window.LP_EN = {
  meta: {
    title: "CosMake — Face slimming & skin retouch effects for Premiere and DaVinci Resolve",
    description: "Refine faces and skin right in your video. CosMake Face slims the face line, CosMake Skin smooths the skin. One purchase works in both Premiere and DaVinci Resolve. One-time purchase, free trial.",
  },

  text: {
    // ---- ヘッダー ----
    "対応ソフト": "Apps",
    "価格": "Pricing",
    "よくある質問": "FAQ",
    "価格を見る": "See pricing",

    // ---- トップ ----
    "顔と肌を、動画のまま整える。": '<span class="nb">Refine faces and skin,</span><br><span class="nb"><em>right in your video.</em></span>',
    "CosMake は、輪郭をすっきりさせる Face と、肌をなめらかにする Skin の 2 つのエフェクトです。顔を解析してコマごとに追いかけるので、動きのあるカットでも補正がついていきます。インタビュー、Vlog、ウェディング、作品撮りなど、人を撮る動画に。":
      'CosMake is two effects: <b style="color:var(--ink)">Face</b> slims the face line, and <b style="color:var(--ink)">Skin</b> smooths the skin. It analyzes the face and tracks it frame by frame, so the retouch follows along even in shots with movement. Made for videos of people — interviews, vlogs, weddings, cosplay and portrait shoots.',
    "無料の体験版": "Free trial",
    "Premiere と DaVinci Resolve の両方で使える": "Works in both <b>Premiere</b> and <b>DaVinci Resolve</b>",
    "買い切り": "One-time purchase",
    "1 キーで PC 2 台": "1 key, 2 computers",
    "体験版は期限なし": "Trial never expires",
    "モデルさんの好みに合わせた設定": "Settings tuned to the model's taste",
    "← 左右にドラッグして比べる →": "← Drag to compare →",

    // ---- 動画のために ----
    "動画の人物加工は、これだけで完結。": '<span class="nb">Everything you need</span><br><span class="nb">to retouch people on video.</span>',
    "動画は 1 秒に 30 コマ。顔の向きも大きさも毎コマ変わります。CosMake は、はじめに顔を解析して、すべてのコマに同じ補正を合わせます。":
      "Video runs at 30 frames per second, and the face changes angle and size in every frame.<br>CosMake analyzes the face first, then fits the same retouch to every frame.",
    "コマごとに顔を追いかける": "Tracks the face in every frame",
    "［解析］ボタンで、クリップ全体の顔の位置を読み取ります。点の動きをなめらかにつないでから補正するので、ガタつきやちらつきが出にくくなっています。":
      "The [Analyze] button reads the face position across the whole clip. The landmarks are smoothed before the retouch is applied, so jitter and flicker are kept to a minimum.",
    "まわりは、なるべく動かさない": "Leaves the surroundings alone",
    "輪郭を細くしても目・鼻・口は縮まないように守ります（パーツ保護）。髪を見分けて動かさないようにするスイッチもあり、補正が届く範囲も調整できます。":
      "When the face line is slimmed, the eyes, nose and mouth are protected from shrinking (Feature protection). A switch keeps the hair from moving, and you can adjust how far the effect reaches.",
    "映像は PC の外に出ない": "Your footage stays on your computer",
    "顔の解析は、お使いの PC の中だけで行います。撮影した映像をどこかにアップロードすることはありません。":
      "Face analysis runs entirely on your own computer. Your footage is never uploaded anywhere.",

    // ---- Face ----
    "輪郭は控えめに、鼻・口も調整": "Subtle face line, nose and mouth adjusted",
    "髪・背景はそのまま": "Hair and background untouched",
    "小顔": "Face slimming",
    "輪郭をすっきり。パーツは、そのまま。": "A slimmer face line.<br>Features stay as they are.",
    "あご・エラ・頬のラインを内側へ寄せて、顔を小さく見せます。目の大きさや明るさ、鼻・口の形、ほうれい線・マリオネットラインのしわも整えられます。強さは「0」で元の映像とまったく同じ。ほんの少しだけ、から、はっきりまで、スライダーで決められます。":
      "Draws the chin, jaw and cheek lines inward to make the face look smaller. You can also adjust eye size and brightness, the shape of the nose and mouth, and smile lines and marionette lines. At a strength of 0 the image is exactly the original — set anything from a light touch to a clear change with the sliders.",
    "輪郭": "Face line",
    "形・サイズ": "Shape & size",
    "目": "Eyes",
    "鼻": "Nose",
    "口": "Mouth",
    "しわ": "Lines",
    "仕上げ": "Finishing",
    "強さ": "Strength",
    "あご先": "Chin tip",
    "顎のライン": "Jawline",
    "エラ": "Jaw angle",
    "頬": "Cheeks",
    "Vライン": "V-line",
    "引き上げ（左右）": "Lift (L/R)",
    "輪郭カーブ": "Contour curve",
    "頬の下（左右）": "Lower cheeks (L/R)",
    "顔全体のサイズ": "Overall face size",
    "中顔面短縮": "Shorter midface",
    "目の大きさ": "Eye size",
    "目の明るさ": "Eye brightness",
    "白目を白く": "Whiten eyes",
    "充血除去": "Remove redness",
    "黒目の明るさ": "Iris brightness",
    "範囲・位置の調整": "Area & position",
    "左右を別々に": "Left/right separately",
    "鼻のサイズ": "Nose size",
    "小鼻の幅": "Nostril width",
    "鼻先": "Nose tip",
    "鼻すじ": "Nose bridge",
    "鼻の長さ": "Nose length",
    "口のサイズ": "Mouth size",
    "口の上下": "Mouth height",
    "上唇の厚み": "Upper lip",
    "下唇の厚み": "Lower lip",
    "ほうれい線": "Smile lines",
    "小鼻の横の影": "Shadow beside nostrils",
    "マリオネットライン": "Marionette lines",
    "髪を動かさない": "Keep hair still",
    "パーツ保護": "Feature protection",
    "影響範囲": "Effect range",
    "点を表示": "Show landmarks",

    // ---- Skin ----
    "なめらかさに加えて、明るさ・白さも上げた例": "Smoothing plus brighter, fairer skin",
    "髪・メガネ・唇はそのまま": "Hair, glasses and lips untouched",
    "肌補正": "Skin retouch",
    "肌はなめらかに。色と陰影は、元のまま。": "Smoother skin.<br>Original color and shading.",
    "顔の形と肌の色から補正する範囲を決めるので、髪・目・唇・衣装はぼかしません。初期設定では、肌の色・白さ・影の付き方を変えずに、細かいざらつきだけを取ります。":
      "The retouch area is set from the face shape and skin color, so hair, eyes, lips and costumes are not blurred. By default it removes only fine roughness, without changing skin color, fairness or shading.",
    "なめらかさ": "Smoothing",
    "気になる所": "Blemishes",
    "肌の色": "Skin tone",
    "歯": "Teeth",
    "立体感": "Contour",
    "範囲": "Area",
    "質感を残す": "Keep texture",
    "色と陰影を保つ": "Keep color & shading",
    "ムラ取り": "Even out",
    "シミ・ニキビ消し": "Spots & acne",
    "テカリ抑え": "Reduce shine",
    "くま": "Dark circles",
    "肌の色温度": "Skin temperature",
    "肌の白さ": "Skin fairness",
    "肌の明るさ": "Skin brightness",
    "歯のホワイトニング": "Teeth whitening",
    "化粧": "Makeup",
    "口紅": "Lipstick",
    "口紅の色": "Lipstick color",
    "口紅のつや": "Lipstick gloss",
    "チーク": "Blush",
    "チークの色": "Blush color",
    "チークの広さ・位置": "Blush size & position",
    "シェーディング": "Shading",
    "肌色の判定": "Skin detection",
    "境目のぼかし": "Edge feather",
    "マスク表示": "Show mask",

    // ---- ほかの人のサンプル ----
    "ほかの人でも、こう変わります。": 'Here\'s how it looks<br><span class="nb">on other people.</span>',
    "年齢・性別・メガネ・笑顔など、いろいろな顔で試した例です。左右にドラッグして比べられます。":
      "Examples on different faces — ages, genders, glasses, smiles.<br>Drag left and right to compare.",
    "サンプルの映像は、ストック素材（Envato Elements）に CosMake をかけたものです。":
      "Sample footage: stock clips (Envato Elements) with CosMake applied.",

    // ---- 対応ソフト ----
    "1 回買えば、Premiere でも DaVinci Resolve でも。": 'Buy once.<br><span class="nb">Use it in Premiere</span> <span class="nb">and DaVinci Resolve.</span>',
    "ソフトごとに買い直す必要はありません。1 回のインストールで、両方のソフトにエフェクトが入ります。":
      "No need to buy it again for each app.<br>One install adds the effects to both.",
    "エフェクトパネル → ビデオエフェクト → CosMake を、クリップにドラッグ。": "Effects panel → Video Effects → drag <code>CosMake</code> onto a clip.",
    "カラーページの OpenFX → CosMake を、ノードにドラッグ。": "Color page → OpenFX → drag <code>CosMake</code> onto a node.",
    "キー 1 本で PC 2 台": "One key, two computers",
    "登録した PC なら、Premiere と DaVinci Resolve のどちらでも使えます。PC を買い替えたら、古い PC の登録を外せば移せます。":
      "On a registered computer, it works in both Premiere and DaVinci Resolve. When you get a new computer, unregister the old one to move your license.",
    "プリセットは共通": "Shared presets",
    "気に入った設定を［プリセット］に保存すると、もう片方のソフトでもそのまま読み込めます。ファイルなので人に渡すこともできます。":
      "Save your favorite settings with [Preset] and load them in the other app as they are. Presets are files, so you can share them too.",
    "重ねがけもできる": "Stack them",
    "Face と Skin は別々のエフェクト。同じクリップに両方かけて、輪郭と肌をまとめて整えられます。":
      "Face and Skin are separate effects. Apply both to the same clip to refine the face line and the skin together.",

    // ---- 使い方 ----
    "使い方は 3 ステップ": "Three steps",
    "エフェクトをかける": "Apply the effect",
    "クリップ（DaVinci ではノード）に CosMake Face か Skin をドラッグします。": "Drag CosMake Face or Skin onto a clip (onto a node in DaVinci Resolve).",
    "解析 を押す": 'Press <span class="btnmock">Analyze</span>',
    "クリップの顔を読み取ります。長さによって数十秒〜数分。終わると、すぐに補正がかかります。":
      "CosMake reads the face in the clip. It takes from tens of seconds to a few minutes depending on length, and the retouch is applied as soon as it finishes.",
    "スライダーで調整": "Adjust with sliders",
    "好みの強さに合わせて、気に入った設定は プリセット に保存。次のクリップからは読み込むだけ。":
      'Dial in the strength you like and save it with <span class="btnmock">Preset</span>. For the next clip, just load it.',

    // ---- Match ----
    "被写体さんの「好み」に、数値で合わせる。": 'Match your subject\'s taste<br><span class="nb">— in numbers.</span>',
    "被写体さんに、いつものアプリで加工してもらった写真があれば、それに近づく Face と Skin の数値を自動で探します。購入した方は無料で使えます。":
      "If your subject has edited a frame in their usual beauty app,<br>Match automatically finds the Face and Skin values that come closest to it. Free for all buyers.",
    "01元の映像": "<b>01</b>Original footage",
    "02被写体さんの加工": "<b>02</b>Your subject's edit",
    "03CosMake Match で合わせた結果": "<b>03</b>Matched with CosMake Match",
    "元のコマを送る": "Send the original frame",
    "CosMake をかける前のコマを画像に書き出して、被写体さんに送ります。": "Export a frame without CosMake as an image and send it to your subject.",
    "加工して返してもらう": "Get it back edited",
    "「このくらいが好き」というところまで、いつものアプリで加工してもらいます。": "Your subject edits it in their usual app until it looks the way they like.",
    "Match を押す": 'Press <span class="btnmock">Match</span>',
    "2 枚の画像を入れると、1〜3 分でスライダーに数値が入ります。結果はプリセットとしても残ります。":
      "Load the two images, and the sliders are filled in within 1–3 minutes. The result is also saved as a preset.",
    "口紅とチークの濃さ・色も合わせます。目を大きくする加工は合わせられません。写真全体の色のフィルターは、カラー補正の分としてお知らせします。":
      "Lipstick and blush amount and color are matched too. Eye enlargement can't be matched. Color filters applied to the whole photo are shown separately as a color-correction difference.",

    // ---- 作った人 ----
    "撮る側が、自分の編集のために作りました。": '<span class="nb">Built by a shooter,</span> <span class="nb">for my own edits.</span>',
    "CosMake を作ったのは、香川でコスプレ専用スタジオ「もりすくスタジオ」を運営し、映像制作もしている、もりすくです。ふだんから人物、とくにコスプレの撮影を多く手がけています。":
      "I'm Morisuku. I run Morisuku Studio, a cosplay-only photo studio in Kagawa, Japan, and I also work in video production. Most of what I shoot is people — especially cosplay.",
    "写真なら 1 枚ずつ整えられる顔と肌も、動画では 1 秒に何十コマもあり、手作業では追いつきません。撮影のたびに感じていたその手間を、いつもの編集ソフトの中で片付けたくて作ったのが CosMake です。":
      "In a photo, you can retouch a face one image at a time. Video has dozens of frames every second, and doing that by hand is impossible. I built CosMake to take care of that work inside the editing apps I already use.",
    "肌が気になる女性にも、もちろん男性にも。": "For anyone who cares about their skin — women and men alike.",
    "もりすく 映像制作リコルト / もりすくスタジオ": "Morisuku <span>Rikoruto (video production) / Morisuku Studio</span>",

    // ---- 価格 ----
    "買い切り。月額料金はありません。": '<span class="nb">One-time purchase.</span> <span class="nb">No subscription.</span>',
    "どのプランも、Premiere と DaVinci Resolve の両方で使えます。": "Every plan works in both Premiere and DaVinci Resolve.",
    "税込": "JPY",
    "Premiere・DaVinci Resolve 両対応": "For Premiere and DaVinci Resolve",
    "いちばんお得": "Best value",
    "CosMake セット": "CosMake Bundle",
    "キー 1 本で 2 つとも・PC 2 台": "One key for both · 2 computers",
    "単品を 2 本買うより ¥4,800 お得": "Save ¥4,800 vs. buying both",
    "Face を購入": "Buy Face",
    "セットを購入": "Buy the Bundle",
    "Skin を購入": "Buy Skin",
    "決済は Stripe で行います。支払いが終わると、その画面でライセンスキーとダウンロードリンクが表示され、同じ内容がメールでも届きます。":
      "Payment is handled by Stripe. Prices are in Japanese yen (JPY); your card issuer converts them to your currency. After payment, your license key and download link appear on screen and are also sent by email (the confirmation page and email are currently in Japanese).",

    // ---- 体験版 ----
    "まずは、自分の素材で試してください。": '<span class="nb">Try it first</span> <span class="nb">on your own footage.</span>',
    "体験版は、製品版とまったく同じファイルです。すべての機能を、期限なしで試せます。": "The trial is the exact same file as the full version. Try every feature, with no time limit.",
    "違いは、映像に赤い × 印が出ることだけ": "The only difference: a red × over the image",
    "購入後にキーを入れると × 印が消えます（入れ直し不要）": "Enter your key after purchase and the × disappears (no reinstall)",
    "Face も Skin も、両方のソフトで試せます": "Try both Face and Skin, in both apps",
    "体験版をダウンロード": "Download the trial",

    // ---- 動作環境 ----
    "動作環境": "System requirements",
    "Windows 10 / 11（64 ビット）macOS 12 以降（Apple シリコン。M1 以降の Mac）Intel の Mac には対応していません。CosMake Match の Mac 版は macOS 14 以降です。":
      'Windows 10 / 11 (64-bit)<br>macOS 12 or later (Apple silicon: M1 or later)<br><span class="note">Intel Macs are not supported. CosMake Match for Mac requires macOS 14 or later.</span>',
    "ソフト": "Apps",
    "Adobe Premiere、または DaVinci Resolve Studio動作確認（Windows）: Premiere 26.x・DaVinci Resolve Studio 21動作確認（Mac）: Premiere 2027・DaVinci Resolve 21.2（無償版）":
      'Adobe Premiere or DaVinci Resolve Studio<br><span class="note">Tested on Windows: Premiere 26.x, DaVinci Resolve Studio 21</span><br><span class="note">Tested on Mac: Premiere 2027, DaVinci Resolve 21.2 (free version)</span>',
    "グラフィックボード": "Graphics card",
    "NVIDIA のグラフィックボードがあると速く動きます。なくても動きますが、プレビューの再生はカクつき、書き出しにも時間がかかります。DaVinci Resolve では［解析］も遅くなります（目安は 1 コマ約 1 秒）。":
      'Runs faster with an NVIDIA graphics card.<br><span class="note">It works without one, but preview playback stutters and exports take longer. In DaVinci Resolve, [Analyze] is also slower (about 1 second per frame).</span>',
    "インターネット": "Internet",
    "ライセンスの登録時と、7 日ごとの確認に使います。つながらない日が続いても、21 日までは使えます。顔の解析にはインターネットを使いません。":
      'Used to register your license and to check it every 7 days.<br><span class="note">It keeps working for up to 21 days offline. Face analysis does not use the internet.</span>',
    "言語": "Language",
    "日本語": 'Japanese<br><span class="note">The effect controls are currently in Japanese. An English version is in preparation.</span>',

    // ---- よくある質問 ----
    "CosMake では何ができますか？": "What does CosMake do?",
    "動画に映った人の顔と肌を、動画のまま整えられます。輪郭を細くして小顔に見せる CosMake Face と、肌をなめらかにする CosMake Skin の 2 つのエフェクトがあり、どちらも Premiere と DaVinci Resolve で使えるプラグインです。買い切りで、期限のない無料の体験版もあります。":
      "It refines faces and skin right in your video. CosMake Face slims the face line, and CosMake Skin smooths the skin. Both are plug-in effects that work in Premiere and DaVinci Resolve. It is a one-time purchase, and there is a free trial with no time limit.",
    "Premiere 用と DaVinci Resolve 用は別々に買うのですか？": "Do I need to buy separate versions for Premiere and DaVinci Resolve?",
    "いいえ。どのプランも 1 回の購入で両方のソフトに使えます。インストーラーを 1 回実行すると、両方にエフェクトが入ります。":
      "No. Every plan works in both apps with a single purchase. Running the installer once adds the effects to both.",
    "ほうれい線は消せますか？": "Can it remove smile lines?",
    "Face の［ほうれい線］［マリオネットライン］で薄くできます。ほうれい線の上の端、小鼻の横に残る細い影は［小鼻の横の影］で埋められます。顔が大きく写っているほど、よく消えます。フル HD の画面で顔の幅が 150 ピクセルより小さいような引きの画では、消えきらずに薄くなる程度です。":
      "Face's [Smile lines] and [Marionette lines] soften them. The thin shadow left beside the nostrils, at the top of a smile line, can be filled in with [Shadow beside nostrils]. The larger the face in the frame, the better it works. In wide shots where the face is narrower than about 150 pixels in Full HD, the lines are softened rather than fully removed.",
    "CosMake Match は別に買う必要がありますか？": "Do I need to buy CosMake Match separately?",
    "いいえ。Face・Skin・セットのどれを買った方も、購入後のダウンロードから無料で使えます（Windows 用と Mac 用があります）。エフェクトの［Match］ボタンから開きます。":
      "No. Whether you buy Face, Skin or the Bundle, Match is included free in your download (for Windows and Mac). Open it from the [Match] button in the effect.",
    "体験版と製品版の違いは？": "What's the difference between the trial and the full version?",
    "映像に赤い × 印が出るかどうかだけです。機能の制限や期限はありません。購入後に［ライセンス］からキーを入れると、その場で × 印が消えます。":
      "Only the red × over the image. There are no feature limits and no time limit. After purchase, enter your key under [License] and the × disappears right away.",
    "何台の PC で使えますか？": "How many computers can I use it on?",
    "1 つのキーで 2 台までです（Windows と Mac を合わせて 2 台）。登録した PC では、Premiere と DaVinci Resolve のどちらでも使えます。3 台目に入れるときは、使わなくなった PC で［ライセンス］→「この PC の登録を解除」をしてください。":
      "Up to 2 computers per key (Windows and Mac combined). On a registered computer it works in both Premiere and DaVinci Resolve. To move to a third computer, unregister the one you no longer use under [License] on that computer.",
    "Mac で使えますか？": "Does it work on Mac?",
    "はい。macOS 12 以降の、Apple シリコン（M1 以降）の Mac で使えます。Intel の Mac には対応していません。CosMake Match の Mac 版は macOS 14 以降です。Mac で動作を確認したのは Premiere 2027 と DaVinci Resolve 21.2（無償版）です。ほかの環境は、購入前に体験版で確かめてください。":
      "Yes, on Apple silicon Macs (M1 or later) running macOS 12 or later. Intel Macs are not supported. CosMake Match for Mac requires macOS 14 or later. On Mac we have tested Premiere 2027 and DaVinci Resolve 21.2 (free version). For other setups, please check with the trial before buying.",
    "NVIDIA のグラフィックボードがなくても使えますか？": "Does it work without an NVIDIA graphics card?",
    "使えます。ただし処理が重くなり、プレビューの再生はカクつき、書き出しにも時間がかかります。DaVinci Resolve では［解析］が 1 コマ約 1 秒かかります（10 秒の動画で 5〜10 分）。購入前に体験版で確かめてください。":
      "Yes, but processing is heavier: preview playback stutters and exports take longer. In DaVinci Resolve, [Analyze] takes about 1 second per frame (5–10 minutes for a 10-second clip). Please check with the trial before buying.",
    "スロー（速度を変えた）のクリップにも使えますか？": "Does it work on slow-motion (speed-changed) clips?",
    "使えます。Premiere では、速度を変えたクリップを［ネスト］して、CosMake はネストしたクリップにかけてください。時間補間がオプティカルフローでも、コマごとにぴったり合った補正になります（このページのトップの動画もこの方法です）。時間補間がフレームサンプリングなら、速度をいったん 100% に戻して［解析］してから速度を戻す方法でも使えます。":
      "Yes. In Premiere, nest the speed-changed clip and apply CosMake to the nested clip. Even with Optical Flow time interpolation, the retouch then lines up with every frame (the video at the top of this page was made this way). With Frame Sampling, you can also set the speed back to 100%, press [Analyze], then change the speed again.",
    "顔が映っていないコマや、横を向いたコマはどうなりますか？": "What about frames with no face, or a face turned to the side?",
    "顔が小さすぎる・横を向きすぎている場面では、顔を読み取れないことがあります。お手持ちの素材でどうなるか、体験版で確かめてからご購入ください。":
      "When the face is too small or turned too far to the side, it may not be detected. Please check how your own footage works with the trial before buying.",
    "作った動画を仕事（商用）で使えますか？": "Can I use the videos I make for commercial work?",
    "はい。購入された方ご本人が、仕事・趣味を問わず作品づくりに使えます。ライセンスキーやファイルを人に渡すことはできません。":
      "Yes. The purchaser may use it for any work, professional or personal. License keys and files may not be passed on to others.",
    "撮影した映像がどこかに送られることはありますか？": "Is my footage sent anywhere?",
    "ありません。顔の解析はお使いの PC の中だけで行います。インターネットを使うのはライセンスの確認だけで、送るのはキーと PC の識別番号です。":
      "No. Face analysis runs only on your computer. The internet is used only for license checks, which send your key and a computer ID.",
    "アップデートはどうやって受け取りますか？": "How do I get updates?",
    "購入時のメールにあるダウンロードリンクに、新しい版を置きます。無料でアップデートでき、ライセンスキーはそのまま使えます。目の明るさ・髪・歯の項目など、新しく増えたものを使うときは、前に［解析］したクリップをもう一度［解析］してください。":
      "New versions are posted at the download link in your purchase email. Updates are free and your license key keeps working. To use newly added controls (such as eye brightness, hair and teeth), press [Analyze] again on clips you analyzed before.",
    "返金はできますか？": "Can I get a refund?",
    "デジタル商品のため、購入後の返金は原則お受けしていません。体験版ですべての機能を試せるので、お使いの PC と素材で動くことを確かめてからご購入ください。":
      "As this is a digital product, refunds are generally not available after purchase. The trial lets you try every feature, so please make sure it works with your computer and footage before buying.",
    "領収書はもらえますか？": "Can I get a receipt?",
    "決済後、Stripe から購入時のメールアドレスに領収書が届きます。": "After payment, Stripe sends a receipt to the email address you used.",

    // ---- 更新履歴・締め ----
    "更新履歴": "Updates",
    "撮った動画を、いちばんいい顔で残そう。": '<span class="nb">Make every face</span><br><span class="nb">in your footage look its best.</span>',
    "Face と Skin のセットが、¥14,800 の買い切りで。":
      'The Face + Skin Bundle: <span class="js-price" data-p="set">¥14,800</span>, one-time purchase. <span class="js-sale-short" hidden></span>',
    "体験版を試す": "Try the trial",

    // ---- フッター ----
    "特定商取引法に基づく表記": "Legal notice (Japanese)",
    "利用規約": "Terms (Japanese)",
    "プライバシー": "Privacy (Japanese)",
    "お問い合わせ": "Contact",
    "運営: 映像制作リコルト © 2026 Rikoruto.Adobe Premiere は Adobe の、DaVinci Resolve は Blackmagic Design の商標です。本製品はこれらの会社とは関係ありません。":
      'Operated by <a href="https://rikoruto.jp/">Rikoruto</a>, Japan. © 2026 Rikoruto.<br>Adobe Premiere is a trademark of Adobe. DaVinci Resolve is a trademark of Blackmagic Design. This product is not affiliated with either company.',
  },

  attr: {
    "CosMake をかける前": "Before CosMake",
    "CosMake をかけた後（輪郭と肌が整っている）": "After CosMake (face line and skin refined)",
    "補正前と補正後の境目": "Before/after divider",
    "見本の切り替え": "Switch sample",
    "見本 1": "Sample 1",
    "見本 2": "Sample 2",
    "見本 3": "Sample 3",
    "CosMake Face をかける前": "Before CosMake Face",
    "CosMake Face をかけた後（輪郭・鼻・口が小さくなっている）": "After CosMake Face (smaller face line, nose and mouth)",
    "CosMake Skin をかける前": "Before CosMake Skin",
    "CosMake Skin をかけた後（肌がなめらかになっている）": "After CosMake Skin (smoother skin)",
    "元の映像のコマ": "Original frame",
    "被写体さんがアプリで加工した写真": "Photo edited by the subject in an app",
    "CosMake Match で数値を合わせた結果": "Result matched with CosMake Match",
    "体験版の × 印のイメージ": "How the trial × mark looks",
  },

  ui: {
    seePrice: "See pricing",
    comingSoon: "Coming soon",
    save: (y) => "Save " + y + " vs. buying both",
    saleNoteOn: (end, after, y) => "Launch price until " + end + ". " + y + " from " + after + ".",
    saleNoteBefore: (after, y) => "Launch price. " + y + " from " + after + ".",
    saleBarOn: (end) => "<b>Launch sale</b>until " + end,
    saleBarBefore: (period) => "<b>Launch sale</b>" + period,
    saleShortOn: (end) => "(Launch price until " + end + ")",
    saleShortBefore: (period) => "(Launch price · " + period + ")",
    soonSale: (end) => "SALE · until " + end,
    trialWin: "Download for Windows",
    trialMac: "Download for Mac",
    trialSoon: "Trial coming soon",
    before: "before",
    after: "after",
  },
};
