/* 年度預警（2026-12-28）：把排盤時算好的 alertFlags（流年化忌、流月化忌）寫成白話。
   不呼叫模型、不扣題。畫面上那一塊和 PDF 用同一個 build() 的結果，文字一字不差。
   每一條先講應在什麼人、什麼事、可以先做什麼；星曜、宮位、賦文編號放在 note（小字）。
   語氣是提醒：不寫災禍、不下診斷。
   測試：node engine/test-yujing.js */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ZiweiYujing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // 宮 → [應在誰, 什麼事, 可以先做的]
  const PAL = {
    命宮: ['您自己', '整體的處境和大決定', '大決定先緩一緩，多聽一個信得過的人的意見'],
    疾厄: ['您自己的身體', '作息、體力和出入平安', '作息顧好，該做的健康檢查照常去做；開車、爬高、運動多小心'],
    財帛: ['您自己的錢', '錢的進出、借貸和投資', '大筆支出和借錢給人先緩一下，合約看清楚再簽'],
    父母: ['父母、長輩或上司', '和長輩、上司的相處，以及長輩的身體', '多回家走走、多問候；跟上司講話留點餘地'],
    夫妻: ['配偶', '和另一半的相處與溝通', '有話好好說，重要的事兩人商量好再決定'],
    子女: ['子女或晚輩', '子女、晚輩的事', '多陪伴、多聽他們說，少用命令的口氣'],
    兄弟: ['兄弟姊妹或合夥人', '手足、合夥之間的往來', '合夥、借貸的事先講清楚、寫下來'],
    遷移: ['出門在外', '外出、遠行和搬動', '出遠門多留點時間，交通安全多注意'],
    交友: ['朋友、同事或部屬', '人際往來', '別替人作保，少借錢給人'],
    官祿: ['工作', '職務和事業上的安排', '交辦的事寫清楚；換工作先別急著決定'],
    田宅: ['家裡、房子', '家宅和不動產', '買賣房子、裝修多比較幾家；家裡水電門窗檢查一下'],
    福德: ['自己的心情', '心情、睡眠和休閒', '睡眠顧好，心煩的時候找人聊聊'],
  };
  // 夫妻宮：只有選「已婚」才寫另一半；未婚、離婚、喪偶、沒填都不預設他有對象
  const FUQI = ['感情方面', '和在意的人相處', '有話好好說；感情的事慢慢來，不急著做決定'];
  const pal = (n, marital) => (n === '夫妻' && marital !== 'married' && FUQI) || PAL[n] || ['該宮所繫的人', '該宮所繫的事', '遇事放慢、先商量再決定'];
  const gong = n => (/宮$/.test(n) ? n : n + '宮');   // 「命宮」本身就有宮字
  const where = f => (f.沖 ? `在${gong(f.宮)}，沖本命${gong(f.對宮)}` : `入本命${gong(f.宮)}`);
  const note = (kind, f) => [`${kind}化忌（${f.星}）${where(f)}`, f.星事 && `${f.星}化忌主${f.星事}`, (f.因 || []).join('；'), f.星據].filter(Boolean).join('｜').replace('，性命攸關', '').replace('、血光', '');   // 這兩個詞留給提示詞，不給人看

  /* chart：calculateChart 的結果；now：{ y 農曆年, m 農曆月 }（問的當下）；marital：婚姻欄選的值。
     回傳 { title, lines: [{ text, note, past }], next }。next＞0：今年標出的月份都過了，可以看那一年 */
  function build(chart, now, marital) {
    const year = chart.liunian.year, flags = chart.alertFlags || [];
    const past = m => year < now.y || (year === now.y && m < now.m);     // 這個月還沒過完不算已過
    const lines = flags.filter(f => f.type !== 'month' && f.主).map(f => {
      const [who, what, todo] = pal(f.主, marital);
      return { text: `**全年**　應在**${who}**：${what}要多留心。可以先做的：${todo}。`, note: note('流年', f), past: false };
    });
    if (!lines.length) lines.push({ text: `**全年**　這一年沒有特別重的年度警訊。`, note: '', past: false });
    const months = flags.filter(f => f.type === 'month' && f.月).map(f => {
      const [who, what, todo] = pal(f.主, marital), gone = past(f.月);
      return { m: f.月, past: gone, note: note('流月', f),
        text: gone ? `**農曆 ${f.月} 月**（已過）　應在${who}：${what}。`
                   : `**農曆 ${f.月} 月**${f.level === '重' ? '（較要緊）' : ''}　應在**${who}**：${what}要多留心。可以先做的：${todo}。` };
    }).sort((a, b) => a.past - b.past || a.m - b.m);
    return { title: `${year} 年度預警`, lines: [...lines, ...months.map(({ m, ...l }) => l)],
             next: months.length && months.every(l => l.past) ? year + 1 : 0 };
  }

  return { build };
});
