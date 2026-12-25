// ============================================================
//  公開前に 1 回動かす: node _tools/build.mjs
//
//  1. store/products.js の商品を、store/index.html の中に HTML として書き出す
//     （多くの AI は JavaScript を動かさないので、書き出しておかないと商品名も値段も読めない。
//       人が見る画面は、これまでどおり products.js から作り直される）
//  2. sitemap.xml の更新日（lastmod）を、各ページを最後に直した日に合わせる
//
//  何度動かしても同じ結果になる。先頭が _ のフォルダなので、サイトには公開されない。
// ============================================================
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://rikoruto.jp';
const read = (p) => readFileSync(ROOT + p, 'utf8');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim();

// 改行（CRLF / LF）は元のファイルのまま。中身が変わったときだけ書き込む
const save = (p, before, after) => {
  if (before.includes('\r\n')) after = after.replace(/\r?\n/g, '\r\n');
  if (after !== before) writeFileSync(ROOT + p, after);
  console.log(`${after !== before ? '更新' : '変更なし'}: ${p}`);
};
const between = (html, name, body) => {
  const re = new RegExp(`(<!-- ${name}:start[^>]*-->)[\\s\\S]*?(<!-- ${name}:end -->)`);
  if (!re.test(html)) throw new Error(`store/index.html に ${name}:start / ${name}:end の目印がありません`);
  return html.replace(re, (_, a, b) => `${a}\n${body}\n${b}`);
};

// ---------- 1. ストアの商品一覧 ----------
const ctx = { window: {}, Date, Intl };
vm.createContext(ctx);
for (const f of ['store/products.js', 'store/cards.js']) vm.runInContext(read(f), ctx, { filename: f });
const items = ctx.window.STORE_PRODUCTS;
const { cardHtml } = ctx.window.StoreCards;

const cards = items.map((p) => '    ' + cardHtml(p).replace(/\n\s*(?=\n)/g, '')).join('\n');
const list = {
  '@context': 'https://schema.org', '@type': 'ItemList', name: 'リコルト ストア',
  itemListElement: items.filter((p) => p.status !== 'soon' && !p.external).map((p, i) => ({
    '@type': 'ListItem', position: i + 1, url: new URL(p.url, SITE).href, name: p.name,
  })),
};
const page = read('store/index.html');
let html = between(page, 'products', cards);
html = between(html, 'products-ld', `<script type="application/ld+json">\n${JSON.stringify(list)}\n</script>`);
save('store/index.html', page, html);

// ---------- 2. sitemap.xml の更新日 ----------
const FILES = { '/store/': ['store/index.html', 'store/products.js'] };  // ほかのページは index.html と assets/config.js
const shallow = git('rev-parse', '--is-shallow-repository') === 'true';  // 履歴が途中までの複製では日付が分からないので触らない
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);  // 日本時間
const map = read('sitemap.xml');
save('sitemap.xml', map, map.replace(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]*)<\/lastmod>)?<\/url>/g, (_, loc, old) => {
  const path = new URL(loc).pathname;
  const files = FILES[path] || [path.slice(1) + 'index.html', path.slice(1) + 'assets/config.js'];
  const day = git('status', '--porcelain', '--', ...files) ? today : shallow ? old : git('log', '-1', '--format=%cs', '--', ...files);
  return `<url><loc>${loc}</loc>${day ? `<lastmod>${day}</lastmod>` : ''}</url>`;
}));
