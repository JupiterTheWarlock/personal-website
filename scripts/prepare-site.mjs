import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Next's static export only emits its default English 404; replace it with a branded, four-language page.
const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, 'out');

const entries = [
  ['zh-CN', '找不到这个页面', '返回首页'],
  ['zh-TW', '找不到這個頁面', '返回首頁'],
  ['en-US', 'Page not found', 'Back to home'],
  ['ja-JP', 'ページが見つかりません', 'ホームに戻る'],
];

const rows = entries.map(([locale, message, link]) =>
  `<li lang="${locale}"><span>${message}</span><a href="/${locale}/">${link}</a></li>`).join('');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 — Jupiter The Warlock</title>
<link rel="icon" href="/favicon.ico" sizes="48x48">
<style>
:root{--bg:#18181B;--panel:#222225;--border:#3A3A40;--text:#ECE8E1;--muted:#B0ABA5;--accent:#DA7756;--accent-hover:#E8985C}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--text);font:16px/1.6 system-ui,-apple-system,"Segoe UI","PingFang SC","Hiragino Sans","Microsoft YaHei",sans-serif;padding:24px}
main{width:min(440px,100%);background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:32px}
h1{margin:0 0 20px;font:600 40px/1 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--accent)}
ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
li{display:flex;justify-content:space-between;gap:16px;border-top:1px solid var(--border);padding-top:12px}
span{color:var(--muted)}
a{color:var(--accent);text-decoration:none;white-space:nowrap}
a:hover,a:focus-visible{color:var(--accent-hover);text-decoration:underline}
</style>
</head>
<body>
<main>
<h1>404</h1>
<ul>${rows}</ul>
</main>
</body>
</html>
`;

await writeFile(path.join(out, '404.html'), html);
console.log('Prepared branded 404 page.');
