/* 婚禮故事島：章節頁 */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  };
  var tt;
  function toast(m) { var e = $('.toast'); if (!e) return; e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { e.classList.remove('on'); }, 2600); }

  /* 複製：先用剪貼簿，不行再用舊方法，都不行就把文字選起來 */
  function selectText(el) {
    var r = document.createRange(); r.selectNodeContents(el);
    var s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  function oldCopy(text) {
    var t = document.createElement('textarea');
    t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.appendChild(t); t.select(); t.setSelectionRange(0, text.length);
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(t); return ok;
  }
  function copied(btn) {
    btn.textContent = '已複製'; btn.classList.add('ok');
    setTimeout(function () { btn.textContent = '複製'; btn.classList.remove('ok'); }, 2000);
  }
  $$('.cp').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = $('code', btn.parentNode), text = code.textContent;
      var fail = function () {
        if (oldCopy(text)) return copied(btn);
        selectText(code);
        toast('這裡不能自動複製，文字已經選好了，請長按選「拷貝」');
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { copied(btn); }, fail);
      } else fail();
    });
  });

  /* 打勾：記在讀者自己的瀏覽器，存不了也能勾 */
  $$('.check input').forEach(function (c) {
    var k = 'isle-chk-' + c.dataset.k;
    if (store.get(k) === '1') c.checked = true;
    c.addEventListener('change', function () { store.set(k, c.checked ? '1' : null); });
  });

  /* 小節目錄：手機上先收起來 */
  var toc = $('.toc');
  if (toc && innerWidth < 760) toc.open = false;

  /* 站內連結：捲過去 */
  function goTo(id, smooth) {
    var el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: smooth && !calm ? 'smooth' : 'auto', block: 'start' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute('href').slice(1); if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    if (a.classList.contains('done')) { walkTo(+a.dataset.next); }
    goTo(id, true);
    try { history.replaceState(null, '', '#' + id); } catch (err) {}
  });

  /* 石板路和阿狗 */
  var secs = $$('.sec'), stones = $$('.stone'), dog = $('.dog'), now = -1, lock = 0;
  function place(i, hop) {
    if (!dog || !stones.length) return;
    i = Math.max(0, Math.min(stones.length - 1, i));
    if (i === now) return;
    var row = dog.parentNode.getBoundingClientRect(), s = stones[i].getBoundingClientRect();
    dog.style.left = (s.left - row.left + s.width / 2) + 'px';
    if (hop && !calm && now >= 0) { dog.classList.remove('hop'); void dog.offsetWidth; dog.classList.add('hop'); }
    now = i;
    stones.forEach(function (st, k) {
      st.classList.toggle('walk', k <= i);
      st.classList.toggle('now', k === i);
      if (k === i) st.setAttribute('aria-current', 'step'); else st.removeAttribute('aria-current');
    });
  }
  function walkTo(i) { lock = Date.now() + 900; place(i, true); }
  function reading() {
    if (!secs.length || Date.now() < lock) return;
    var bar = $('.bar').getBoundingClientRect().bottom + 40, k = 0;
    secs.forEach(function (s, j) { if (s.getBoundingClientRect().top <= bar) k = j; });
    if (k !== now) place(k, true);
  }
  if (secs.length) {
    var tick = 0;
    addEventListener('scroll', function () { if (!tick) { tick = 1; requestAnimationFrame(function () { tick = 0; reading(); }); } }, { passive: true });
    addEventListener('resize', function () { var k = now; now = -1; place(k < 0 ? 0 : k, false); });
    place(0, false);
  }

  /* 一打開就到指定的小節（從島上的教學清單連過來） */
  var start = String(window.START_HASH || location.hash || '').slice(1);
  if (start) {
    var el = document.getElementById(decodeURIComponent(start));
    if (el) {
      setTimeout(function () {
        goTo(el.id, false);
        var sec = el.closest('.sec');
        if (sec) { lock = Date.now() + 400; place(+sec.dataset.i, false); }
        var d = el.closest('details'); if (d) d.open = true;
      }, 30);
    }
  }
  setTimeout(reading, 500);

  /* 點圖放大 */
  var lb = $('.lb');
  $$('.zoom').forEach(function (b) {
    b.addEventListener('click', function () {
      var img = $('img', b);
      if (!lb || !lb.showModal) { window.open(img.src, '_blank'); return; }
      $('img', lb).src = img.src; $('img', lb).alt = img.alt; lb.showModal();
    });
  });
  if (lb) {
    $('.x', lb).addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }
  /* 圖片載入失敗就整個拿掉 */
  $$('.shot img').forEach(function (img) {
    img.addEventListener('error', function () { var f = img.closest('figure'); if (f) f.remove(); });
  });
})();
