/* 命卦輸出 PDF（2026-12-23）：命盤＋卦＋回答，直接做成 PDF 檔。
   全程在使用者自己的裝置上完成：不連網，生辰不送出去。
   不走列印視窗：iPhone 的列印視窗要再點一次分享才存得成 PDF，加到主畫面後不一定叫得出來。
   作法是把 A4 頁面畫成圖、再把圖包成 PDF，所以裡面的字是圖，不能選取複製。
   測試：node engine/test-pdf.js */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ZiweiPdf = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const W = 595, H = 842, M = 40, CW = W - 2 * M, S = 2.5;            // A4，單位 pt；S＝每 pt 幾個像素（180 dpi）
  const GRID = { 5: [0, 0], 6: [0, 1], 7: [0, 2], 8: [0, 3], 4: [1, 0], 9: [1, 3], 3: [2, 0], 10: [2, 3], 2: [3, 0], 1: [3, 1], 0: [3, 2], 11: [3, 3] };   // 宮位序 → [列, 欄]，與頁面 gridConfig 相同
  const INK = { 'text-purple-700': '#7e22ce', 'text-blue-700': '#1d4ed8', 'text-emerald-700': '#047857', 'text-red-600': '#dc2626' };                       // 與頁面星曜顏色相同
  const NO_HEAD = /^[，。、；：！？）」』】》〉…—,.;:!?)%]/, NO_TAIL = /[（「『【《〈(]$/;   // 行首不放收尾標點（讓它凸出去），行尾不留開頭括號

  /* 折行。**…** 是粗體。回傳一行一個陣列，每個元素 {t 字, b 粗體, w 寬}；空行是空陣列。 */
  function wrap(text, width, measure) {
    const out = [];
    String(text).replace(/^#{1,6}\s+(.+)$/gm, (_, t) => '**' + t.replace(/\*\*/g, '') + '**').split('\n').forEach(par => {
      let line = [], x = 0;
      par.split(/\*\*(.+?)\*\*/).forEach((seg, i) => (seg.match(/[A-Za-z0-9.,:%/+-]{1,30}|[\s\S]/gu) || []).forEach(t => {
        const b = i % 2 === 1, w = measure(t, b);
        if (x + w > width && line.length && !NO_HEAD.test(t)) {
          const carry = [];
          while (line.length > 1 && NO_TAIL.test(line[line.length - 1].t)) carry.unshift(line.pop());
          out.push(line); line = carry; x = carry.reduce((s, r) => s + r.w, 0);
          if (t === ' ') return;                                          // 換行處的空格不帶到下一行
        }
        line.push({ t, b, w }); x += w;
      }));
      out.push(line);
    });
    return out;
  }

  /* 一頁一張 JPEG 包成 PDF。目錄裡的位移要按位元組算，所以全部走 Uint8Array。 */
  function buildPdf(pages, title) {
    const enc = new TextEncoder(), parts = [], at = []; let len = 0;
    const put = x => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
    const obj = (n, ...body) => { at[n] = len; put(n + ' 0 obj\n'); body.forEach(put); put('\nendobj\n'); };
    put('%PDF-1.4\n'); put(new Uint8Array([37, 226, 227, 207, 211, 10]));   // 第二行放高位元組，傳送時才不會被當成純文字
    obj(1, '<</Type/Catalog/Pages 2 0 R/Lang(zh-TW)/ViewerPreferences<</DisplayDocTitle true>>>>');
    obj(2, `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => 4 + i * 3 + ' 0 R').join(' ')}]>>`);
    obj(3, `<</Title<FEFF${Array.from(title, ch => ch.charCodeAt(0).toString(16).padStart(4, '0')).join('')}>>>`);
    pages.forEach((p, i) => {
      const n = 4 + i * 3, draw = `q ${W} 0 0 ${H} 0 0 cm /P Do Q`;
      obj(n, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Contents ${n + 1} 0 R/Resources<</XObject<</P ${n + 2} 0 R>>>>>>`);
      obj(n + 1, `<</Length ${draw.length}>>stream\n${draw}\nendstream`);
      obj(n + 2, `<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.jpg.length}>>stream\n`, p.jpg, '\nendstream');
    });
    const n = at.length, xref = len;
    put(`xref\n0 ${n}\n0000000000 65535 f \n` + at.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join(''));
    put(`trailer\n<</Size ${n}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${xref}\n%%EOF\n`);
    const pdf = new Uint8Array(len); let o = 0;
    parts.forEach(b => { pdf.set(b, o); o += b.length; });
    return pdf;
  }

  const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

  /* d：{ chart, bazi 四柱, warn 年度預警（ZiweiYujing.build 的結果）, qa: [{ q, a, year, ganZhi, div 卦, follow 追問 }], hexSrc(卦號) } */
  async function render(d) {
    const cv = document.createElement('canvas'); cv.width = Math.round(W * S); cv.height = Math.round(H * S);
    const c = cv.getContext('2d'), pages = []; let y = M;
    const pen = (px, b, color, align) => { c.font = `${b ? 700 : 400} ${px}px "Noto Serif TC","Songti TC",PMingLiU,serif`; if (color) c.fillStyle = color; if (align) c.textAlign = align; };
    const put = (s, x, yy, px, b, color, align = 'left') => { pen(px, b, color, align); c.fillText(s, x, yy); };
    const tag = (s, x, yy, w, bg, px = 8) => { c.fillStyle = bg; c.fillRect(x, yy, w, px + 3); put(s, x + w / 2, yy + px, px, true, '#fff', 'center'); };
    const blank = () => { c.setTransform(S, 0, 0, S, 0, 0); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); y = M; };
    const flush = async () => {
      put('天紀・易卦神機', M, H - 20, 8.5, false, '#78716c'); put(`第 ${pages.length + 1} 頁`, W - M, H - 20, 8.5, false, '#78716c', 'right');
      const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .9));
      if (!blob) throw new Error('這台裝置的記憶體不夠');
      pages.push({ jpg: new Uint8Array(await blob.arrayBuffer()), w: cv.width, h: cv.height, url: URL.createObjectURL(blob) });
      blank();
    };
    const wide = {};                                                      // 量過的字不重量，長回答差很多
    const text = async (s, px, { b = false, color = '#1c1917', after = 0 } = {}) => {
      const lh = px * 1.65;
      for (const ln of wrap(s, CW, (t, bold) => {
        const k = `${px}|${b || bold}|${t}`;
        if (!(k in wide)) { pen(px, b || bold); wide[k] = c.measureText(t).width; }
        return wide[k];
      })) {
        if (y + (ln.length && ln.every(r => r.b) ? lh * 3 : lh) > H - 40) await flush();   // 小標題不單獨留在頁尾
        let x = M;
        ln.forEach(r => { put(r.t, x, y + px, px, b || r.b, color); x += r.w; });
        y += ln.length ? lh : lh / 2;
      }
      y += after;
    };

    // —— 第一頁：命盤 ——
    blank();
    const { chart, bazi } = d, male = chart.userInfo.g === 'M';
    put('紫微命盤與易卦', W / 2, y + 16, 18, true, '#78350f', 'center');
    put(`製作於 ${new Date().toLocaleDateString('zh-TW')}`, W - M, y + 14, 8.5, false, '#78716c', 'right');
    y += 28;
    const cw = CW / 4, ch = 116, top = y;
    c.strokeStyle = '#78350f';
    chart.palaces.forEach(p => {
      const x = M + GRID[p.id][1] * cw, t = top + GRID[p.id][0] * ch, now = p.id === chart.currentDayunIdx;
      c.lineWidth = .8; c.strokeRect(x, t, cw, ch);
      if (now) { c.fillStyle = '#1d4ed8'; c.fillRect(x + 3, t + 3, 34, 11); }
      put(p.dayun, x + 20, t + 11.5, 8.5, true, now ? '#fff' : '#57534e', 'center');
      if (p.isLiuNian) tag('流年', x + cw - 25, t + 3, 22, '#15803d');
      const sw = Math.min(14.5, (cw - 6) / p.stars.length);
      p.stars.forEach((s, i) => {                                         // 由右往左直排，字下面是四化
        const sx = x + cw - 3 - sw * (i + .5), px = Math.min(12, sw - 1); let sy = t + 30;
        Array.from(s.name).forEach(k => { put(k, sx, sy, px, true, INK[s.color] || '#1c1917', 'center'); sy += 13; });
        sy -= 9;
        if (s.hua) { tag(s.hua, sx - 5.5, sy, 11, '#dc2626'); sy += 13; }
        if (s.liuHua) tag(s.liuHua, sx - 5.5, sy, 11, '#15803d');
      });
      put(p.gan + p.zhi, x + 5, t + ch - 6, 11, true, '#1c1917');
      put(p.name, x + cw - 5, t + ch - 6, 11, true, p.isMing ? '#b91c1c' : '#57534e', 'right');
    });
    c.lineWidth = 2; c.strokeRect(M, top, CW, ch * 4);
    const mid = W / 2, ct = top + ch;
    put(male ? '乾造（男命）' : '坤造（女命）', mid, ct + 34, 19, true, '#78350f', 'center');
    put(`國曆 ${chart.born}`, mid, ct + 58, 11, false, '#1c1917', 'center');
    put(`${chart.bureauInfo.name}　虛歲 ${chart.userInfo.age}`, mid, ct + 76, 11, false, '#1c1917', 'center');
    [['年', bazi.yearGanZhi], ['月', bazi.monthGanZhi], ['日', bazi.dayGanZhi], ['時', bazi.timeGanZhi]].forEach(([k, v], i) => {
      const x = mid + (i - 1.5) * 44;
      put(k, x, ct + 106, 9, false, '#78716c', 'center'); put(v[0], x, ct + 128, 18, true, '#1c1917', 'center'); put(v[1], x, ct + 149, 18, true, '#1c1917', 'center');
    });
    put(`流年 ${chart.liunian.year} ${chart.liunian.name}　主 ${chart.liunian.palaceName}`, mid, ct + 190, 12, true, '#15803d', 'center');
    y = top + ch * 4 + 6;
    await text(`紅底＝生年四化　綠底＝${chart.liunian.year} 年流年四化　藍底＝目前大限`, 8.5, { color: '#78716c', after: 6 });
    if (d.warn) {                                                          // 年度預警：和畫面同一份（assets/ziwei-yujing.js）
      await text(d.warn.title, 11, { b: true, color: '#991b1b' });
      for (const l of d.warn.lines) { await text(l.text, 10, { color: l.past ? '#78716c' : '#1c1917' }); if (l.note) await text(l.note, 8.5, { color: '#78716c' }); y += 3; }
      y += 6;
    }

    // —— 每一題：卦圖、卦象、回答。追問沿用同一卦，接著寫、不重印卦圖 ——
    let last = null;
    for (const m of d.qa) {
      const v = m.div, same = last && last.timestamp === v.timestamp && last.id === v.id; last = v;
      if (same) y += 10; else await flush();
      const back = m.q.replace(/^\(回覆系統提問\)\s*/, '');
      await text(`${back !== m.q ? '回覆' : m.follow ? '追問' : '問'}：${back}`, 13, { b: true, color: '#78350f' });
      await text(`${m.year ? `${m.year} ${m.ganZhi || ''}年　` : ''}${v.gregorianTime || v.timestamp || ''}`, 9, { color: '#78716c', after: 6 });
      if (!same) {
        const w = (CW - 20) / 3, h = w * 1356 / 960, three = [['本卦', v.ben.name, v.id], ['互卦', v.hu.name, v.hu.id], ['變卦', v.zhi.name, v.zhi.id]];
        for (const [i, [k, name, id]] of three.entries()) {
          const x = M + i * (w + 10), pic = id && await loadImg(d.hexSrc(id));
          put(`${k}　${name}`, x + w / 2, y + 11, 11, true, '#1c1917', 'center');
          if (pic) { const r = Math.min(w / pic.width, h / pic.height); c.drawImage(pic, x + (w - pic.width * r) / 2, y + 18, pic.width * r, pic.height * r); }
          c.lineWidth = .5; c.strokeRect(x, y + 18, w, h);
        }
        y += h + 26;
        const t = v.tiYong;
        await text([v.movingLine ? `動爻：第 ${v.movingLine} 爻` : '', v.movingLine && t ? `體：${t.tiName}（${t.tiElement}）　用：${t.yongName}（${t.yongElement}）　${t.judgement}` : ''].filter(Boolean).join('　'), 10);
        if (v.method) await text(v.method, 8.5, { color: '#78716c', after: 6 });
      }
      await text(m.a.replace(/^-{3,}$/gm, ''), 10.5, { after: 4 });
    }
    y += 6;
    await text('本文件為學習參考，不構成診療、法律或投資建議；就醫請諮詢合格醫師。倪海廈老師教學著作權歸倪師／漢唐中醫所有。', 8.5, { color: '#78716c' });
    await flush();
    return pages;
  }

  /* 開一層預覽：先看到每一頁，再按儲存。預覽做好才按得下去，手機的分享選單才跟得上這一下點擊。 */
  function open(d) {
    const ov = document.createElement('div'), back = document.activeElement; let pages = [], pdf = null;
    const css = 'font:inherit;font-size:14px;padding:9px 14px;border:none;border-radius:6px;white-space:nowrap;';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '命卦 PDF 預覽');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:#57534e;display:flex;flex-direction:column;font-family:sans-serif';
    ov.innerHTML = `<div style="flex:none;background:#1c1917;color:#fef3c7;padding:max(8px,env(safe-area-inset-top)) 10px 8px;display:flex;gap:8px;align-items:center">
      <button type="button" style="${css}background:#e7e5e4;color:#1c1917">✕ 關閉</button>
      <span role="status" style="flex:1;text-align:center;font-size:13px;line-height:1.4">正在製作 PDF…</span>
      <button type="button" disabled style="${css}background:#b45309;color:#fff;font-weight:700;opacity:.4">儲存 PDF</button></div>
      <div style="flex:1;overflow-y:auto;padding:12px;text-align:center;-webkit-overflow-scrolling:touch"></div>`;
    const [shut, save] = ov.querySelectorAll('button'), say = ov.querySelector('span'), body = ov.lastElementChild;
    const close = () => { pages.forEach(p => URL.revokeObjectURL(p.url)); ov.remove(); document.body.style.overflow = ''; removeEventListener('keydown', esc); if (back && back.focus) back.focus(); };
    const esc = e => { if (e.key === 'Escape') close(); };
    shut.onclick = close; addEventListener('keydown', esc);
    document.body.append(ov); document.body.style.overflow = 'hidden'; shut.focus();
    const download = file => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; ov.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000); say.textContent = '已下載。沒看到檔案，請改用 Chrome 或 Safari 開';
    };
    save.onclick = () => {
      const file = new File([pdf], d.name + '.pdf', { type: 'application/pdf' });
      const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
      if (!ios || !navigator.canShare || !navigator.canShare({ files: [file] })) return download(file);
      say.textContent = '選「儲存到檔案」，或直接傳給別人';
      navigator.share({ files: [file] }).catch(e => { if (e.name !== 'AbortError') download(file); });
    };
    return render(d).then(ps => {
      if (!ov.isConnected) return ps.forEach(p => URL.revokeObjectURL(p.url));     // 還沒做好就關掉了
      pages = ps; pdf = buildPdf(ps, '紫微命盤與易卦');
      ps.forEach((p, i) => { const im = new Image(); im.src = p.url; im.alt = `第 ${i + 1} 頁`; im.style.cssText = 'display:block;width:100%;max-width:760px;margin:0 auto 12px;background:#fff'; body.append(im); });
      say.textContent = `共 ${ps.length} 頁`; save.disabled = false; save.style.opacity = 1; save.focus();
    }).catch(e => { console.error(e); say.textContent = '做不出來：' + (e.message || e); });
  }

  return { open, wrap, buildPdf };
});
