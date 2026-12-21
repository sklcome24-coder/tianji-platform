/* 天紀 v3：格局成立、四化引動、沖破的程式判定，以及送給後端的命盤 JSON（2026-12-21）。
   規則只收固定知識庫有明文、條件讀得死的：
     局-／髓-／問-＝《紫微斗數全書》卷一賦文編號（references/紫微賦文.md，公有領域）
     紀-＝天紀講座集數條號。講座原句不放前端，這裡只寫白話與條號，原文在後端知識庫。
   讀法有歧義的、要用到本系統沒排的星（旬空、截空、天刑、大耗…）的，一律不收。
   星曜亮度沿用 ziwei-insights.js 的《全書》卷二〈星曜廟旺表〉。
   測試：node engine/test-patterns.js */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./ziwei-insights.js'));
  else root.ZiweiPatterns = factory(root.ZiweiInsights);
})(typeof self !== 'undefined' ? self : this, function (I) {
  'use strict';
  const m12 = n => ((n % 12) + 12) % 12;
  const ZHI = '子丑寅卯辰巳午未申酉戌亥';
  const SHA4 = ['擎羊', '陀羅', '火星', '鈴星'];
  const SHA = [...SHA4, '地空', '地劫'];
  const GOOD = ['左輔', '右弼', '天魁', '天鉞', '文昌', '文曲', '祿存'];
  const MAJOR = ['紫微', '天機', '太陽', '武曲', '天同', '廉貞', '天府', '太陰', '貪狼', '巨門', '天相', '天梁', '七殺', '破軍'];
  const gong = p => p.name.replace(/宮$/, '') + '宮';

  /* 小限（倪師的小流年）：與 ziwei-insights.js 同一算法——起點由天馬回推，男順女逆 */
  function xiaoXian(c, year) {
    const ma = c.palaces.findIndex(p => p.stars.some(s => s.name === '天馬'));
    const n = year - c.birthYear;
    return m12(ma - 4 + (c.gender === 'M' ? n : -n));
  }

  function limits(c) {
    return c.palaces.map((p, i) => {
      const m = /(\d+)\s*-\s*(\d+)/.exec(p.dayun || '');
      return m && { i, s: +m[1], e: +m[2] };
    }).filter(Boolean).sort((a, b) => a.s - b.s);
  }

  /** c = { palaces, birthYear:農曆生年, gender:'M'|'F', yearGan, year:檢視的流年 } */
  function analyze(c) {
    const P = c.palaces;
    const at = n => P.findIndex(p => p.stars.some(s => s.name === n));
    const pal = n => P.findIndex(p => p.name === n);
    const has = (i, ...ns) => ns.every(n => at(n) === i);
    const pick = (i, list) => P[i].stars.filter(s => list.includes(s.name)).map(s => s.name);
    const huaAt = (k, f) => P.findIndex(p => p.stars.some(s => s[f || 'hua'] === k));
    const huaStar = (k, f) => { const i = huaAt(k, f); return i < 0 ? '' : P[i].stars.find(s => s[f || 'hua'] === k).name; };
    const san = i => [i, m12(i + 6), m12(i + 4), m12(i + 8)];
    const jia = (i, a, b) => a >= 0 && b >= 0 && [m12(i - 1), m12(i + 1)].sort().join() === [a, b].sort().join();
    const lit = n => ['廟', '旺'].includes(I.brightness(n, at(n)));
    const dim = n => I.dim(n, at(n));
    const g = i => `${gong(P[i])}（${ZHI[i]}）`;
    const M = P.findIndex(p => p.isMing), S = P.findIndex(p => p.isShen);
    const 財 = pal('財帛'), 官 = pal('官祿'), 田 = pal('田宅'), 福 = pal('福德');
    const 祿 = huaAt('祿'), 權 = huaAt('權'), 科 = huaAt('科'), 忌 = huaAt('忌'), 流忌 = huaAt('忌', 'liuHua');

    // ── 格局：[條號, 名稱, 條件（白話）, 成立時回傳盤面依據，不成立回傳假值] ──
    const RULES = [
      ['局-02', '日月夾財', '武曲坐命宮或財帛宮，太陽與太陰在左右鄰宮相夾',
        () => [M, 財].filter(i => has(i, '武曲') && jia(i, at('太陽'), at('太陰'))).map(i => `武曲在${g(i)}`).join('、')],
      ['局-05', '日月照璧', '太陽、太陰同在田宅宮', () => has(田, '太陽', '太陰') && `日月同在${g(田)}`],
      ['局-06', '金燦光輝', '太陽在午坐命', () => M === 6 && has(6, '太陽') && '太陽坐命在午'],
      ['局-07', '日月夾命', '太陽、太陰夾命宮，命宮有吉星（原文另要求不坐空亡，本系統未排旬空、截空，未檢）',
        () => jia(M, at('太陽'), at('太陰')) && pick(M, GOOD).length && `命宮有${pick(M, GOOD).join('、')}`],
      ['局-08', '日出扶桑', '太陽在卯，坐命宮或官祿宮', () => at('太陽') === 3 && [M, 官].includes(3) && `太陽在${g(3)}`],
      ['局-09', '月落亥宮（月朗天門）', '太陰在亥坐命', () => M === 11 && has(11, '太陰') && '太陰坐命在亥'],
      ['局-10', '月生滄海', '太陰在子，為田宅宮', () => 田 === 0 && has(0, '太陰') && '太陰在子，為田宅宮'],
      ['局-11', '輔弼拱主', '紫微坐命，左輔、右弼在三方四正來拱或在兩旁相夾',
        () => has(M, '紫微') && (jia(M, at('左輔'), at('右弼')) || [at('左輔'), at('右弼')].every(i => i !== M && san(M).includes(i)))
          && `左輔在${g(at('左輔'))}、右弼在${g(at('右弼'))}`],
      ['局-12', '君臣慶會', '紫微、左輔、右弼同坐命宮', () => has(M, '紫微', '左輔', '右弼') && `三星同在${g(M)}`],
      ['局-15', '坐貴向貴', '天魁、天鉞一在命宮、一在對宮',
        () => [at('天魁'), at('天鉞')].sort().join() === [M, m12(M + 6)].sort().join() && `天魁在${g(at('天魁'))}、天鉞在${g(at('天鉞'))}`],
      ['局-23', '貪火相逢', '貪狼、火星同坐命宮，且都在廟旺', () => has(M, '貪狼', '火星') && lit('貪狼') && lit('火星') && `貪狼、火星在${g(M)}`],
      ['局-24', '武曲守垣', '武曲在卯坐命', () => M === 3 && has(3, '武曲') && '武曲坐命在卯'],
      ['局-28', '權祿生逢', '化權、化祿兩星同坐命宮，且都在廟旺',
        () => 祿 === M && 權 === M && lit(huaStar('祿')) && lit(huaStar('權')) && `${huaStar('祿')}化祿、${huaStar('權')}化權同在${g(M)}`],
      ['局-29', '羊刃入廟', '擎羊在辰、戌、丑、未坐命，同宮見吉星',
        () => has(M, '擎羊') && [1, 4, 7, 10].includes(M) && pick(M, GOOD).length && `擎羊在${g(M)}，同宮${pick(M, GOOD).join('、')}`],
      ['局-38', '財與囚仇', '武曲、廉貞分坐命宮與身宮',
        () => M !== S && [at('武曲'), at('廉貞')].sort().join() === [M, S].sort().join() && `武曲在${g(at('武曲'))}、廉貞在${g(at('廉貞'))}`],
      ['局-39', '一生孤貧', '破軍坐命且落陷', () => has(M, '破軍') && dim('破軍') && `破軍在${g(M)}落陷`],
      ['局-41', '兩重華蓋', '祿存與化祿同坐命宮，又遇地空或地劫',
        () => has(M, '祿存') && 祿 === M && pick(M, ['地空', '地劫']).length && `祿存、${huaStar('祿')}化祿與${pick(M, ['地空', '地劫']).join('、')}同在${g(M)}`],
      ['髓-12', '夾昌夾曲', '文昌、文曲夾命宮', () => jia(M, at('文昌'), at('文曲')) && `文昌在${g(at('文昌'))}、文曲在${g(at('文曲'))}`],
      ['髓-11', '夾權夾科', '化權、化科夾命宮', () => jia(M, 權, 科) && `化權在${g(權)}、化科在${g(科)}`],
      ['髓-13', '夾空夾劫', '地空、地劫夾命宮', () => jia(M, at('地空'), at('地劫')) && `地空在${g(at('地空'))}、地劫在${g(at('地劫'))}`],
      ['髓-13', '夾羊夾陀', '擎羊、陀羅夾命宮（祿存坐命必如此；另見紀-04-02）', () => has(M, '祿存') && `祿存坐命，羊陀在左右`],
      ['髓-16', '武貪同身命之宮', '武曲、貪狼同坐命宮或身宮，主先貧後富', () => [M, S].some(i => has(i, '武曲', '貪狼')) && `武曲、貪狼同在${g(at('武曲'))}`],
      ['髓-17', '權祿守財官之位', '化權、化祿都落在財帛、官祿兩宮', () => [財, 官].includes(祿) && [財, 官].includes(權) && `化祿在${g(祿)}、化權在${g(權)}`],
      ['髓-17', '劫空臨財福之鄉', '地劫、地空都落在財帛、福德兩宮',
        () => [財, 福].includes(at('地劫')) && [財, 福].includes(at('地空')) && `地劫在${g(at('地劫'))}、地空在${g(at('地空'))}`],
      ['髓-21', '紫府同宮', '紫微、天府同坐命宮', () => has(M, '紫微', '天府') && `紫微、天府同在${g(M)}`],
      ['髓-22', '紫微居午無殺湊', '紫微在午坐命，三方四正不見羊陀火鈴空劫',
        () => M === 6 && has(6, '紫微') && !san(6).some(i => pick(i, SHA).length) && '紫微坐命在午，三方無煞'],
      ['髓-25', '貪鈴並守', '貪狼、鈴星同坐命宮', () => has(M, '貪狼', '鈴星') && `貪狼、鈴星在${g(M)}`],
      ['髓-28', '巨日同宮', '巨門、太陽同坐命宮', () => has(M, '巨門', '太陽') && `巨門、太陽在${g(M)}`],
      ['髓-31', '七殺破軍宜出外', '七殺或破軍坐命', () => pick(M, ['七殺', '破軍']).map(n => `${n}在${g(M)}`).join('')],
      ['髓-31', '機月同梁作吏人', '天機、太陰、天同、天梁會齊於命宮三方四正（「會齊」是程式讀法）',
        () => ['天機', '太陰', '天同', '天梁'].every(n => san(M).includes(at(n))) && '四星都在命宮三方四正'],
      ['髓-36', '梁居午位', '天梁在午坐命', () => M === 6 && has(6, '天梁') && '天梁坐命在午'],
      ['髓-65', '石中隱玉', '巨門在子或午坐命', () => [0, 6].includes(M) && has(M, '巨門') && `巨門坐命在${ZHI[M]}`],
      ['髓-66', '紫微辰戌遇破軍', '紫微在辰或戌坐命，對宮破軍，主富而不貴', () => [4, 10].includes(M) && has(M, '紫微') && `紫微坐命在${ZHI[M]}，破軍在對宮`],
      ['髓-68', '天同戌宮反背，丁人化吉', '丁年生，天同在戌坐命', () => c.yearGan === '丁' && M === 10 && has(10, '天同') && '丁年生，天同坐命在戌'],
      ['髓-69', '巨門辰戌陷，辛人化吉', '辛年生，巨門在辰或戌坐命', () => c.yearGan === '辛' && [4, 10].includes(M) && has(M, '巨門') && `辛年生，巨門坐命在${ZHI[M]}`],
      ['髓-71', '日月反背（失輝）', '太陽、太陰都落陷或不得地',
        () => dim('太陽') && dim('太陰') && `太陽在${g(at('太陽'))}、太陰在${g(at('太陰'))}，皆失輝`]
    ];
    const 格局 = RULES.map(([條, 名, 條件, f]) => { const 盤面 = f(); return 盤面 ? { 名, 條件, 盤面, 出處: 條 } : null; }).filter(Boolean);

    // ── 限運所在 ──
    const L = limits(c), age = c.year - c.birthYear + 1;
    const now = L.find(l => age >= l.s && age <= l.e) || null;
    const next = now && L.find(l => l.s === now.e + 1) || null;
    const 小限 = xiaoXian(c, c.year), 太歲 = m12(c.year - 4);
    const 限 = [now && ['大限', now.i], ['小限', 小限], ['流年（太歲）', 太歲]].filter(Boolean);

    // ── 四化引動 ──
    const 引動 = [], add = (list, 事, 義, 出處) => list.push({ 事, 義, 出處 });
    if (忌 >= 0) {
      const opp = m12(忌 + 6), s = huaStar('忌');
      add(引動, `生年${s}化忌在${g(忌)}，沖${g(opp)}`,
        [M, S].includes(忌) ? '化忌守身命，一生較多波折' : `化忌對沖比在本宮還兇，${g(opp)}受沖較重`, [M, S].includes(忌) ? '問-478' : '紀-14-05');
      [['兄弟', '主手足不合或緣薄，應在大限三方會到之時', '紀-15-06'], ['夫妻', '夫妻宮之忌應在配偶身上', '紀-15-02'], ['子女', '子女宮之忌應在子女身上', '紀-15-02']]
        .forEach(([n, 義, 據]) => { if (pal(n) === 忌) add(引動, `生年${s}化忌落${n}宮`, 義, 據); });
      const hit = 限.filter(([, i]) => i === 忌 || i === opp);
      hit.forEach(([n, i]) => n !== '流年（太歲）' && add(引動, `${n}${i === 忌 ? '坐在' : '對沖'}生年${s}化忌（${n}在${g(i)}）`,   // 原文只講大小二限
        n === '大限' ? '大限逢忌，十年多悔吝' : '小限逢忌，一年不足', '問-478'));
      if (hit.length === 3) add(引動, '大限、小限、太歲都逢生年化忌', '二限太歲交臨，斷然蹭蹬', '問-479');
    }
    if (流忌 >= 0) add(引動, `流年${huaStar('忌', 'liuHua')}化忌在${g(流忌)}，沖${g(m12(流忌 + 6))}${流忌 === 忌 ? '，與生年化忌同宮' : ''}`,
      `今年壓力所在；化忌對沖比在本宮還兇，${g(m12(流忌 + 6))}受沖較重`, '紀-07-03');
    限.forEach(([n, i]) => {
      const ten = n === '大限';
      if (n === '流年（太歲）') return;                       // 原文只講大小二限
      if (i === 祿) add(引動, `${n}在${g(i)}，坐生年${huaStar('祿')}化祿`, ten ? '大限逢祿，十年吉慶，煞忌沖照亦不為害' : '小限逢祿，主進財、入仕之喜', ten ? '問-461' : '問-460');
      if (i === 權) add(引動, `${n}在${g(i)}，坐生年${huaStar('權')}化權`, ten ? '大限逢權，十年遂志' : '小限逢權，無有不吉', ten ? '問-467' : '問-466');
    });
    [M, S].filter((i, k, a) => a.indexOf(i) === k).forEach(i => [['祿', 祿, '問-459'], ['權', 權, '問-464'], ['科', 科, '問-472']].forEach(([k, z, 據]) => {
      if (z === i) add(引動, `生年${huaStar(k)}化${k}守${g(i)}`, `化${k}守身命`, 據);
    }));

    // ── 沖破 ──
    const 沖破 = [];
    if (忌 >= 0) {
      const sha4 = pick(忌, SHA4), sha = pick(忌, SHA);
      const ji = [...pick(忌, ['紫微', '天府', '文昌', '文曲', '左輔', '右弼']), ...P[忌].stars.filter(s => s.hua && s.hua !== '忌').map(s => `${s.name}化${s.hua}`)];
      if (ji.length && sha4.length) add(沖破, `${g(忌)}化忌與${ji.join('、')}同宮，又見${sha4.join('、')}`, '吉星被忌煞所破：發財亦不佳，功名亦不成就', '問-482');
      else if (sha.length) add(沖破, `${g(忌)}化忌又逢${sha.join('、')}`, '忌逢四殺、劫空，主奔波、身體較弱', '問-483');
    }
    if (權 >= 0) { const s = pick(權, ['擎羊', '陀羅', '地空', '地劫']); if (s.length) add(沖破, `${g(權)}化權逢${s.join('、')}`, '權逢羊陀劫空，防聽信讒言受累、職務上的責難', '問-468'); }
    { const i = at('祿存'), s = pick(i, ['火星', '鈴星', '地空', '地劫']); if (s.length) add(沖破, `祿存在${g(i)}，同宮見${s.join('、')}`, '祿存遇惡曜則敗其跡', '問-441'); }

    // ── 大限起伏（只講宜留心，不宣告死期或壽限）──
    const 大限起伏 = [];
    const noLuck = i => {                                    // 「無吉有煞」：與 ziwei-insights.js 同一判準
      const two = [i, m12(i + 6)];
      if (two.some(k => P[k].stars.some(s => GOOD.includes(s.name) || (s.hua && s.hua !== '忌')))) return false;
      const bad = two.reduce((n, k) => n + P[k].stars.filter(s => SHA.includes(s.name) || s.hua === '忌').length, 0);
      const k = pick(i, MAJOR).length ? i : m12(i + 6);
      return bad >= 2 || (bad >= 1 && pick(k, MAJOR).every(s => I.dim(s, k)));
    };
    if (next && noLuck(next.i)) add(大限起伏, `下一大限 ${next.s}–${next.e} 歲在${g(next.i)}，本宮與對宮無吉星而見煞忌`,
      '下一個十年無大運之象，要緊的事應在目前這十年：宜提早留心、穩住根基', '紀-08-01、紀-15-01');
    [now, next].filter(Boolean).forEach(l => {
      const two = [l.i, m12(l.i + 6)];
      const bad = two.flatMap(k => pick(k, ['七殺', '破軍', '廉貞', ...SHA4]).filter(s => I.dim(s, k)).map(s => `${s}在${g(k)}`));
      if (bad.length) add(大限起伏, `${l === now ? '目前' : '下一'}大限 ${l.s}–${l.e} 歲，本宮或對宮殺星落陷：${bad.join('、')}`,
        '殺星落陷最費力，這段期間宜保守（「殺星」含哪幾顆是程式讀法）', '紀-14-01');
    });

    // ── 程式判不了、要看使用者怎麼說的條件：交給 Decision 2 用是非題判 ──
    const 待預篩 = [];
    if (大限起伏.length) 待預篩.push({ id: 'survived', 出處: '紀-11-01、紀-14-02、紀-14-03',
      問: '使用者是否提到命主或家人已經歷過一次重病、開刀、意外之類的大險，而人平安度過？',
      是: '已經歷過大險而人仍在', 否: '沒有提到' });
    if (pal('夫妻') === 忌 || 福 === 忌 || pick(pal('夫妻'), SHA4).length) 待預篩.push({ id: 'apart', 出處: '紀-24-01',
      問: '使用者是否提到夫妻或情侶目前長期分隔兩地、聚少離多（例如外派、跑船、輪班）？', 是: '聚少離多', 否: '沒有提到，或同住' });
    if (c.gender === 'F') 待預篩.push({ id: 'remarry', 出處: '紀-11-08',
      問: '使用者是否提到自己離婚或喪偶之後，想再婚或正在考慮再婚？', 是: '有再婚的打算', 否: '沒有提到' });

    return { 格局, 四化引動: 引動, 沖破, 大限起伏, 待預篩, 限運: { 目前大限: now, 下一大限: next, 小限, 太歲 } };
  }

  /** 送給後端 /tianji_v3 的命盤 JSON。十二宮依地支子→亥排，後端靠這個順序取對宮、三合。 */
  function chartJson(c, a) {
    const P = c.palaces, by = c.birthYear;
    const star = (s, i) => {
      const b = I.brightness(s.name, i);
      return s.name + (b ? `(${b})` : '') + (s.hua ? `生年化${s.hua}` : '') + (s.liuHua ? `流年化${s.liuHua}` : '');
    };
    const yrs = l => l && `${l.s}–${l.e} 歲（公元 ${by + l.s - 1}–${by + l.e - 1} 年），在${gong(P[l.i])}（${ZHI[l.i]}）`;
    const L = limits(c), k = a.限運.目前大限 ? L.findIndex(l => l.s === a.限運.目前大限.s) : -1;
    return {
      十二宮: P.map((p, i) => ({
        宮: p.name, 干支: p.gan + p.zhi, 大限: p.dayun,
        星: p.stars.map(s => star(s, i)).join('、') || '無主星（借對宮）',
        標: [p.isMing && '命宮', p.isShen && '身宮', i === (a.限運.目前大限 || {}).i && '目前大限', i === a.限運.小限 && '小限', i === a.限運.太歲 && '流年'].filter(Boolean).join('、') || undefined
      })),
      限運: {
        上一大限: k > 0 ? yrs(L[k - 1]) : '無', 目前大限: yrs(a.限運.目前大限) || '未起運', 下一大限: yrs(a.限運.下一大限) || '無',
        流年: `${c.year} 年，太歲在${gong(P[a.限運.太歲])}（${ZHI[a.限運.太歲]}），小限在${gong(P[a.限運.小限])}（${ZHI[a.限運.小限]}）`
      },
      程式判定: { 格局: a.格局, 四化引動: a.四化引動, 沖破: a.沖破, 大限起伏: a.大限起伏 }
    };
  }

  return { analyze, chartJson, xiaoXian };
});
