/* 命卦輸出 PDF 的檢查。用法：node engine/test-pdf.js
   一、折行：一個字都不能少、不能超寬、行首沒有收尾標點、行尾沒有開頭括號
   二、PDF：目錄裡每個物件的位移都要真的指到那個物件，否則有的閱讀器打不開 */
'use strict';
const assert = require('assert'), { wrap, buildPdf } = require('../assets/ziwei-pdf.js');

const px = t => (/^[\x20-\x7e]+$/.test(t) ? t.length * 5 : 10);
const plain = lines => lines.map(l => l.map(r => r.t).join('')).join('\n');
const src = '**距下個十年（65 至 74 歲）**，您問的「太太睡哪一間」：先看 2027 年，再看「西北（乾）」。\n\n1. **天鉞主貴人提拔**。\n　 出處：天紀第07集　《紫微斗數全書》……\n### 小**標題**\n'.repeat(6);
for (const width of [60, 95, 130, 515]) {
  const lines = wrap(src, width, px);
  assert.strictEqual(plain(lines).replace(/[ \n]/g, ''), src.replace(/^###\s+/gm, '').replace(/\*\*|[ \n]/g, ''), `寬 ${width}：有字不見了`);
  lines.forEach(l => assert(!l.length || l[0].t !== ' ', '行首有空格'));
  lines.forEach(l => {
    const s = l.map(r => r.t).join(''), hang = (s.match(/[，。、；：！？）」』】》〉…—]+$/) || [''])[0].length * 10;
    assert(l.reduce((n, r) => n + r.w, 0) - hang <= width || l.length === 1, `寬 ${width}：這行太長「${s}」`);
  });
}
const at = wrap('甲乙丙丁（戊己）。庚', 50, px).map(l => l.map(r => r.t).join(''));
assert.deepStrictEqual(at, ['甲乙丙丁', '（戊己）。', '庚'], '開頭括號不留行尾、句號不到行首');
assert.deepStrictEqual(wrap('一**二**三', 99, px)[0].map(r => r.b), [false, true, false], '粗體');

const jpg = Uint8Array.from({ length: 777 }, (_, i) => i % 256);   // 內容不重要，只驗結構；特意含高位元組
const pdf = Buffer.from(buildPdf([{ jpg, w: 10, h: 20 }, { jpg, w: 10, h: 20 }], '紫微命盤與易卦')), txt = pdf.toString('latin1');
const xref = +/startxref\n(\d+)/.exec(txt)[1];
assert(txt.startsWith('%PDF-1.4') && txt.slice(xref, xref + 4) === 'xref', '目錄位置');
const rows = txt.slice(xref).match(/\d{10} 00000 n /g);
assert.strictEqual(rows.length, 9, '兩頁應有 3＋2×3 個物件');
rows.forEach((r, i) => assert(txt.startsWith(`${i + 1} 0 obj\n`, +r.slice(0, 10)), `第 ${i + 1} 個物件的位移不對`));
assert(pdf.includes(Buffer.from(jpg)), '圖要原封不動');
console.log('命卦 PDF 檢查：全部通過');
