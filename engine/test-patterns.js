/* 格局與四化引動的檢查。用法：node engine/test-patterns.js
   一、每個條號都真的在知識庫裡（局-、髓-、問- 查 references/紫微賦文.md；紀- 查私有知識庫，路徑由環境變數 TIANJI_KB 給、多個檔用冒號隔開，沒給就略過）
   二、窮舉年干支×月×日×時，每一條格局至少成立一次——永遠不會成立的規則等於寫錯
   三、挑幾張盤手工核對 */
'use strict';
const path = require('path'), fs = require('fs'), assert = require('assert');
const L = require('../assets/lunar.js'), Solar = L.Solar || global.Solar;
const E = require('./ziwei-engine.js'), Z = require('../assets/ziwei-patterns.js');

const run = (y, m, d, h, g, year) => {
  const c = E.buildChart({ year: y, month: m, day: d, hour: h, minute: 0, gender: g, targetYear: year || 2026, v3: true }, { Solar });
  return Z.analyze({ palaces: c.palaces, birthYear: c.lunar.year, gender: g, yearGan: c.bazi.lunarYearGan, year: year || 2026 });
};

// 一、條號
const src = fs.readFileSync(path.join(__dirname, '../assets/ziwei-patterns.js'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const ids = [...new Set(src.match(/(?:局|髓|問)-\d+|紀-\d\d-\d\d/g))];
const canon = fs.readFileSync(path.join(__dirname, '../references/紫微賦文.md'), 'utf8');
const ji = (process.env.TIANJI_KB || '').split(':').filter(Boolean).map(f => fs.readFileSync(f, 'utf8')).join('\n');
ids.forEach(id => {
  if (id.startsWith('紀')) { if (ji) assert(ji.includes(`**${id}**`), `查無條號 ${id}`); }
  else assert(canon.includes(`- ${id}　`), `查無條號 ${id}`);
});

// 二、窮舉（六十年 × 12 個月 × 每月 6 天 × 12 時辰）
const names = [...src.matchAll(/\['(?:局|髓)-\d+', '([^']+)'/g)].map(m => m[1]);
const seen = {}, 每盤 = [];
for (let y = 1941; y <= 2000; y++) for (let m = 1; m <= 12; m++) for (const d of [3, 8, 13, 18, 23, 28]) for (let h = 0; h < 24; h += 2) {
  const r = run(y, m, d, h, (y + m) % 2 ? 'M' : 'F');
  每盤.push(r.格局.length);
  r.格局.forEach(x => { seen[x.名] = (seen[x.名] || 0) + 1; });
}
const dead = names.filter(n => !seen[n]);
assert.deepStrictEqual(dead, [], `永遠不成立的規則：${dead.join('、')}`);

// 三、示範盤：1984-01-01 00:00 男
const demo = run(1984, 1, 1, 0, 'M');
assert(!demo.格局.some(x => x.名 === '紫府同宮'));
console.log(`條號 ${ids.length} 個都查得到${ji ? '' : '（紀- 的沒給 TIANJI_KB，略過）'}；${names.length} 條格局在 ${每盤.length} 張盤裡都至少成立一次`);
console.log(`平均每張盤 ${(每盤.reduce((a, b) => a + b, 0) / 每盤.length).toFixed(2)} 條格局`);
if (process.argv.includes('-v')) { console.log(Object.entries(seen).sort((a, b) => a[1] - b[1]).map(([n, k]) => `${n} ${k}`).join('｜')); console.log(JSON.stringify(demo, null, 1)); }
