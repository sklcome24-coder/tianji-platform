/* 年度預警的檢查。用法：node engine/test-yujing.js
   年度那幾條全列、月份也列（還沒過的在前、已過的標「已過」）、沒碰到六宮時寫「沒有特別重的年度警訊」、
   月份都過了才給「看明年」、白話在前小字在後、不出現嚇人的字 */
'use strict';
const assert = require('assert'), { build } = require('../assets/ziwei-yujing.js');

const year = (主, 沖) => ({ type: 沖 ? 'critical' : 'danger', 星: '太陽', 宮: 沖 ? '官祿' : 主, 對宮: 沖 ? 主 : '官祿', 沖, 主, 星事: '官祿、名位', 星據: '問-104「太陽原屬火，正主官祿星」', msg: 'x' });
const month = (月, 主, level = '重') => ({ type: 'month', 月, 星: '武曲', 宮: 主, 對宮: '福德', 沖: false, 主, level, 星事: '錢財損耗', 星據: '問-120', 因: ['疊忌（問-479）'], msg: 'x' });
const chart = (y, flags) => ({ liunian: { year: y }, alertFlags: flags });

// 一、年度全列在前，月份還沒過的在前、按月排；已過的排後面並標「已過」
let w = build(chart(2026, [year('夫妻'), year('父母', true), month(9, '財帛'), month(3, '疾厄', '中'), month(11, '子女')]), { y: 2026, m: 5 }, 'married');
assert.strictEqual(w.title, '2026 年度預警');
['**全年**　應在**配偶**', '**全年**　應在**父母、長輩或上司**', '**農曆 9 月**（較要緊）', '**農曆 11 月**（較要緊）', '**農曆 3 月**（已過）'].forEach((h, i) => assert(w.lines[i].text.startsWith(h), w.lines[i].text));
assert(w.lines[4].past && !w.lines[2].past && w.next === 0);
assert(w.lines[1].note.startsWith('流年化忌（太陽）在官祿宮，沖本命父母宮') && w.lines[1].note.includes('問-104'), '星曜、宮位、賦文放小字');
assert(!/化忌|宮|問-/.test(w.lines[0].text), '白話那一行不放術語');

// 二、流年化忌沒碰到六宮：直接寫，不留空
w = build(chart(2027, [month(4, '命宮')]), { y: 2026, m: 11 });
assert(w.lines[0].text.includes('這一年沒有特別重的年度警訊') && w.lines.length === 2 && !w.lines[1].past);
assert.strictEqual(build(chart(2027, []), { y: 2027, m: 1 }).lines.length, 1);

// 三、標出來的月份都過了才給明年；當月不算過；整年都過了也一樣
assert.strictEqual(build(chart(2026, [year('命宮'), month(2, '命宮'), month(7, '夫妻')]), { y: 2026, m: 8 }).next, 2027);
assert.strictEqual(build(chart(2026, [month(8, '命宮')]), { y: 2026, m: 8 }).next, 0);
assert.strictEqual(build(chart(2024, [month(8, '命宮')]), { y: 2026, m: 1 }).next, 2025);
assert.strictEqual(build(chart(2026, [year('命宮')]), { y: 2026, m: 12 }).next, 0, '沒有月份就不給');

// 四、語氣：提醒，不宣告
const all = JSON.stringify(build(chart(2026, ['命宮', '疾厄', '財帛', '父母', '夫妻', '子女'].map(p => year(p)).concat(['兄弟', '遷移', '交友', '官祿', '田宅', '福德'].map((p, i) => month(i + 1, p)))), { y: 2026, m: 1 }).lines.map(l => l.text));
assert(!/災|死|亡|凶|禍|病|劫|血光|必|一定會/.test(all), all.match(/災|死|亡|凶|禍|病|劫|血光|必|一定會/));
const f = { ...month(5, '疾厄'), 星: '廉貞', 星事: '官非訟事、血光；糾紛', 因: ['落命宮／疾厄，性命攸關'] };
assert(!/血光|性命/.test(build(chart(2026, [f]), { y: 2026, m: 1 }).lines[1].note), '小字也不嚇人');

// 五、「命宮」不印成「命宮宮」：入、在、沖三種寫法，年度和月份都看
const ming = build(chart(2026, [year('命宮'), year('命宮', true), { ...year('遷移', true), 宮: '命宮' }, month(5, '命宮')]), { y: 2026, m: 1 }).lines.map(l => l.note).join('\n');
assert(!ming.includes('宮宮') && /入本命命宮/.test(ming) && /沖本命命宮/.test(ming) && /在命宮，沖本命遷移宮/.test(ming), ming);

// 六、夫妻宮：只有已婚才寫另一半；其他（含沒填）不預設有對象，也不提婚姻轉折
const fuqi = m => build(chart(2026, [year('夫妻'), month(3, '夫妻'), month(9, '夫妻')]), { y: 2026, m: 5 }, m).lines.map(l => l.text).join('\n');
assert(fuqi('married').split('另一半').length === 4);
['single', 'divorced', 'widowed', '', undefined].forEach(m => assert(!/另一半|兩人|配偶|伴侶|離婚|再婚|喪偶|未婚/.test(fuqi(m)) && fuqi(m).split('感情方面').length === 4, m + fuqi(m)));
console.log('年度預警檢查：全部通過');
