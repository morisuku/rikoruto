// ============================================================
//  リコルト ストア — 商品カードの組み立て
//  商品を足す・直すときは products.js だけを書き換えます。ここは見た目を変えるときだけ。
//  画面（store/index.html）と、HTML への書き出し（_tools/build.mjs）の両方で使います。
// ============================================================
window.StoreCards = (() => {
  const CATS = [
    { key: 'all', label: 'すべて', en: 'All' },
    { key: 'plugin', label: 'プラグイン', en: 'Plugin' },
    { key: 'app', label: 'アプリ', en: 'App' },
    { key: 'template', label: 'テンプレート', en: 'Template' },
    { key: 'material', label: '素材', en: 'Material' },
    { key: 'project', label: 'プロジェクトファイル', en: 'Project file' },
  ];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const catOf = (k) => CATS.find((c) => c.key === k) || { label: k, en: k };

  const thumbHtml = (p) => {
    const t = p.thumb || {};
    if (t.img) return `<img src="${esc(t.img)}" alt="${esc(p.name)}" loading="lazy" style="object-position:${esc(t.pos || '50% 50%')}" />`;
    if (t.style === 'kit') return `<div class="thumb-art thumb-kit"><img src="/editcraft-kit/assets/kit-plugin@2x.png" alt="" /><span class="t">Editcraft Kit</span><span class="s">7 tools · 1 panel</span></div>`;
    if (t.style === 'note') return `<div class="thumb-art thumb-note"><div class="sheet"><i></i><i></i><i></i><i></i></div></div>`;
    return `<div class="thumb-art thumb-soon"><span class="t">Coming soon</span></div>`;
  };

  const cardHtml = (p) => {
    const soon = p.status === 'soon' || !p.url;
    const tag = soon ? 'div' : 'a';
    const attrs = soon ? '' : ` href="${esc(p.url)}"${p.external ? ' target="_blank" rel="noopener"' : ''}`;
    const apps = (p.apps || []).map((a) => `<li>${esc(a)}</li>`).join('') + (p.os ? `<li class="os">${esc(p.os)}</li>` : '');
    const badges = (p.badges || []).map((b) => `<span>${esc(b)}</span>`).join('');
    const regular = p.price || {};
    const onSale = regular.sale && Date.now() < Date.parse(regular.sale.until); // 期間を過ぎたら自動で通常価格に戻る
    const price = onSale ? { ...regular, ...regular.sale } : regular;
    const isYen = /^¥/.test(price.text || '');
    const go = soon ? '' : `<span class="go">${p.external ? 'note で見る ↗' : '詳しく見る →'}</span>`;
    return `<${tag} class="product${soon ? ' is-soon' : ''}"${attrs}>
      <div class="product-thumb"><span class="product-cat">${esc(catOf(p.category).en)}</span>${thumbHtml(p)}</div>
      <div class="product-body">
        <span class="product-kana">${esc(p.kana)}</span>
        <h3>${esc(p.name)}</h3>
        <p class="desc">${esc(p.desc)}</p>
        ${apps ? `<ul class="product-apps">${apps}</ul>` : ''}
        <div class="product-foot">
          ${badges ? `<div class="product-badges">${badges}</div>` : ''}
          <div class="product-price"><span class="p${isYen ? '' : ' jp'}">${esc(price.text)}</span>${price.from ? '<span class="from">〜</span>' : ''}${onSale ? `<s class="was">${esc(regular.text)}</s>` : ''}${go}</div>
          <p class="product-note">${esc(price.note)}</p>${/* 空でも置く（金額の線の高さをカードどうしで揃えるため） */ ''}
        </div>
      </div>
    </${tag}>`;
  };

  return { CATS, catOf, cardHtml };
})();
