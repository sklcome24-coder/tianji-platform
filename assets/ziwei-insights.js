/* 由技能包 assets/ziwei-insights.js 產生（scripts/make_platform_insights.py），勿手改。講座原句在後端 prompts/zwi_q*.txt。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();else root.ZiweiInsights = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const ZHI = '子丑寅卯辰巳午未申酉戌亥';
  const GAN = '甲乙丙丁戊己庚辛壬癸';
  const m12 = n => (n % 12 + 12) % 12;
  const asc = (a, b) => a - b;
  const LEVELS = ['廟', '旺', '得地', '利益', '平和', '不得地', '落陷'];
  const BRIGHT = [['機府月相梁破祿', '武同貪巨殺', '昌曲', '', '紫廉', '', '日羊火鈴'], ['紫武府月貪相殺昌曲羊陀', '梁破', '火鈴', '廉', '', '日同巨', '機'], ['廉府巨相梁殺祿火鈴', '紫日月', '機武破', '同', '貪曲', '', '昌陀'], ['日巨梁祿', '紫機殺曲', '府', '武貪昌火鈴', '同廉', '', '月相破羊'], ['武府貪梁殺羊陀', '日破', '紫相昌曲', '機廉', '同', '', '月巨火鈴'], ['同昌曲祿', '紫日巨', '府相火鈴', '', '機武殺破', '', '廉月貪梁陀'], ['紫機相梁破祿火鈴', '日武府貪巨殺', '', '', '廉', '月', '同昌曲羊'], ['紫武府貪殺羊陀', '梁破曲', '日相', '廉昌火鈴', '', '同月巨', '機'], ['廉巨相殺祿', '紫同', '機日武府破昌曲', '月', '貪', '', '梁陀火鈴'], ['巨昌曲祿', '紫機府月殺', '梁火鈴', '武貪', '日同廉', '', '相破羊'], ['武府貪梁殺羊陀火鈴', '月破', '紫相', '機廉', '同', '日', '巨昌曲'], ['同月祿', '紫巨曲', '府相', '昌火鈴', '機武殺破', '', '日廉貪梁陀']];
  const ABBR = {
    紫微: '紫',
    天機: '機',
    太陽: '日',
    武曲: '武',
    天同: '同',
    廉貞: '廉',
    天府: '府',
    太陰: '月',
    貪狼: '貪',
    巨門: '巨',
    天相: '相',
    天梁: '梁',
    七殺: '殺',
    破軍: '破',
    文昌: '昌',
    文曲: '曲',
    祿存: '祿',
    擎羊: '羊',
    陀羅: '陀',
    火星: '火',
    鈴星: '鈴'
  };
  function brightness(star, zhi) {
    const k = ABBR[star] ? BRIGHT[m12(zhi)].findIndex(c => c.includes(ABBR[star])) : -1;
    return k < 0 ? null : LEVELS[k];
  }
  const dim = (star, zhi) => ['落陷', '不得地'].includes(brightness(star, zhi));
  const MAJOR = ['紫微', '天機', '太陽', '武曲', '天同', '廉貞', '天府', '太陰', '貪狼', '巨門', '天相', '天梁', '七殺', '破軍'];
  const SHA = ['擎羊', '陀羅', '火星', '鈴星', '地空', '地劫'];
  const GOOD = ['左輔', '右弼', '天魁', '天鉞', '文昌', '文曲', '祿存'];
  const JI_OF_GAN = ['太陽', '太陰', '廉貞', '巨門', '天機', '文曲', '天同', '文昌', '武曲', '貪狼'];
  const FANG = ['正北', '東北', '東北', '正東', '東南', '東南', '正南', '西南', '西南', '正西', '西北', '西北'];
  const XIAO = '鼠牛虎兔龍蛇馬羊猴雞狗豬';
  const WHO = {
    命宮: '自身（貴氣隨身）',
    兄弟: '兄弟姊妹、合夥人',
    夫妻: '配偶或對象',
    子女: '子女、晚輩、學生',
    財帛: '錢財往來的人、客戶',
    疾厄: '身體有恙時照應你的人',
    遷移: '出外、在外地遇到的人',
    交友: '朋友、同事、部屬',
    官祿: '上司、職場上的人',
    田宅: '家族、鄰里',
    福德: '志趣相投、精神上相契的人',
    父母: '父母、長輩、上司'
  };
  const FUMU = {
    紫微: '紫微無克，天府同亦無刑，加羊陀火鈴空劫亦克，天相同無刑，貪狼同無殺加亦無刑，破軍同早克。',
    天機: '天機廟旺無刑，陷地逢羊陀火鈴空劫，二姓寄居，重拜父母，或過房入贅，太陰同免刑，天梁同無刑，俱要無殺，加有殺，加也不免刑傷，巨門早刑。',
    太陽: '太陽入廟無克，陷地克父，加羊陀火鈴空劫克父母早，太陰同看無，羊陀湊父母全遲刑，巨門同加四殺空劫早克，天梁同無刑。',
    武曲: '武曲克早，退祖業不刑，貪狼同刑剋，七殺同有刑，天相同加羊陀火鈴空劫刑傷。',
    天同: '天同獨守廟旺無刑，加四殺重拜父母，巨門同欠和太陰同父母雙全，天梁同無刑或退祖業，加羊陀火鈴空劫父母不全。',
    廉貞: '廉貞難為父母，祖重拜，貪狼同早刑，七殺孤克，天府同免刑，破軍同早刑，加羊陀火鈴空劫，父母不周全。',
    天府: '天府父母雙全，紫微同亦無刑，廉貞武曲同，在廟旺無刑，加羊陀火鈴空劫主傷。',
    太陰: '太陰入廟無克，加羊陀火鈴克母，不然過房棄祖，太陽同無四殺父母雙全，天機同無刑天同同極美。',
    貪狼: '貪狼狼陷地早棄祖，重拜過房，入贅，廉貞同早刑主孤單，紫微同無殺加雙全。',
    巨門: '巨門陷地傷克棄祖過房，太陽同少和，天機同重，拜天同同或退祖無刑，加羊陀火鈴空劫父母不周全。',
    天相: '天相廟旺無刑，紫微同無刑剋，廉貞同亦刑，加羊陀火鈴空劫早刑。',
    天梁: '天梁陷地，加羊陀火鈴孤克，棄祖入贅，更名寄人，保養免刑，天同同加四殺有刑，無殺無刑，天機同無刑，太陽同克遲，加四殺空劫亦克早。',
    七殺: '七殺克早離祖，六親骨肉孤獨，武曲同亦刑，廉貞同刑早，紫微同加吉星無刑，加羊陀火鈴空劫，父母不周全。',
    破軍: '破軍克早離祖，更名寄養免刑，武曲同克早，廉貞同亦早克，紫微同無刑。',
    文昌: '文昌加吉星入廟無刑，加羊陀火鈴有刑，或退祖二姓延生。',
    文曲: '文曲獨守入廟無刑，加羊陀火鈴空劫父母俱不周全。',
    左輔: '左輔獨守無刑，廉貞同早刑，加文昌相生無刑，加羊陀火鈴刑傷，退祖二姓延生。',
    右弼: '右弼獨守無刑，加吉星得父母庇廕，見羊陀火鈴湊，離祖二姓安居。',
    祿存: '祿存無克，加空劫羊陀火鈴，早年有破父財，且刑傷中不自成家計。',
    擎羊: '擎羊刑剋早會日月重重退祖，加吉星眾免刑。',
    陀羅: '陀羅幼年刑傷，會日月重重退祖，二姓安居，加吉星入贅過房，或重拜二姓延生。',
    火星: '火星獨守孤克，二姓延生，加吉星平和。',
    鈴星: '鈴星刑剋孤單，二姓安居，重拜父母，入贅過房。',
    魁鉞: '魁鉞主父母榮貴同吉星雙全。'
  };
  const FUQI = {
    紫微: '紫微晚聘諧老性剛，天府同諧老，天相同年少，破軍同刑剋，加羊陀火鈴亦刑，貪狼同有吉星免刑。',
    天機: '天機宜年少剛強之，妻可配夫宜長，加羊陀火鈴主生離，晚娶吉，天梁同宜年長，太陰同內助美容。',
    太陽: '太陽廟旺遲娶吉，早娶克，因妻得貴，與天梁同加左右招賢明之妻，太陰同內助，巨門同無羊陀火鈴空劫不克，有此四殺，反空劫定克，遇耗非禮成婚。',
    武曲: '武曲背克宜遲娶，同年夫婦也相當，加吉星因妻得財，凶娶因妻去產，貪狼同招遲無刑七殺同克二三妻，加羊陀火鈴空劫更克。',
    天同: '天同遲娶諧老，夫宜長妻宜少，加四殺欠和生離，巨門同加四殺亦克，太陰同助美容，天梁同極美夫婦。',
    廉貞: '廉貞三度作新郎，即貪狼同愈克七殺同亦刑，且欠和加，羊陀火鈴主生離，府諧老性剛者無克。',
    天府: '天府相生寵愛夫主貴，見羊陀火鈴空劫遲娶免刑，晚娶得諧老。',
    太陰: '太陰入廟男女皆貴美夫婦，加昌曲極美，加羊陀火鈴空劫耗忌，不克主生離，太陽同諧老，夫同同內助，天機同美好宜少年。',
    貪狼: '貪狼男女不得美，三次作新郎，入廟宜遲娶，廉貞同主克，加羊陀火鈴主生離，紫微同年長方可對。',
    巨門: '巨門宜年長定克欠和，太陽同無四殺加諧老，天機同內助美貌，天同同性聰之妻並頭，加羊陀火鈴空劫定克二妻或主生離。',
    天相: '天相貌美賢淑夫宜年長，親上成親，紫微同諧老，武曲少和，廉貞同入廟免刑，加羊陀火鈴空劫刑剋。',
    天梁: '天梁妻宜大美容，天同同和氣，天機招美淑，加羊陀火鈴空劫朵不和順。',
    七殺: '七殺早克，武曲同亦克，或遲娶免刑，廉貞主生離，加羊陀火鈴空劫克三妻。',
    破軍: '破軍男女俱克別聚主生離，武曲同克三，廉貞亦克且欠和，紫微同宜年長之妻。',
    文昌: '文昌妻少內助聰明，天機太陰同主美容，不宜陷地，加羊陀火鈴空劫深忌。',
    文曲: '文曲相生會太陰諸吉星諧老，同昌曲妻妾多，加羊陀火鈴空劫忌星有克。',
    祿存: '祿存相生無克，妻宜年少並頭遲娶者，加羊陀火鈴空劫見截路空亡孤單。',
    輔弼: '左輔右弼諧老，加羊陀火鈴空劫貪廉同，宜年長剛強之妻。',
    羊陀: '羊陀入廟加吉星，遲娶免刑或久和，陷地早克，加日月巨機火鈴武殺，主生離。',
    火鈴: '火星鈴星入廟加吉無刑，陷地刑剋。',
    魁鉞: '天魁天鉞多主夫婦美麗，坐妻宮必主得妻財，加吉星同主貴美夫婦。'
  };
  const FUQI_KEY = {
    左輔: '輔弼',
    右弼: '輔弼',
    擎羊: '羊陀',
    陀羅: '羊陀',
    火星: '火鈴',
    鈴星: '火鈴',
    天魁: '魁鉞',
    天鉞: '魁鉞'
  };
  const S4 = ['擎羊', '陀羅', '火星', '鈴星'],
    SK = [...S4, '地空', '地劫'];
  const RIM = ['太陽', '太陰', '巨門', '天機', '火星', '鈴星', '武曲', '七殺'];
  const LI = [['天機', S4, '生離', '「天機…加羊陀火鈴主生離」（卷二〈三妻妾〉）'], ['天同', S4, '生離', '「天同遲娶諧老…加四殺欠和生離」（卷二〈三妻妾〉）'], ['廉貞', S4, '生離', '「廉貞三度作新郎…羊陀火鈴主生離」（卷二〈三妻妾〉）'], ['太陰', SK, '生離', '「太陰入廟男女皆貴美夫婦…加羊陀火鈴空劫耗忌，不克主生離」（卷二〈三妻妾〉）'], ['貪狼', S4, '生離', '「貪狼男女不得美…加羊陀火鈴主生離」（卷二〈三妻妾〉）'], ['巨門', SK, '未分', '「巨門宜年長定克欠和…加羊陀火鈴空劫定克二妻或主生離」（卷二〈三妻妾〉）'], ['破軍', [], '生離', '「破軍男女俱克別聚主生離」（卷二〈三妻妾〉）'], ['擎羊', RIM, '生離', '「羊陀入廟加吉星…加日月巨機火鈴武殺，主生離」（卷二〈三妻妾〉）'], ['陀羅', RIM, '生離', '「羊陀入廟加吉星…加日月巨機火鈴武殺，主生離」（卷二〈三妻妾〉）']];
  function analyze(c) {
    const P = c.palaces,
      by = +c.birthYear;
    const now = +c.nowYear || new Date().getFullYear();
    const at = n => P.findIndex(p => p.stars.some(s => s.name === n));
    const pal = n => P.findIndex(p => p.name === n);
    const gn = i => P[i].name.replace(/宮$/, '') + '宮';
    const pick = (i, list) => P[i].stars.filter(s => list.includes(s.name)).map(s => s.name);
    const sfsz = i => [i, m12(i + 4), m12(i + 8), m12(i + 6)];
    const ming = P.findIndex(p => p.isMing);
    const yr = a => by + a - 1;
    const tai = a => m12(yr(a) - 4);
    const ma = at('天馬'),
      x0 = ma >= 0 ? m12(ma - 4) : [10, 7, 4, 1][m12(by - 4) % 4];
    const xiao = a => m12(x0 + (c.gender === 'M' ? a - 1 : 1 - a));
    const nowAge = now - by + 1;
    const limits = P.map((p, i) => {
      const m = /(\d+)\s*-\s*(\d+)/.exec(p.dayun || '');
      return m && {
        i,
        s: +m[1],
        e: +m[2]
      };
    }).filter(Boolean).sort((x, y) => x.s - y.s);
    const limitOf = a => limits.find(l => a >= l.s && a <= l.e) || null;
    const ages = (a, b) => a === b ? `${a} 歲（${yr(a)} 年）` : `${a}–${b} 歲（${yr(a)}–${yr(b)} 年）`;
    const noLuck = i => {
      const two = [i, m12(i + 6)];
      const good = two.some(k => P[k].stars.some(s => GOOD.includes(s.name) || s.hua && s.hua !== '忌'));
      const bad = two.reduce((n, k) => n + P[k].stars.filter(s => SHA.includes(s.name) || s.hua === '忌').length, 0);
      let k = i,
        mains = pick(i, MAJOR);
      if (!mains.length) {
        k = m12(i + 6);
        mains = pick(k, MAJOR);
      }
      return !good && (bad >= 2 || bad >= 1 && mains.every(s => dim(s, k)));
    };
    const REL = [{
      誰: '父',
      星: '太陽',
      宮: '父母',
      據: '「凡看父母以太陽星為父，太陰星為母」（卷二〈十二父母〉）'
    }, {
      誰: '母',
      星: '太陰',
      宮: '父母',
      據: '「男女得之，皆為母星，又作妻宿」（問-209）'
    }, c.gender === 'M' ? {
      誰: '妻',
      星: '太陰',
      宮: '夫妻',
      據: '「男女得之，皆為母星，又作妻宿」（問-209）'
    } : {
      誰: '夫',
      星: '太陽',
      宮: '夫妻',
      據: '「男作父星，女為夫主」（問-73）；師承「{{PROMPT:zwi_q01}}」（紀-15-03）'
    }];
    const HARSH = ['武曲', '七殺', '破軍', '廉貞'],
      HARSH_DIM = ['巨門', '天機', '天梁', '貪狼'];
    const palSign = (r, R) => {
      const jiR = P[R].stars.filter(s => s.hua === '忌').map(s => s.name);
      if (jiR.length) return `${r.宮}宮見${jiR.join('、')}生年化忌（紀-15-02、紀-15-06）`;
      if (r.宮 !== '父母') return null;
      const sha = pick(R, SHA);
      if (!sha.length) return null;
      const harsh = pick(R, MAJOR).filter(n => HARSH.includes(n) || HARSH_DIM.includes(n) && dim(n, R));
      if (harsh.length) return `父母宮${harsh.join('、')}主刑剋，又見${sha.join('、')}：「先有本宮某星主刑剋，又加惡殺的以刑剋斷之」（卷二〈十二父母〉）`;
      const four = sha.filter(n => n !== '地空' && n !== '地劫');
      const good = P[R].stars.some(s => GOOD.includes(s.name) || s.hua && s.hua !== '忌');
      return four.length && !good ? `父母宮見${four.join('、')}而無吉星：「${FUMU[four[0]]}」（卷二〈十二父母〉）` : null;
    };
    const events = (r, z0, R, tracks, lo, hi, ji, moonInFumu) => {
      const ev = [];
      tracks.forEach(({
        z,
        名
      }) => {
        const opp = m12(z + 6),
          sitOn = L => L && (L.i === z || L.i === opp);
        limits.filter(sitOn).forEach(L => {
          if (L === limits[0] || L.s - 1 > hi || L.s < lo) return;
          ev.push({
            a: Math.max(lo, L.s - 1),
            b: L.s,
            L,
            w: L.i === opp ? 4 : 3,
            why: [`入大限 ${L.s}–${L.e}，該限${L.i === z ? '坐' : '對沖'}${名}，交限前後最應（紀-15-04、紀-15-05）`]
          });
        });
        for (let a = lo; a <= hi; a++) {
          const x = xiao(a);
          if (x !== z && x !== opp) continue;
          const L = limitOf(a),
            e = {
              a,
              b: a,
              L,
              w: x === opp ? 3 : 2,
              why: [`小流年${x === opp ? '對沖' : '逢'}${名}（紀-15-05）`]
            };
          if (sitOn(L)) {
            e.w += 3;
            e.why.push(`又在大限 ${L.s}–${L.e} 之內，大小二限逢（紀-12-01、紀-14-04）`);
          }
          ev.push(e);
        }
      });
      if (moonInFumu) for (let a = lo; a <= hi; a++) if (m12(tai(a) + 8) === R) ev.push({
        a,
        b: a,
        L: limitOf(a),
        w: 3,
        why: ['流年白虎臨父母宮（問-212）']
      });
      ev.forEach(e => {
        const L = e.L;
        if (L && sfsz(L.i).includes(R)) {
          e.w += 2;
          e.why.push(`大限三方四正會${r.宮}宮——應在此人（紀-15-07）`);
        }
        const nx = L && limits.find(l => l.s === L.e + 1);
        if (nx && noLuck(nx.i)) {
          e.w += 2;
          e.why.push(`下一大限 ${nx.s}–${nx.e} 無吉有煞（無大運之象），事在前十年（紀-08-01）`);
        }
        const a = e.b,
          t = tai(a),
          g = ((yr(a) - 4) % 10 + 10) % 10;
        if (JI_OF_GAN[g] === r.星) {
          e.w += 2;
          e.why.push(`${yr(a)} 年${GAN[g]}干，${r.星}化忌`);
        }
        if (moonInFumu && t === R) {
          e.w += 2;
          e.why.push('太歲臨父母宮，太陰失輝（問-212）');
        }
        if (m12(t + 2) === R || m12(t - 2) === R) {
          e.w += 1;
          e.why.push(`流年${m12(t + 2) === R ? '喪門' : '弔客'}臨${r.宮}宮（髓-82）`);
        }
        if (r.星 === '太陽' && r.宮 === '父母' && L && sfsz(L.i).includes(z0) && (sfsz(L.i).some(k => P[k].stars.some(s => s.name === '鈴星' || s.name === '擎羊')) || ji)) {
          e.w += 2;
          e.why.push('大限會太陽又見鈴、羊或忌：「與鈴刑忌集限，目下有憂，或生剋父母」（問-85）');
        }
        if (ji) {
          e.w += 1;
          e.why.push(`${r.星}生年化忌`);
        }
      });
      return ev;
    };
    const windows = ev => {
      const keep = [];
      ev.slice().sort((x, y) => y.w - x.w || x.a - y.a).forEach(e => {
        const k = keep.find(x => e.a <= x.b && e.b >= x.a);
        if (k) {
          k.a = Math.min(k.a, e.a);
          k.b = Math.max(k.b, e.b);
          e.why.forEach(w => k.why.includes(w) || k.why.push(w));
        } else if (e.w >= 7 && keep.length < 3) keep.push({
          a: e.a,
          b: e.b,
          w: e.w,
          why: e.why.slice()
        });
      });
      return keep.sort((x, y) => x.a - y.a).map(k => ({
        歲: ages(k.a, k.b),
        起: k.a,
        迄: k.b,
        已過: yr(k.b) < now,
        分: k.w,
        據: k.why.join('；')
      }));
    };
    const rel = REL.map(r => {
      const z = at(r.星),
        R = pal(r.宮);
      const ji = P[z].stars.some(s => s.name === r.星 && s.hua === '忌');
      const o = {
        誰: r.誰,
        星: r.星,
        位: `${gn(z)}（${ZHI[z]}，${brightness(r.星, z)}）`,
        失輝: dim(r.星, z),
        生年忌: ji,
        宮象: palSign(r, R),
        據: r.據,
        應期: []
      };
      const tracks = [];
      if (o.失輝 || ji) tracks.push({
        z,
        名: r.星
      });
      if (o.宮象 && R !== z && R !== m12(z + 6)) tracks.push({
        z: R,
        名: `${r.宮}宮`
      });
      if (!tracks.length) return o;
      const [lo, hi] = r.宮 === '夫妻' ? [18, 90] : [1, 70];
      o.應期 = windows(events(r, z, R, tracks, lo, hi, ji, r.誰 === '母' && z === R && o.失輝));
      return o;
    });
    const sun = at('太陽'),
      moon = at('太陰'),
      sD = dim('太陽', sun),
      mD = dim('太陰', moon);
    const tz = c.timeZhiIdx,
      day = tz >= 3 && tz <= 8;
    let 先後 = '日月皆有輝，原文不判父母先後';
    if (sD !== mD) 先後 = `${sD ? '太陽' : '太陰'}失輝——主先克${sD ? '父' : '母'}：「太陽在陷宮主先克父，太陰星在陷宮主先克母」（卷二〈十二父母〉）`;else if (sD && (tz === 2 || tz === 9)) 先後 = '日月俱失輝，而生於寅、酉日夜交界之時——父母先後未可斷';else if (sD) 先後 = `日月俱失輝，${day ? '日生，主父存（母先）' : '夜生，主母在（父先）'}：「如二星具在陷地，只以人之本生時，日生者主父存，夜生者主母在」（卷二〈十二父母〉）`;
    const R0 = pal('父母');
    const 父母宮 = [...new Set(P[R0].stars.map(s => s.name === '天魁' || s.name === '天鉞' ? '魁鉞' : s.name))].filter(n => FUMU[n]).map(n => `「${FUMU[n]}」`);
    const 六親 = {
      先後,
      父母宮: {
        宮: `（${ZHI[R0]}）`,
        條文: 父母宮,
        空宮: !pick(R0, MAJOR).length,
        化忌: P[R0].stars.filter(s => s.hua === '忌').map(s => s.name)
      },
      夫妻宮化忌: P[pal('夫妻')].stars.filter(s => s.hua === '忌').map(s => s.name),
      各人: rel
    };
    const F = pal('夫妻'),
      FD = pal('福德'),
      sunZ = at('太陽');
    const fs = P[F].stars.map(s => s.name),
      jiIn = i => P[i].stars.some(s => s.hua === '忌');
    const both = (i, a, b) => pick(i, [a, b]).length === 2;
    const lab = i => P[i].stars.map(s => s.name + (s.hua ? '化' + s.hua : '')).join('、') || '無星';
    const 象 = [],
      add = (源, 傾向, 句) => 象.push({
        源,
        傾向,
        句
      });
    if (both(F, '廉貞', '破軍')) add('師承', '死別', '夫妻宮廉貞破軍：「{{PROMPT:zwi_q02}}」（紀-11-03）');
    if (both(F, '廉貞', '貪狼')) add('師承', '未分', '夫妻宮廉貞貪狼：「{{PROMPT:zwi_q03}}」（紀-11-04）');
    [F, FD].filter(i => P[i].stars.length === 1 && ['左輔', '右弼'].includes(P[i].stars[0].name)).forEach(i => add('師承', '生離', `${gn(i)}只有${P[i].stars[0].name}一顆（孤星獨守）：「{{PROMPT:zwi_q04}}」（紀-07-02）、「{{PROMPT:zwi_q05}}」（紀-11-05）` + (i === FD ? '；在福德宮：「{{PROMPT:zwi_q06}}」（紀-07-02）' : '')));
    const fdBad = [jiIn(FD) && '生年化忌', both(FD, '廉貞', '破軍') && '廉貞破軍', both(FD, '廉貞', '貪狼') && '廉貞貪狼'].filter(Boolean);
    if (fdBad.length) add('師承', '未分', `福德宮見${fdBad.join('、')}：「{{PROMPT:zwi_q07}}」（紀-08-04）`);
    if (fs.includes('天同') && jiIn(FD)) add('師承', '死別', '夫妻宮有天同（人和）而福德宮化忌：「{{PROMPT:zwi_q08}}」（紀-08-05）');
    if (c.gender === 'F' && both(FD, '廉貞', '破軍')) {
      const b = brightness('太陽', sunZ),
        t = ['廟', '旺'].includes(b) ? '死別' : dim('太陽', sunZ) ? '生離' : '未分';
      add('師承', t, `女命福德宮廉破，太陽在${ZHI[sunZ]}${b}：「{{PROMPT:zwi_q09}}」（紀-09-02）；` + `「{{PROMPT:zwi_q10}}」（紀-09-02）${t === '未分' ? '——原文只講旺與陷，這裡兩者皆非，不判' : ''}`);
    }
    if (c.gender === 'F' && sunZ === F && dim('太陽', F)) add('師承', '聚少散多', '女命太陽失輝坐夫妻宮：「{{PROMPT:zwi_q11}}」（紀-06-02）');
    if (c.gender === 'M' && P[at('太陰')].stars.some(s => s.name === '太陰' && s.hua === '忌')) add('師承', '未分', '男命太陰生年化忌：「{{PROMPT:zwi_q12}}」（紀-11-07）；' + '同類之例「{{PROMPT:zwi_q13}}」（紀-12-01），再娶「{{PROMPT:zwi_q14}}」（紀-12-01）——離與死都見過，不分');
    LI.forEach(([s, need, t, q]) => {
      if (!fs.includes(s)) return;
      const hit = need.filter(n => n !== s && fs.includes(n)),
        ji = s === '太陰' && jiIn(F);
      if (need.length && !hit.length && !ji) return;
      add('卷二', t, `夫妻宮${s}${hit.length ? '見' + hit.join('、') : ''}${ji ? '又見化忌' : ''}：${q}`);
    });
    const lean = l => {
      const d = l.some(x => x.傾向 === '死別'),
        s = l.some(x => x.傾向 === '生離' || x.傾向 === '聚少散多');
      return d && s ? '兩象並見' : d ? '偏死別' : s ? '偏生離' : '';
    };
    const t1 = lean(象.filter(x => x.源 === '師承')),
      t2 = lean(象);
    const 夫妻 = {
      宮: `${gn(F)}（${ZHI[F]}）：${lab(F)}`,
      福德: `福德宮（${ZHI[FD]}）：${lab(FD)}`,
      男命: c.gender === 'M',
      條文: [...new Set(fs.map(n => FUQI_KEY[n] || n))].filter(k => FUQI[k]).map(k => `「${FUQI[k]}」`),
      象,
      傾向: t1 ? `${t1}（依師承）` : t2 ? `${t2}（師承未分方向，依卷二〈三妻妾〉）` : 象.length ? '有生離或死別之象，未分' : '盤上未見生離死別之象',
      太陽失輝: c.gender === 'F' && dim('太陽', sunZ),
      逢忌限: limits.filter(l => l.s <= 50 && l.e >= Math.max(18, nowAge) && (jiIn(l.i) || jiIn(m12(l.i + 6)))).map(l => `${l.s}–${l.e} 歲（${yr(l.s)}–${yr(l.e)} 年）`)
    };
    const sp = REL[2],
      sz = at(sp.星);
    const tr = [{
      z: sz,
      名: sp.星
    }];
    if (F !== sz && F !== m12(sz + 6)) tr.push({
      z: F,
      名: '夫妻宮'
    });
    const dEv = events(sp, sz, F, tr, 18, nowAge, P[sz].stars.some(s => s.name === sp.星 && s.hua === '忌'), false).map(e => ({
      ...e,
      b: Math.min(e.b, nowAge)
    }));
    const 逐年 = {};
    dEv.forEach(e => {
      for (let a = e.a; a <= e.b; a++) if (!逐年[yr(a)] || 逐年[yr(a)].分 < e.w) 逐年[yr(a)] = {
        歲: a,
        分: e.w,
        據: e.why.join('；')
      };
    });
    夫妻.定盤 = {
      生年: by,
      起年: yr(18),
      迄年: now,
      候選: windows(dEv),
      逐年
    };
    const where = (n, i) => ({
      星: n,
      宮: gn(i),
      支: ZHI[i],
      方位: FANG[i],
      生肖: XIAO[i],
      人: WHO[P[i].name] || ''
    });
    const kui = at('天魁'),
      yue = at('天鉞'),
      same = (x, y) => x.slice().sort(asc).join() === y.slice().sort(asc).join();
    const 格 = [];
    if (same([kui, yue], [ming, m12(ming + 6)])) 格.push('坐貴向貴：「坐貴向貴 謂魁鉞在命迭相坐拱是也」（局-15）');else if (kui === ming || yue === ming) 格.push(`${kui === ming ? '天魁' : '天鉞'}坐命：「魁鉞斗中司科之星，入命坐貴向貴」（問-422）`);
    if (same([kui, yue], [m12(ming - 1), m12(ming + 1)])) 格.push('魁鉞夾命（夾貴）：「夾貴夾祿少人知」（髓-11）；師承「{{PROMPT:zwi_q15}}」（紀-04-01）');
    if (sfsz(ming).some(i => i === kui || i === yue)) 格.push('魁鉞照命：「若遇大難，必得貴人成就扶助」（問-425）');
    if (P[ming].stars.some(s => s.name === '祿存')) 格.push('祿存坐命，羊陀必夾命：師承「{{PROMPT:zwi_q16}}」（紀-04-02）——貴人之外，身邊的人要分辨');
    if (P[at('紫微')].name === '遷移') 格.push('紫微在遷移：師承「{{PROMPT:zwi_q17}}」（紀-05-01）');
    const ke = P.findIndex(p => p.stars.some(s => s.hua === '科'));
    const keStar = ke < 0 ? null : P[ke].stars.find(s => s.hua === '科').name;
    const kid = limits.find(l => P[l.i].name === '父母' && l.s <= 25);
    const occ = (i, n) => {
      const list = [];
      for (let a = 1; a <= 100; a++) if (xiao(a) === i) list.push(a);
      const past = list.filter(a => yr(a) < now).slice(-1),
        next = list.filter(a => yr(a) >= now).slice(0, 2);
      return [...past.map(a => `${yr(a)} 年（${a} 歲，${n}，已過）`), ...next.map(a => `${yr(a)} 年（${a} 歲，${n}）`)];
    };
    const 貴人 = {
      魁鉞: [where('天魁', kui), where('天鉞', yue)],
      格,
      化科: keStar ? {
        星: keStar,
        ...where(keStar, ke)
      } : null,
      輔弼: ['左輔', '右弼'].map(n => where(n, at(n))),
      流年: [...occ(kui, '天魁'), ...occ(yue, '天鉞')].sort(),
      大限: limits.filter(l => l.s <= 85 && sfsz(l.i).some(i => i === kui || i === yue)).map(l => `${l.s}–${l.e} 歲（${yr(l.s)}–${yr(l.e)} 年）${nowAge >= l.s && nowAge <= l.e ? '〔目前〕' : ''}`),
      早年: kid ? `${kid.s}–${kid.e} 歲大限行至父母宮：師承「{{PROMPT:zwi_q18}}」（紀-08-03）` : '',
      書桌: [...new Set([ke, kui, yue, at('文昌'), at('文曲')].filter(i => i >= 0).map(i => FANG[i]))]
    };
    return {
      nowYear: now,
      nowAge,
      六親,
      夫妻,
      貴人
    };
  }
  const relLines = x => {
    const head = `- ${x.誰}：${x.星}在${x.位}${x.生年忌 ? '，生年化忌' : ''}${x.宮象 ? `；${x.宮象}` : ''}。據${x.據}`;
    if (!x.應期.length) return [`${head}——${x.失輝 || x.生年忌 || x.宮象 ? '有刑剋之象，但算不出達門檻的應期' : '星有輝不帶忌、宮亦無刑剋之象：盤上無早克之象'}，不要硬湊年份。`];
    return [head, ...x.應期.map(q => `  · ${q.歲}${q.已過 ? '〔已過・定盤題〕' : '〔未來・只講宜留心〕'}分 ${q.分}：${q.據}`)];
  };
  const MARITAL = {
    married: '命主已婚：生離、死別之象只講「宜留心、宜經營」與化解，不講「會離婚」「會喪偶」。',
    divorced: '命主已離婚：生離已應。**不主動提、不猜、也不試問離婚是哪一年**；使用者自己講了年份，照他說的講，不評對不對得上盤、不拿來定盤。不推前配偶的生死。日後婚緣照下面的化解講。',
    widowed: '命主喪偶：死別已應，語氣要體恤。年份照上面【定盤：已知往事】那一段輕問或對照，不追問細節；**不用「死別」「生離死別」「刑剋」形容那段婚姻**，講「那段緣分」「經歷的傷痛」；日後婚緣照下面的化解講。',
    single: '命主未婚：講的是日後婚緣之象，不把配偶講成已存在；化解以「過忌再論婚嫁」與擇偶條件為主。'
  };
  function matchYear(r, y) {
    const D = r && r.夫妻 && r.夫妻.定盤;
    y = +y;
    if (!D || !(y > 0)) return null;
    if (y < D.起年 || y > D.迄年) return {
      年: y,
      結果: y > D.迄年 ? '未來' : '太早'
    };
    const s = k => (D.逐年[k] || {
        分: 0
      }).分,
      near = [y - 1, y + 1].filter(k => s(k) >= 7);
    return {
      年: y,
      歲: y - D.生年 + 1,
      分: s(y),
      結果: s(y) >= 7 ? '相符' : near.length ? '差一年' : '對不上',
      據: s(y) ? D.逐年[y].據 : '',
      鄰: near.map(k => ({
        年: k,
        據: D.逐年[k].據
      }))
    };
  }
  const hourScan = (at, y, mine) => ZHI.split('').map((z, k) => {
    const m = matchYear(at(k), y);
    return {
      時: z,
      本盤: k === mine,
      相符: !!m && m.結果 === '相符'
    };
  });
  function toPrompt(r, want) {
    const out = [],
      M = want.婚姻 || '',
      again = M === 'divorced' || M === 'widowed';
    if (M === 'widowed' && (want.定盤 || want.夫妻) && r.夫妻 && r.夫妻.定盤) {
      const D = r.夫妻.定盤,
        事 = '喪偶',
        m = matchYear(r, want.婚姻年);
      const sp = r.六親.各人.find(p => p.誰 === '妻' || p.誰 === '夫');
      const span = w => {
        const a = D.生年 + w.起 - 1,
          b = D.生年 + w.迄 - 1;
        return a === b ? `${a}` : `${a}–${b}`;
      };
      out.push('【定盤：已知往事——命主喪偶，拿那一年對盤（程式算出，直接引用）】', `- 配偶之事應在哪一年，看${sp.誰}星${sp.星}在${sp.位}與夫妻宮兩條線，算法同六親應期（紀-15-04、紀-15-05、紀-15-07、紀-08-01）。` + '事已發生，拿來定盤比問「某年有沒有事」準。分數只給你排先後，不要對使用者講分數。');
      if (!m) {
        const top = D.候選.slice().sort((x, y) => y.分 - x.分).slice(0, 1).map(span);
        if (want.追問) out.push('- 使用者還沒填年份，這一則不再追問。若他在回答裡講了年份，請他填進回覆框的「那一年」格，系統才能逐年對盤——不要自己判斷對不對得上。');else if (!top.length) out.push(`- 盤上 18 歲至今沒有達門檻的年份：提問段只問「是哪一年的事？」，不要自己挑年份試問。`);else out.push(`- 使用者還沒說是哪一年。回答最後的提問段，定盤就試問這一件（第二步的驗證年份這一則先不問）：` + `輕問一句「冒昧請教，是不是 ${top[0]} 年前後的事？」——不問細節、不問原因。` + '寫成問句，不寫成「盤上算出您某年' + 事 + '」。回覆框會開「那一年（西元）」一格讓他填。');
      } else if (m.結果 === '未來' || m.結果 === '太早') {
        out.push(`- 使用者填的${事}年份是 ${m.年} 年——` + (m.結果 === '未來' ? '還沒到，不是已發生的事，多半填錯了，請他確認。' : `早於 18 歲（${D.起年} 年以前），本系統不推那麼早的配偶之應，不拿來定盤。`));
      } else {
        const S = want.時辰對照 && want.時辰對照.length === 12 ? want.時辰對照 : null,
          me = S ? S.findIndex(x => x.本盤) : -1;
        const adj = k => me >= 0 && (k === m12(me + 1) || k === m12(me - 1));
        const near = S ? S.filter((x, k) => x.相符 && !x.本盤 && adj(k)).map(x => x.時 + '時') : [];
        const far = S ? S.filter((x, k) => x.相符 && !x.本盤 && !adj(k)).map(x => x.時 + '時') : [];
        out.push(`- 使用者說${事}是 ${m.年} 年（虛歲 ${m.歲}）。` + {
          相符: `程式對盤：對得上——${m.據}。回答開頭照這句講：「您說的 ${m.年} 年，盤上配偶之事正應在那一年，這是此盤時辰的一件佐證。」接著照常回答；` + '全篇只稱「佐證」，不要寫成時辰已經確定或確立（不說「時辰確定無誤」「確立了時辰」「完全吻合」「必定」）——一件事是佐證不是定論，第二步可再對一件。',
          差一年: `程式對盤：差一年——那一年本身未達門檻，${m.鄰.map(x => `${x.年} 年有應（${x.據}）`).join('；')}。` + `回答開頭照這句講：「您說的 ${m.年} 年，與盤上配偶之事應的 ${m.鄰.map(x => x.年).join('、')} 年差一年。」` + (m.鄰.some(x => x.年 === m.年 - 1) ? '流年以農曆年算，事若在國曆年初、農曆過年前，要算前一年——提問段問一句「是不是在年初、過年前？」，對上了就算相符。' : '算接近、不算相符；照第二步再對一件事。'),
          對不上: `程式對盤：對不上——盤上那一年配偶之事沒有應${m.據 ? `（只有：${m.據}，未達兩重依據）` : ''}。` + `回答開頭照這句講：「您說的 ${m.年} 年，在這張盤上對不上，此盤尚未經往事確認。」` + '一件事不足以斷定時辰有誤，照第二步改問上一個大限，兩件都對不上才說時辰可能不對。'
        }[m.結果]);
        if (S) out.push('- 同一天十二個時辰各排一盤，對這一年：' + (m.結果 === '相符' ? near.length ? `相鄰的${near.join('、')}也對得上——出生時間若靠近時辰交界，這件事分不出時辰，宜再對一件事。` : '相鄰時辰都對不上——這件事對本盤時辰是有力的佐證。' : near.length ? `相鄰的${near.join('、')}對得上。提問段補一句：「您的出生時間若其實是${near.join('或')}，那一年就對得上——方便的話查一下出生證明或問家中長輩。」只是一件事，不可就此說時辰錯了。` : '相鄰時辰也對不上——多半是年份記錯，或此事在盤上另有應法；不硬套，也不建議改時辰。') + (far.length ? `（${far.join('、')}的盤也對得上，但與所填時間差太遠，不對使用者提。）` : ''));
      }
    }
    if (want.六親) {
      const L = r.六親;
      out.push('【六親應期（程式算出：年歲、公元年、出處都已算好，直接引用，不可自行推算或增刪年份）】', '- ⛔ 分寸：已過的年份是「定盤題」——照紀-11-01 的精神請對方覆核，**寫成問句**（問那一年前後家中長輩或配偶是否有重病、開刀、意外、離別），不寫成「主某某」的斷語；對上了才往下講。' + '**不得宣告任何人的死期或壽限**。未來的年份只講「宜留心、多陪伴、安排健檢」，不講「會走」。' + '梅花卦的應期也一樣：只講那段時間宜做什麼（陪伴、健檢、就醫），**不可說成某人在那段時間出事，或事情「有定論」**。', '- 對方沒說「最重要的人」是誰時：下面各位都列出；先講「父母先後」判定先應的那一位（原文不判、或那一位沒有應期時，講應期分數最高者），說明憑哪顆星；**回答最後的提問段（定盤、陽宅那幾問）第一問就問：「您說的最重要的人，是指哪一位？」**', `- 父母先後：${L.先後}`, `- 父母宮${L.父母宮.宮}${L.父母宮.空宮 ? '無主星（空宮）' : ''}${L.父母宮.化忌.length ? `，${L.父母宮.化忌.join('、')}生年化忌` : ''}；` + `卷二〈十二父母〉本宮條文：${L.父母宮.條文.join('') || '（無對應條文）'}`);
      if (L.夫妻宮化忌.length) out.push(`- 夫妻宮見${L.夫妻宮化忌.join('、')}生年化忌：「{{PROMPT:zwi_q19}}」（紀-15-02）`);
      L.各人.forEach(x => out.push(...(M === 'divorced' && (x.誰 === '妻' || x.誰 === '夫') ? [`- ${x.誰}：命主已離婚——不推、不問配偶之事應在哪一年。`] : relLines(x))));
    }
    if (want.夫妻 && r.夫妻) {
      const W = r.夫妻;
      out.push('【夫妻：生離還是死別（程式算出，直接引用；師承為主、卷二〈三妻妾〉為輔）】', '- 回答必含三件事：①盤上之象與傾向（照下面分寸的講法）②化解至少兩條——師承原句照引號原文、附出處編號，不可改寫後再加引號' + '③回答最後的提問段要有「家中西北角、西南角各作什麼用（廚房、客廳、臥房）？」這一問。', `- ${MARITAL[M] || `婚姻狀態未填：回答最後的提問段${want.六親 ? '第二問' : '第一問'}先問「目前婚姻狀況」（未婚、已婚、離婚或喪偶），再依答案講。`}`, '- ⛔ 分寸：偏死別之象照師承「{{PROMPT:zwi_q20}}」（紀-09-03）——不對命主說「死別」「剋夫」「剋妻」，' + '改講夫妻宜多留心彼此健康與出入平安，並給化解；喪偶者已應，才可在定盤時輕輕對照。' + '口吻照師承「{{PROMPT:zwi_q21}}」（紀-10-02）。卷二的「克」不是剋死：「{{PROMPT:zwi_q22}}」（紀-11-06）——講成婚姻有刑、聚散。' + '生離之象講成「聚散、要經營」，不講「一定離婚」。已過的年份一律寫成問句（定盤題）。', `- ${W.宮}；${W.福德}——師承說福德宮「{{PROMPT:zwi_q23}}」（紀-08-05）`, `- 卷二〈三妻妾〉本宮條文：${W.條文.join('') || '（無對應條文）'}`);
      if (!W.象.length) out.push('- 盤上未見生離死別之象（師承與卷二所列條件皆不符）：照實說，不要硬湊。');else out.push('- 盤上之象：', ...W.象.map(x => `  · 〔${x.源}・${x.傾向}〕${x.句}`), `- 傾向：${W.傾向}`, '- 生離或死別最後以陽宅定：師承「{{PROMPT:zwi_q24}}」（紀-06-03）。提問段問「家中西北角、西南角各作什麼用（廚房、客廳、臥房）？」' + '——只當定盤與化解的問題，不講「廚房在西北主某某」這類斷語。');
      if (W.男命) out.push('- 男命：師承以太陽亮度分生離死別只見於女命（紀-09-02），查無男命以太陰亮度分之——不可比照。');
      if (!want.六親 && M !== 'divorced') {
        const x = r.六親.各人.find(p => p.誰 === '妻' || p.誰 === '夫');
        if (x) out.push('- 配偶星與應期（與〈六親應期〉同一算法；已過的是定盤題，未來的只講宜留心；年份不分生離或死別）：', ...relLines(x));
      }
      out.push('- 化解（師承，照引）：婚後夫妻同住，「{{PROMPT:zwi_q25}}」（紀-10-03）；「{{PROMPT:zwi_q26}}」（紀-24-01）' + (W.太陽失輝 ? '；女命太陽失輝，擇偶：「{{PROMPT:zwi_q27}}」（紀-15-08）' : '') + (again && !W.男命 ? '；再婚之前住哪裡：「{{PROMPT:zwi_q28}}」（紀-11-08），' + '帶著孩子「{{PROMPT:zwi_q29}}」（紀-11-08）——「{{PROMPT:zwi_q30}}」（紀-11-08）' : '') + (W.逢忌限.length && M !== 'married' ? `；婚期「{{PROMPT:zwi_q31}}」（紀-13-02）、「{{PROMPT:zwi_q32}}」（紀-14-04）：${W.逢忌限.join('、')}這幾個大限本宮或對宮見生年化忌，宜過了再論婚嫁` : ''));
      if (again && W.男命) out.push('- 男命再婚：師承講再婚住東南、西南、勿住西北，是對女命說的——「{{PROMPT:zwi_q33}}」（紀-11-08）；男命原文沒講，不比照、不自行對調方位。');
    }
    if (want.貴人) {
      const G = r.貴人,
        w = x => `${x.宮}（${x.支}）：方位${x.方位}、生肖屬${x.生肖}；宮位所主：${x.人}`;
      out.push('【關鍵貴人（程式算出，直接引用）】', '- 回答必含四件事：①是誰（宮位所主）②方位與生肖 ③何時——照下面「小流年逢魁鉞」「大限會魁鉞」的公元年講，已過的當定盤題問，未來的講「那年宜主動求助、多走動」④書桌或座位方位（照下面列的全講）。師承原句照引號原文、附出處編號。', `- 天魁在${w(G.魁鉞[0])}`, `- 天鉞在${w(G.魁鉞[1])}（師承「{{PROMPT:zwi_q34}}」紀-07-01）`, `- 方位、生肖是取宮位地支之象（魁鉞口訣「甲戊庚牛羊…」本以生肖記），講的時候說「屬某某的人、某方位」，不要說成某一個特定的人。`, ...G.格.map(g => `- 格局：${g}`));
      if (G.化科) out.push(`- 生年化科：${G.化科.星}在${w(G.化科)}`);
      out.push(`- 左輔在${G.輔弼[0].宮}、右弼在${G.輔弼[1].宮}（助力之星）`);
      if (G.早年) out.push(`- 早年：${G.早年}`);
      out.push(`- 小流年逢魁鉞（師承「{{PROMPT:zwi_q35}}」紀-07-01）：${G.流年.join('、')}。已過的那一年可當定盤題問「那年是否有人提拔或出手相助」。`);
      if (G.大限.length) out.push(`- 大限會魁鉞——「魁鉞二星限中強」（問-434）：${G.大限.join('、')}`);
      out.push(`- 書桌或座位方位（師承「{{PROMPT:zwi_q36}}」紀-09-01）：${G.書桌.join('、')}`);
    }
    return out.join('\n');
  }
  return {
    analyze,
    toPrompt,
    matchYear,
    hourScan,
    brightness,
    dim,
    BRIGHT,
    LEVELS,
    FUMU,
    FUQI
  };
});
