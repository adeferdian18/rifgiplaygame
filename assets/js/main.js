/* Rifgi Play Game — script bersama semua halaman.
   Data diambil dari config.js (window.RPG) dan produk.js (window.PRODUK). */
(function () {
  var C = window.RPG, PR = window.PRODUK || [];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var wa = function (num, msg) { return 'https://wa.me/' + num + (msg ? '?text=' + encodeURIComponent(msg) : ''); };
  var rupiah = function (n) { return 'Rp' + Number(n).toLocaleString('id-ID'); };
  var jamTeks = function () { return (C.jam.hari ? C.jam.hari + ', ' : '') + (C.jam.buka ? C.jam.buka + '–' + C.jam.tutup : 'tutup pukul ' + C.jam.tutup); };
  var page = document.body.getAttribute('data-page') || '';
  var WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>';

  /* ---------- header, promo, footer, WA melayang ---------- */
  var NAV = [['index.html', 'Beranda', 'home'], ['katalog.html', 'Jual', 'katalog'], ['rental.html', 'Rental', 'rental'], ['servis.html', 'Servis', 'servis'], ['promo.html', 'Promo', 'promo'], ['reseller.html', 'Reseller', 'reseller'], ['cabang.html', 'Cabang', 'cabang']];
  var h = $('#site-header');
  if (h) {
    var promo = C.promo && C.promo.judul ? '<div class="promo"><b>' + esc(C.promo.judul) + '</b> · ' + esc(C.promo.isi) + ' <a href="promo.html">Lihat promo</a></div>' : '';
    h.outerHTML = '<a class="skip" href="#main">Langsung ke isi</a>' + promo +
      '<header class="site-h"><div class="wrap">' +
      '<a class="brand" href="index.html"><img src="assets/img/logo.jpg" alt="" width="52" height="52"><span><b>RIFGI PLAY GAME</b><small>' + esc(C.tagline) + ' · Samarinda</small></span></a>' +
      '<nav class="nav" id="nav" aria-label="Menu utama">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === page ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn wa sm h-wa" href="' + wa(C.waUtama, 'Halo Rifgi Play Game, saya mau tanya.') + '" target="_blank" rel="noopener">Chat WhatsApp</a>' +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button></div></header>';
    var mb = $('.menu-btn'), nv = $('#nav');
    mb.addEventListener('click', function () { var o = nv.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Tutup' : 'Menu'; });
  }
  var f = $('#site-footer');
  if (f) {
    f.outerHTML = '<footer class="site-f"><div class="wrap"><div class="grid">' +
      '<div><h3>RIFGI PLAY GAME</h3><p>Jual, rental & servis PlayStation di Samarinda. Dua cabang, kirim ke seluruh Indonesia lewat Shopee.</p></div>' +
      '<div><h3>Cabang</h3><ul>' + C.cabang.map(function (b) { return '<li><a href="' + esc(b.maps) + '" target="_blank" rel="noopener">' + esc(b.nama) + '</a><br>WA <a href="' + wa(b.wa) + '" target="_blank" rel="noopener">' + esc(b.waTampil) + '</a></li>'; }).join('') + '<li>' + esc(jamTeks()) + '</li></ul></div>' +
      '<div><h3>Menu</h3><ul>' + NAV.slice(1).map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h3>Ikuti kami</h3><ul><li><a href="' + C.sosmed.instagram + '" target="_blank" rel="noopener">Instagram @rifgiplaygame</a></li><li><a href="' + C.sosmed.tiktok + '" target="_blank" rel="noopener">TikTok @tokoplaygame</a></li><li><a href="' + C.sosmed.shopee + '" target="_blank" rel="noopener">Shopee Rifgi Play Game SMD</a></li></ul></div>' +
      '</div><p class="legal">© ' + new Date().getFullYear() + ' Rifgi Play Game, Samarinda. PlayStation, PS5 dan PS4 adalah merek dagang Sony Interactive Entertainment. Nintendo Switch adalah merek dagang Nintendo. Rifgi Play Game adalah toko independen, bukan distributor resmi.</p></div></footer>' +
      '<a class="wa-float" href="' + wa(C.waUtama, 'Halo Rifgi Play Game, saya mau tanya.') + '" target="_blank" rel="noopener" aria-label="Chat WhatsApp">' + WA_ICON + '<span>Chat admin</span></a>';
  }

  /* ---------- isian sederhana dari config ---------- */
  $$('[data-jam]').forEach(function (el) { el.textContent = jamTeks(); });
  $$('[data-wa]').forEach(function (el) {
    var k = el.getAttribute('data-wa'), num = k === 'rental' ? C.waRental : k === 'servis' ? C.waServis : C.waUtama;
    el.href = wa(num, el.getAttribute('data-msg') || 'Halo Rifgi Play Game, saya mau tanya.');
    el.target = '_blank'; el.rel = 'noopener';
  });
  $$('[data-shopee]').forEach(function (el) { el.href = C.sosmed.shopee; el.target = '_blank'; el.rel = 'noopener'; });
  $$('[data-ig]').forEach(function (el) { el.href = C.sosmed.instagram; el.target = '_blank'; el.rel = 'noopener'; });

  /* ---------- kartu produk ---------- */
  function kartu(p) {
    var foto = p.foto ? '<img src="' + esc(p.foto) + '" alt="' + esc(p.nama) + '" loading="lazy" width="400" height="400">' : '<div class="noimg">' + esc(p.nama) + '</div>';
    var harga = p.harga ? '<div class="price">' + rupiah(p.harga) + '</div>' : '<div class="price ask">Tanya harga</div>';
    var msg = 'Halo Rifgi Play Game, apakah ' + p.nama + ' masih ready? Berapa harganya?';
    return '<article class="card prod"><div class="ph">' + foto +
      (p.kondisi ? '<span class="badge ' + esc(p.kondisi) + '">' + esc(p.kondisi) + '</span>' : '') +
      (p.stok === 'habis' ? '<span class="badge habis">Stok habis</span>' : '') + '</div>' +
      '<div class="bd"><span class="cat">' + esc(p.kategori) + '</span><h3>' + esc(p.nama) + '</h3>' + harga +
      '<div class="act"><a class="btn wa sm" href="' + wa(C.waUtama, msg) + '" target="_blank" rel="noopener">Tanya WA</a>' +
      (p.shopee ? '<a class="btn sm" href="' + C.sosmed.shopee + '" target="_blank" rel="noopener">Shopee</a>' : '') + '</div></div></article>';
  }
  var ung = $('#produk-unggulan');
  if (ung) ung.innerHTML = PR.filter(function (p) { return p.unggulan; }).slice(0, 4).map(kartu).join('');

  var kat = $('#katalog');
  if (kat) {
    var cats = ['Semua'];
    PR.forEach(function (p) { if (cats.indexOf(p.kategori) < 0) cats.push(p.kategori); });
    var cur = 'Semua', q = '';
    var fl = $('#filters'), qi = $('#q'), cnt = $('#count');
    var initial = (location.hash || '').replace('#', '');
    cats.forEach(function (c) { if (c.toLowerCase() === initial.toLowerCase()) cur = c; });
    fl.innerHTML = cats.map(function (c) { return '<button class="chip" type="button" data-c="' + esc(c) + '" aria-pressed="' + (c === cur) + '">' + esc(c) + '</button>'; }).join('');
    var draw = function () {
      var list = PR.filter(function (p) { return (cur === 'Semua' || p.kategori === cur) && (!q || p.nama.toLowerCase().indexOf(q) >= 0); });
      kat.innerHTML = list.length ? list.map(kartu).join('') : '<div class="empty">Produk belum ada di daftar. <a href="' + wa(C.waUtama, 'Halo, saya cari ' + (q || cur) + '. Ada stok?') + '" target="_blank" rel="noopener">Tanya stok ke admin</a>.</div>';
      cnt.textContent = list.length + ' produk';
    };
    fl.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      cur = b.getAttribute('data-c');
      $$('.chip', fl).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      draw();
    });
    qi.addEventListener('input', function () { q = qi.value.trim().toLowerCase(); draw(); });
    draw();
  }

  /* ---------- harga rental ---------- */
  var rh = $('#rental-harga');
  if (rh) {
    var units = {};
    C.rental.forEach(function (r) { (units[r.unit] = units[r.unit] || []).push(r); });
    var info = {
      PS4: 'Unit PS4, stik, kabel HDMI & power. Butuh TV di rumah.',
      Playbox: 'PlayStation + layar dalam koper kayu. Tidak perlu TV, tinggal colok listrik.'
    };
    rh.innerHTML = Object.keys(units).map(function (u) {
      var hot = u === 'Playbox';
      return '<article class="card price-card' + (hot ? ' hot' : '') + '">' + (hot ? '<span class="tag">Paling dicari</span>' : '') +
        '<h3>' + esc(u) + '</h3><div class="price-row">' + units[u].map(function (r) { return '<div><b>' + r.harga + 'K</b><span>/ ' + esc(r.durasi) + '</span></div>'; }).join('') + '</div>' +
        '<p>' + esc(info[u] || '') + '</p></article>';
    }).join('');
  }

  /* ---------- booking rental -> WA ---------- */
  var bk = $('#booking');
  if (bk) {
    var st = { i: C.rental.length - 1, date: '', name: '' };
    var uo = $('#bk-opsi'), pv = $('#bk-preview'), tt = $('#bk-total'), go = $('#bk-go');
    uo.innerHTML = C.rental.map(function (r, i) { return '<button type="button" class="opt" data-i="' + i + '" aria-pressed="' + (i === st.i) + '">' + esc(r.unit) + ' · ' + esc(r.durasi) + ' · ' + r.harga + 'K</button>'; }).join('');
    var d = new Date(), tgl = $('#bk-date');
    tgl.min = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    var msg = function () {
      var r = C.rental[st.i], tx = 'Halo Rifgi Play Game, saya mau sewa ' + r.unit + ' ' + r.durasi;
      if (st.date) { var p = st.date.split('-'); tx += ' mulai tanggal ' + Number(p[2]) + '/' + Number(p[1]) + '/' + p[0]; }
      if (st.name) tx += '. Nama saya ' + st.name;
      return tx + '. Apakah unit tersedia?';
    };
    var upd = function () { var m = msg(); pv.textContent = '"' + m + '"'; tt.textContent = C.rental[st.i].harga + 'K'; go.href = wa(C.waRental, m); };
    uo.addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (!b) return; st.i = +b.getAttribute('data-i'); $$('.opt', uo).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); upd(); });
    tgl.addEventListener('input', function () { st.date = tgl.value; upd(); });
    $('#bk-name').addEventListener('input', function (e) { st.name = e.target.value.trim(); upd(); });
    go.target = '_blank'; go.rel = 'noopener';
    upd();
  }

  /* ---------- keluhan servis -> WA ---------- */
  var sv = $('#servis-form');
  if (sv) {
    var sp = $('#sv-preview'), sg = $('#sv-go'), sel = { unit: 'PS4' };
    var su = $('#sv-unit');
    su.addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (!b) return; sel.unit = b.textContent; $$('.opt', su).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); upd2(); });
    var upd2 = function () {
      var k = $('#sv-keluhan').value.trim(), n = $('#sv-name').value.trim();
      var m = 'Halo Rifgi Play Game, saya mau servis ' + sel.unit + '.' + (k ? ' Keluhannya: ' + k + '.' : '') + (n ? ' Nama saya ' + n + '.' : '') + ' Kira-kira bisa dicek kapan?';
      sp.textContent = '"' + m + '"'; sg.href = wa(C.waServis, m);
    };
    $('#sv-keluhan').addEventListener('input', upd2); $('#sv-name').addEventListener('input', upd2);
    $$('#sv-cepat .opt').forEach(function (b) { b.addEventListener('click', function () { var t = $('#sv-keluhan'); t.value = (t.value ? t.value + ', ' : '') + b.textContent.toLowerCase(); upd2(); }); });
    sg.target = '_blank'; sg.rel = 'noopener';
    upd2();
  }

  /* ---------- kartu cabang ---------- */
  var cb = $('#cabang-list');
  if (cb) {
    cb.innerHTML = C.cabang.map(function (b) {
      return '<article class="card branch"><img src="' + esc(b.foto) + '" alt="' + esc(b.fotoAlt) + '" loading="lazy" width="600" height="375"><div class="bd">' +
        '<span class="focus">' + esc(b.fokus) + '</span><h3>' + esc(b.nama) + '</h3>' +
        '<dl><dt>Alamat</dt><dd>' + esc(b.alamat) + '</dd><dt>Jam</dt><dd>' + esc(jamTeks()) + '</dd><dt>WA</dt><dd>' + esc(b.waTampil) + '</dd><dt>Google</dt><dd><span class="stars-s">★</span> ' + esc(b.rating) + ' dari ' + b.ulasan + ' ulasan</dd></dl>' +
        '<div class="btns"><a class="btn wa sm" href="' + wa(b.wa, 'Halo Rifgi Play Game ' + b.nama + ', saya mau tanya.') + '" target="_blank" rel="noopener">Chat cabang ini</a><a class="btn sm" href="' + esc(b.maps) + '" target="_blank" rel="noopener">Rute Google Maps</a></div></div></article>';
    }).join('');
  }
})();
