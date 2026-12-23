/* =========================================================
   Polas Ahmed — site scripts
   Sticky header · Mega menu · Mobile drawer · Booking system
   WhatsApp widget · Carousel · FAQ · Forms · Reveal
   ========================================================= */
(function () {
  'use strict';

  var WA_NUMBER = '8801764011198';            // WhatsApp (no + or spaces)
  var EMAIL     = 'info@polasahmed.com';
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------- Sticky header ---------------- */
  var header = $('.site-header') || $('.lp-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
    var tt = $('.to-top');
    if (tt) tt.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Mega menu (desktop) ---------------- */
  $$('.has-mega').forEach(function (item) {
    var trigger = $('.nav-link', item);
    var closeTimer;
    function open()  { clearTimeout(closeTimer); $$('.has-mega').forEach(function (o) { if (o !== item) o.classList.remove('open'); }); item.classList.add('open'); trigger && trigger.setAttribute('aria-expanded', 'true'); }
    function close() { item.classList.remove('open'); trigger && trigger.setAttribute('aria-expanded', 'false'); }
    item.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(); });
    $$('.mega a, .drop a', item).forEach(function (a) { a.addEventListener('click', close); });
    item.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') closeTimer = setTimeout(close, 160); });
    if (trigger) {
      var touch = false;
      trigger.addEventListener('pointerdown', function (e) { touch = e.pointerType !== 'mouse'; });
      trigger.addEventListener('click', function (e) {
        if (trigger.hasAttribute('data-go') && e.detail && !touch) { close(); return; }
        e.preventDefault(); item.classList.contains('open') ? close() : open(); });
      trigger.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); trigger.blur(); } });
    }
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-mega')) $$('.has-mega').forEach(function (i) { i.classList.remove('open'); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $$('.has-mega').forEach(function (i) { i.classList.remove('open'); }); });

  /* ---------------- Mobile drawer ---------------- */
  var burger = $('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      document.body.classList.toggle('no-scroll', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  $$('.drawer-acc > .drawer-link').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var acc = btn.parentElement;
      var panel = $('.drawer-panel', acc);
      var isOpen = acc.classList.toggle('open');
      panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0px';
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });
  $$('.drawer a[href]').forEach(function (a) {
    a.addEventListener('click', function () {
      document.body.classList.remove('menu-open', 'no-scroll');
      if (burger) burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------- FAQ accordion ---------------- */
  $$('.faq-item').forEach(function (item) {
    var q = $('.faq-q', item), a = $('.faq-a', item);
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      var group = item.closest('.faq');
      if (group) $$('.faq-item.open', group).forEach(function (o) {
        o.classList.remove('open'); $('.faq-a', o).style.maxHeight = '0px';
        $('.faq-q', o).setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; q.setAttribute('aria-expanded', 'true'); }
    });
  });
  window.addEventListener('resize', function () {
    $$('.faq-item.open .faq-a').forEach(function (a) { a.style.maxHeight = a.scrollHeight + 'px'; });
    $$('.drawer-acc.open .drawer-panel').forEach(function (p) { p.style.maxHeight = p.scrollHeight + 'px'; });
  });

  /* ---------------- Testimonial carousel ---------------- */
  $$('.tcarousel').forEach(function (car) {
    var track = $('.ttrack', car);
    var prev = $('[data-t="prev"]', car), next = $('[data-t="next"]', car);
    if (!track) return;
    function step() { var s = $('.tslide', track); return s ? s.offsetWidth + 20 : 340; }
    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
  });

  /* ---------------- Case study filter ---------------- */
  $$('[data-filter-group]').forEach(function (group) {
    var btns = $$('.filter-btn', group);
    var target = $('#' + group.getAttribute('data-filter-group'));
    if (!target) return;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        var f = b.getAttribute('data-filter');
        $$('[data-cat]', target).forEach(function (card) {
          var show = f === 'all' || card.getAttribute('data-cat').indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  });

  /* ---------------- Counters ---------------- */
  function animateCount(el) {
    var raw = el.getAttribute('data-count');
    var target = parseFloat(raw);
    if (isNaN(target)) return;
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var dec = (raw.split('.')[1] || '').length;
    var t0 = null, dur = 1500;
    function tick(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + (target * eased).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- Reveal on scroll ---------------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        $$('[data-count]', e.target).forEach(animateCount);
        if (e.target.hasAttribute('data-count')) animateCount(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    window.PA_observe = function (scope) {
      $$('.reveal, [data-count]', scope || document).forEach(function (el) {
        if (!el.classList.contains('in')) io.observe(el);
      });
    };
    window.PA_observe(document);
  } else {
    window.PA_observe = function (scope) {
      $$('.reveal', scope || document).forEach(function (el) { el.classList.add('in'); });
    };
    window.PA_observe(document);
  }

  /* ---------------- WhatsApp buttons ---------------- */
  window.openWhatsApp = function (msg) {
    var text = encodeURIComponent(msg || "Hi Polas, I found your website and I'd like to talk about growing my business.");
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + text, '_blank', 'noopener');
  };
  $$('[data-wa]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); window.openWhatsApp(b.getAttribute('data-wa')); });
  });

  /* ---------------- Booking system ---------------- */
  var modal = $('#bookModal');
  var BK = { service: '', date: null, time: '', name: '', email: '', phone: '', notes: '' };
  var stepIndex = 0;

  function fmtDate(d) {
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  }
  function buildDays() {
    var wrap = $('#bkDays'); if (!wrap) return;
    wrap.innerHTML = '';
    var d = new Date(); d.setHours(0, 0, 0, 0);
    var added = 0, i = 1;
    while (added < 12 && i < 40) {
      var day = new Date(d.getTime() + i * 86400000);
      i++;
      if (day.getDay() === 5) continue;              // skip Friday (BD weekend)
      added++;
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'day';
      btn.setAttribute('data-iso', day.toISOString().slice(0, 10));
      btn.innerHTML = '<span class="dow">' + day.toLocaleDateString('en-US', { weekday: 'short' }) + '</span>' +
                      '<span class="dnum">' + day.getDate() + '</span>' +
                      '<span class="dmon">' + day.toLocaleDateString('en-US', { month: 'short' }) + '</span>';
      btn.addEventListener('click', function () {
        $$('#bkDays .day').forEach(function (x) { x.classList.remove('active'); });
        this.classList.add('active');
        BK.date = new Date(this.getAttribute('data-iso') + 'T00:00:00');
        var n = $('#bkNext2'); if (n) n.disabled = false;
      });
      wrap.appendChild(btn);
    }
  }
  function buildTimes() {
    var wrap = $('#bkTimes'); if (!wrap) return;
    var slots = ['10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '7:00 PM', '8:00 PM'];
    wrap.innerHTML = '';
    slots.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'timeslot'; b.textContent = s;
      b.addEventListener('click', function () {
        $$('#bkTimes .timeslot').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); BK.time = s;
        var n = $('#bkNext2'); if (n) n.disabled = false;
      });
      wrap.appendChild(b);
    });
  }
  function showStep(n) {
    stepIndex = n;
    $$('.book-step').forEach(function (s, i) { s.classList.toggle('active', i === n); });
    $$('.book-steps i').forEach(function (b, i) { b.classList.toggle('on', i <= n); });
    var main = $('.book-main'); if (main) main.scrollTop = 0;
  }
  window.openBooking = function (service) {
    if (!modal) { location.href = 'contact.html'; return; }
    if (service) {
      BK.service = service;
      $$('#bkServices .chip').forEach(function (c) { c.classList.toggle('active', c.getAttribute('data-service') === service); });
    }
    modal.classList.add('open');
    document.body.classList.add('no-scroll');
    buildDays(); buildTimes();
    showStep(BK.service ? 1 : 0);
    var n1 = $('#bkNext1'); if (n1) n1.disabled = !BK.service;
    waToggle(false);
  };
  window.closeBooking = function () {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.classList.remove('no-scroll');
  };
  $$('[data-book]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); window.openBooking(b.getAttribute('data-book') || ''); });
  });
  if (modal) {
    $$('[data-close-book]', modal).forEach(function (b) { b.addEventListener('click', window.closeBooking); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) window.closeBooking(); });

    $$('#bkServices .chip').forEach(function (c) {
      c.addEventListener('click', function () {
        $$('#bkServices .chip').forEach(function (x) { x.classList.remove('active'); });
        c.classList.add('active'); BK.service = c.getAttribute('data-service');
        var n = $('#bkNext1'); if (n) n.disabled = false;
      });
    });
    var n1 = $('#bkNext1'); if (n1) n1.addEventListener('click', function () { showStep(1); });
    var b2 = $('#bkBack2'); if (b2) b2.addEventListener('click', function () { showStep(0); });
    var n2 = $('#bkNext2');
    if (n2) n2.addEventListener('click', function () {
      if (!BK.date || !BK.time) { alert('Please pick a day and a time slot.'); return; }
      var s = $('#bkSummary');
      if (s) s.innerHTML =
        '<div>' + icon('target') + '<span><b>' + BK.service + '</b></span></div>' +
        '<div>' + icon('cal') + '<span><b>' + fmtDate(BK.date) + '</b></span></div>' +
        '<div>' + icon('clock') + '<span><b>' + BK.time + '</b> &middot; 30 minutes &middot; Google Meet / WhatsApp</span></div>';
      showStep(2);
    });
    var b3 = $('#bkBack3'); if (b3) b3.addEventListener('click', function () { showStep(1); });

    var bkForm = $('#bkForm');
    if (bkForm) bkForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(bkForm)) return;
      BK.name  = $('#bkName').value.trim();
      BK.email = $('#bkEmail').value.trim();
      BK.phone = $('#bkPhone').value.trim();
      BK.notes = $('#bkNotes') ? $('#bkNotes').value.trim() : '';

      var lines = [
        'NEW CONSULTATION BOOKING',
        '------------------------',
        'Service: ' + BK.service,
        'Date: ' + fmtDate(BK.date),
        'Time: ' + BK.time + ' (Asia/Dhaka, GMT+6)',
        'Name: ' + BK.name,
        'Email: ' + BK.email,
        'Phone/WhatsApp: ' + BK.phone,
        'Notes: ' + (BK.notes || '-')
      ].join('\n');

      var conf = $('#bkConfirm');
      if (conf) conf.innerHTML =
        '<b>' + BK.service + '</b><br>' + fmtDate(BK.date) + ' at ' + BK.time + ' (GMT+6)';
      var wab = $('#bkWaBtn');
      if (wab) wab.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines));
      var mail = $('#bkMailBtn');
      if (mail) mail.setAttribute('href', 'mailto:' + EMAIL + '?subject=' +
        encodeURIComponent('Consultation booking — ' + BK.name) + '&body=' + encodeURIComponent(lines));
      var cal = $('#bkIcsBtn');
      if (cal) cal.addEventListener('click', function () { downloadIcs(); }, { once: true });

      showStep(3);
      $$('.book-steps i').forEach(function (b) { b.classList.add('on'); });
    });
  }

  function to24(t) {
    var m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!m) return [10, 0];
    var h = parseInt(m[1], 10), mm = parseInt(m[2], 10), ap = m[3].toUpperCase();
    if (ap === 'PM' && h !== 12) h += 12;
    if (ap === 'AM' && h === 12) h = 0;
    return [h, mm];
  }
  function downloadIcs() {
    if (!BK.date) return;
    var hm = to24(BK.time);
    // Asia/Dhaka is UTC+6 -> convert to UTC for the .ics
    var start = new Date(Date.UTC(BK.date.getFullYear(), BK.date.getMonth(), BK.date.getDate(), hm[0] - 6, hm[1]));
    var end = new Date(start.getTime() + 30 * 60000);
    function z(d) { return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'; }
    var ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Polas Ahmed//Booking//EN', 'BEGIN:VEVENT',
      'UID:' + Date.now() + '@polasahmed.com',
      'DTSTAMP:' + z(new Date()), 'DTSTART:' + z(start), 'DTEND:' + z(end),
      'SUMMARY:Strategy call — Polas Ahmed (' + BK.service + ')',
      'DESCRIPTION:30-minute strategy call. Contact: ' + EMAIL + ' / +880 176 401 1198',
      'LOCATION:Google Meet / WhatsApp', 'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'strategy-call-polas-ahmed.ics';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  function icon(kind) {
    var p = {
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
      cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
    }[kind];
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
  }

  /* ---------------- Form validation + submit ---------------- */
  function validate(form) {
    var ok = true;
    $$('[required]', form).forEach(function (f) {
      var field = f.closest('.field') || f.parentElement;
      var val = (f.value || '').trim();
      var bad = !val;
      if (!bad && f.type === 'email') bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      if (!bad && f.type === 'tel') bad = val.replace(/\D/g, '').length < 7;
      f.classList.toggle('err', bad);
      if (field) field.classList.toggle('has-err', bad);
      if (bad && ok) { f.focus(); ok = false; }
    });
    return ok;
  }
  $$('form[data-mailto]').forEach(function (form) {
    $$('input,select,textarea', form).forEach(function (f) {
      f.addEventListener('input', function () {
        f.classList.remove('err');
        var fl = f.closest('.field'); if (fl) fl.classList.remove('has-err');
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var subject = form.getAttribute('data-subject') || 'New enquiry from polasahmed.com';
      var lines = [];
      $$('input,select,textarea', form).forEach(function (f) {
        if (!f.name || f.type === 'submit' || !f.value) return;
        var lab = form.querySelector('label[for="' + f.id + '"]');
        lines.push((lab ? lab.textContent.replace('*', '').trim() : f.name) + ': ' + f.value);
      });
      if (form.getAttribute('data-ask')) lines.push(form.getAttribute('data-ask') + ': ');
      var body = lines.join('\n') + '\n\n--\nSent from ' + location.href;
      var note = $('.form-success', form);
      if (note) { note.classList.add('show'); note.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      form.reset();
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  });

  /* ---------------- Back to top ---------------- */
  var tt = $('.to-top');
  if (tt) tt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------------- Year ---------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();



/* =========================================================
   CALENDLY - paste your event link between the quotes below.
   Example: 'https://calendly.com/your-name/30min'
   While it is empty, the contact page uses the booking popup.
   ========================================================= */
var CALENDLY_URL = 'https://calendly.com/polasahmed-me/30min';

function mountCalendar(boxId, pageId, openId) {
  'use strict';
  var url = CALENDLY_URL.trim(), box = document.getElementById(boxId), page = document.getElementById(pageId);
  if (!box || !page || !/^https:\/\/calendly\.com\/.+/.test(url)) return;
  var frame = null, openLine = document.getElementById(openId);
  if (openLine) { openLine.querySelector('a').href = url; openLine.hidden = false; }
  // If the browser blocks the embedded calendar, show a direct button instead
  document.addEventListener('securitypolicyviolation', function (e) {
    if (!frame || String(e.blockedURI).indexOf('calendly.com') < 0) return;
    drawCalendar();
    if (openLine) openLine.hidden = true;
  });
  // Your call hours. Keep these the same as in Calendly (all in Bangladesh time, GMT+6).
  var CALL_DAYS = [1, 2, 3, 4, 5];               // 0 = Sunday ... 6 = Saturday
  var FIRST_CALL = 9 * 60, LAST_CALL = 16 * 60 + 30, EVERY = 30;   // minutes after midnight
  var DHAKA = 6 * 3600000, NOTICE = 4 * 3600000;

  function two(n) { return (n < 10 ? '0' : '') + n; }
  // Time zone the visitor sees. Starts as their own and can be changed in the picker.
  var zone = 'Asia/Dhaka', dayFmt;
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || zone; } catch (e) { /* keep default */ }
  function setZone(z) { zone = z; dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: z, year: 'numeric', month: '2-digit', day: '2-digit' }); }
  setZone(zone);
  function ymd(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function join(u, q) { return u + (u.indexOf('?') > -1 ? '&' : '?') + q; }
  // Every start time that falls on this day in the visitor's own time zone
  function slotsOn(day) {
    var out = [], soonest = Date.now() + NOTICE;
    for (var o = -1; o <= 1; o++) {
      var u = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate() + o);
      if (CALL_DAYS.indexOf(new Date(u).getUTCDay()) < 0) continue;
      for (var m = FIRST_CALL; m <= LAST_CALL; m += EVERY) {
        var t = new Date(u + m * 60000 - DHAKA);
        if (t > soonest && dayFmt.format(t) === ymd(day)) out.push(t);
      }
    }
    return out;
  }
  function nextDay() {
    var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - 1);
    for (var i = 0; i < 21 && !slotsOn(d).length; i++) d.setDate(d.getDate() + 1);
    return d;
  }

  // Searchable time zone list, like the one in Calendly
  function zonePicker(root, changed) {
    var btn = root.querySelector('.tz-btn'), label = btn.querySelector('span'), pop = root.querySelector('.tz-pop'),
      list = root.querySelector('ul'), input = root.querySelector('input'), all = null, shown = [], at = -1;
    var TOP = ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'Europe/London', 'Europe/Paris', 'Australia/Sydney', 'Asia/Dhaka'];
    var EXTRA = { 'America/New_York': 'usa united states et est florida virginia boston washington dc miami atlanta', 'America/Chicago': 'usa united states ct cst texas dallas houston austin frisco',
      'America/Denver': 'usa united states mt mst colorado', 'America/Phoenix': 'usa united states arizona', 'America/Los_Angeles': 'usa united states pt pst california san francisco seattle las vegas',
      'Europe/London': 'uk united kingdom england britain gmt bst manchester', 'Europe/Paris': 'france cet', 'Europe/Berlin': 'germany cet munich', 'Europe/Madrid': 'spain', 'Europe/Rome': 'italy',
      'Europe/Amsterdam': 'netherlands', 'Asia/Dhaka': 'bangladesh kushtia', 'Asia/Dubai': 'uae emirates abu dhabi', 'Australia/Sydney': 'australia nsw canberra', 'America/Toronto': 'canada ontario ottawa' };
    function part(z, style) {
      try {
        return new Intl.DateTimeFormat('en-US', { timeZone: z, timeZoneName: style }).formatToParts(new Date()).filter(function (p) { return p.type === 'timeZoneName'; })[0].value;
      } catch (e) { return ''; }
    }
    function minutes(z) {
      var m = part(z, 'longOffset').match(/([+-])(\d+):?(\d*)/);
      return m ? (m[1] === '-' ? -1 : 1) * (m[2] * 60 + (+m[3] || 0)) : 0;
    }
    function gmt(n) { var a = Math.abs(n); return 'GMT' + (n < 0 ? '-' : '+') + two(Math.floor(a / 60)) + ':' + two(a % 60); }
    function clock(z) { return new Date().toLocaleTimeString('en-US', { timeZone: z, hour: '2-digit', minute: '2-digit' }); }
    function name(z) { return z.replace(/_/g, ' '); }
    function setLabel() { label.textContent = gmt(minutes(zone)) + ' ' + name(zone); }
    function load() {
      var ids = [];
      try { ids = Intl.supportedValuesOf('timeZone'); } catch (e) { /* older browser: short list only */ }
      TOP.concat(Object.keys(EXTRA), [zone]).forEach(function (z) { if (ids.indexOf(z) < 0) ids.push(z); });
      all = ids.map(function (z) {
        var n = minutes(z), l = part(z, 'long');
        return { z: z, n: n, find: (name(z) + ' ' + l + ' ' + part(z, 'short') + ' ' + gmt(n) + ' ' + (EXTRA[z] || '')).toLowerCase() };
      }).sort(function (a, b) { return a.n - b.n || (a.z < b.z ? -1 : 1); });
    }
    function mark(i, scroll) {
      at = i;
      [].forEach.call(list.querySelectorAll('[role=option]'), function (o, k) {
        o.classList.toggle('on', k === i);
        if (k === i) { input.setAttribute('aria-activedescendant', o.id); if (scroll) list.scrollTop = o.offsetTop - list.clientHeight / 2 + o.offsetHeight / 2; }
      });
    }
    function render() {
      var q = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      list.innerHTML = ''; shown = [];
      function add(items, title) {
        if (title) { var t = document.createElement('li'); t.className = 'tz-head'; t.setAttribute('role', 'presentation'); t.textContent = title; list.appendChild(t); }
        items.forEach(function (it) {
          var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
          li.setAttribute('role', 'option'); li.id = list.id + shown.length; li.setAttribute('aria-selected', it.z === zone);
          a.textContent = gmt(it.n) + ' ' + name(it.z); b.textContent = clock(it.z);
          li.appendChild(a); li.appendChild(b); list.appendChild(li); shown.push(it);
        });
      }
      if (q.length) {
        var hits = all.filter(function (it) { return q.every(function (w) { return it.find.indexOf(w) > -1; }); });
        var score = function (it) { var w = it.find.split(/[ \/]+/); return q.filter(function (x) { return w.indexOf(x) > -1; }).length * 2 + (TOP.indexOf(it.z) > -1 ? 1 : 0); };
        hits.sort(function (a, b) { return score(b) - score(a); });
        add(hits);
        if (!hits.length) { var none = document.createElement('li'); none.className = 'tz-head'; none.textContent = 'No match. Try the nearest big city.'; list.appendChild(none); }
        list.scrollTop = 0; mark(hits.length ? 0 : -1);
      } else {
        add(TOP.map(function (z) { return all.filter(function (it) { return it.z === z; })[0]; }), 'Common time zones');
        add(all, 'All time zones');
        var k = shown.map(function (it) { return it.z; }).indexOf(zone); list.scrollTop = 0; mark(k, k >= TOP.length);
      }
    }
    function open(yes) {
      if (yes && !all) load();
      pop.hidden = !yes; btn.setAttribute('aria-expanded', yes ? 'true' : 'false');
      if (yes) { input.value = ''; input.focus({ preventScroll: true }); render(); }
    }
    function choose(i) { if (!shown[i]) return; setZone(shown[i].z); setLabel(); open(false); btn.focus({ preventScroll: true }); changed(); }
    btn.addEventListener('click', function () { open(pop.hidden); });
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (shown.length) mark((at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length, true); }
      else if (e.key === 'Enter') { e.preventDefault(); choose(at); }
      else if (e.key === 'Escape') { open(false); btn.focus(); }
    });
    list.addEventListener('mousedown', function (e) { if (e.target.closest('li')) e.preventDefault(); });
    list.addEventListener('click', function (e) { var li = e.target.closest('[role=option]'); if (li) choose([].indexOf.call(list.querySelectorAll('[role=option]'), li)); });
    document.addEventListener('click', function (e) { if (!pop.hidden && !root.contains(e.target)) open(false); });
    root.addEventListener('focusout', function (e) { if (e.relatedTarget && !root.contains(e.relatedTarget)) open(false); });
    setLabel();
  }

  // Backup calendar, used only where the Calendly calendar is blocked
  function drawCalendar() {
    var today = new Date(), picked = nextDay(), last = 3;
    var view = new Date(picked.getFullYear(), picked.getMonth(), 1);
    function ico(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
    box.innerHTML = '<div class="pcal"><div class="pcal-info"><h3>Book a one-on-one strategy call with Polas Ahmed</h3>' +
      '<p>' + ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>') + '<span>30 min</span></p>' +
      '<p>' + ico('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>') + '<span class="pcal-day"></span></p>' +
      '<p class="pcal-note">Free, with no obligation. We\'ll look at where your leads are leaking out and what to fix first, so you leave with a plan either way.</p></div>' +
      '<div class="pcal-main"><h4>Select a date and time</h4><div class="pcal-nav"><button type="button" aria-label="Previous month">' + ico('<path d="m15 6-6 6 6 6"/>') +
      '</button><span aria-live="polite"></span><button type="button" aria-label="Next month">' + ico('<path d="m9 6 6 6-6 6"/>') + '</button></div><div class="pcal-grid"></div>' +
      '<div class="pcal-zone"><b>Time zone</b><div class="tz"><button type="button" class="tz-btn" aria-haspopup="listbox" aria-expanded="false">' + ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>') + '<span></span>' + ico('<path d="m6 9 6 6 6-6"/>') + '</button>' +
      '<div class="tz-pop" hidden><ul role="listbox" aria-label="Time zones" id="' + boxId + 'Tz"></ul><input type="text" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="' + boxId + 'Tz" aria-label="Search for your city or time zone" placeholder="Type your city or time zone" autocomplete="off"></div></div></div></div>' +
      '<div class="pcal-side"><h4></h4><div class="pcal-slots"></div></div></div>';
    var nav = box.querySelectorAll('.pcal-nav button'), grid = box.querySelector('.pcal-grid'), list = box.querySelector('.pcal-slots');
    zonePicker(box.querySelector('.tz'), function () {
      picked = nextDay(); view = new Date(picked.getFullYear(), picked.getMonth(), 1); draw();
    });
    function draw() {
      var y = view.getFullYear(), m = view.getMonth(), n = new Date(y, m + 1, 0).getDate(), h = '';
      var ahead = (y - today.getFullYear()) * 12 + m - today.getMonth();
      box.querySelector('.pcal-nav span').textContent = view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      nav[0].disabled = ahead <= 0; nav[1].disabled = ahead >= last;
      ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach(function (d) { h += '<b>' + d + '</b>'; });
      for (var e = (view.getDay() + 6) % 7; e > 0; e--) h += '<span></span>';
      for (var k = 1; k <= n; k++) {
        var d = new Date(y, m, k);
        h += slotsOn(d).length ? '<button type="button" data-d="' + k + '" aria-pressed="' + (ymd(d) === ymd(picked)) + '" aria-label="' +
          d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + '">' + k + '</button>' : '<i>' + k + '</i>';
      }
      grid.innerHTML = h;
      box.querySelector('.pcal-day').textContent = picked.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
      box.querySelector('.pcal-side h4').textContent = picked.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
      list.innerHTML = ''; list.scrollTop = 0;
      slotsOn(picked).forEach(function (t) {
        var a = document.createElement('a'), l = new Date(t.getTime() + DHAKA).toISOString().slice(0, 19) + '+06:00';
        a.textContent = t.toLocaleTimeString('en-US', { timeZone: zone, hour: '2-digit', minute: '2-digit' });
        a.href = join(url.split('?')[0].replace(/\/$/, '') + '/' + l, 'month=' + ymd(picked).slice(0, 7) + '&date=' + ymd(picked) + '&timezone=' + encodeURIComponent(zone));
        a.target = '_blank'; a.rel = 'noopener';
        list.appendChild(a);
      });
    }
    nav[0].addEventListener('click', function () { view.setMonth(view.getMonth() - 1); draw(); });
    nav[1].addEventListener('click', function () { view.setMonth(view.getMonth() + 1); draw(); });
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      picked = new Date(view.getFullYear(), view.getMonth(), +b.getAttribute('data-d')); draw();
      var again = grid.querySelector('[aria-pressed=true]'); if (again) again.focus();
    });
    draw();
  }
  function load() {
    if (frame || page.hidden) return;
    frame = document.createElement('iframe');
    frame.loading = 'lazy';
    frame.title = 'Book a 30-minute strategy call on Calendly';
    var first = ymd(nextDay());   // open on the next call day so times show straight away
    frame.src = join(url, 'month=' + first.slice(0, 7) + '&date=' + first) + '&embed_type=Inline&primary_color=005ffd&embed_domain=' +
      encodeURIComponent(location.hostname || 'polasahmed.com');
    box.innerHTML = '';
    box.appendChild(frame);
  }
  window.addEventListener('hashchange', load);
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://calendly.com' || !frame || e.source !== frame.contentWindow) return;
    var d = e.data || {};
    if (d.event === 'calendly.page_height' && d.payload) {
      var h = parseInt(d.payload.height, 10);
      if (h > 300) frame.style.height = h + 'px';
    }
  });
  load();
}
mountCalendar('calBox', 'pg-contact', 'calOpen');
mountCalendar('aboutCalBox', 'pg-about', 'aboutCalOpen');
mountCalendar('svcCalBox', 'pg-services', 'svcCalOpen');
mountCalendar('csCalBox', 'pg-case-studies', 'csCalOpen');
mountCalendar('frCalBox', 'pg-freebies', 'frCalOpen');
mountCalendar('seoCalBox', 'pg-seo-aeo', 'seoCalOpen');
mountCalendar('gaCalBox', 'pg-google-ads', 'gaCalOpen');
mountCalendar('fbCalBox', 'pg-facebook-ads', 'fbCalOpen');
mountCalendar('wdCalBox', 'pg-website-design', 'wdCalOpen');
mountCalendar('reCalBox', 'pg-reel-editing', 'reCalOpen');
mountCalendar('w1CalBox', 'pg-local-business-marketing', 'w1CalOpen');
mountCalendar('w2CalBox', 'pg-online-store-marketing', 'w2CalOpen');
mountCalendar('w3CalBox', 'pg-clinic-marketing', 'w3CalOpen');
mountCalendar('cs1CalBox', 'pg-better-appliance-dmv', 'cs1CalOpen');
mountCalendar('cs2CalBox', 'pg-iv-better', 'cs2CalOpen');
mountCalendar('cs3CalBox', 'pg-legacy-rides', 'cs3CalOpen');
mountCalendar('cs4CalBox', 'pg-better-appliance-md', 'cs4CalOpen');
mountCalendar('cs5CalBox', 'pg-highclassrep', 'cs5CalOpen');
mountCalendar('cs6CalBox', 'pg-streetwearness', 'cs6CalOpen');
mountCalendar('cs7CalBox', 'pg-deluxeside', 'cs7CalOpen');
mountCalendar('cs8CalBox', 'pg-aqualuxe', 'cs8CalOpen');

/* Free audit and 90-day plan forms: send the details on WhatsApp instead of email */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-send-wa]');
    if (!b) return;
    var form = b.closest('form'), bad = [], lines = ['Hi Polas, I would like ' + form.getAttribute('data-offer') + '.'];
    [].forEach.call(form.querySelectorAll('input'), function (f) {
      var ok = f.value.trim() && f.checkValidity();
      f.classList.toggle('err', !ok); f.closest('.field').classList.toggle('has-err', !ok);
      if (!ok) bad.push(f);
      lines.push(form.querySelector('label[for="' + f.id + '"]').textContent.replace('*', '').trim() + ': ' + f.value.trim());
    });
    if (bad.length) { bad[0].focus(); return; }
    if (form.getAttribute('data-ask')) lines.push(form.getAttribute('data-ask') + ': ');
    form.querySelector('.form-success').classList.add('show');
    window.open('https://wa.me/8801764011198?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();

mountCalendar('lpCalBox', 'pg-locksmith-marketing', 'lpCalOpen');

/* Quick self-test on the "Who I Serve" pages */
(function () {
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('.qc'), function (q) {
    var boxes = q.querySelectorAll('input'), out = q.querySelector('output');
    function draw() {
      var n = q.querySelectorAll('input:checked').length, max = boxes.length;
      var t = n === max ? ['Very good work', 'You have the basics. Now it is time to grow what works.'] :
        n >= 3 ? ['A good start', 'You are close. Fix what is missing and more people can choose you.'] :
        n > 0 ? ['There is a lot to win', 'Every box you can\u2019t tick is a reason why people may choose someone else.'] :
        ['Tick what is true for you', 'It takes 30 seconds. Nobody sees your answers.'];
      out.innerHTML = '<b>' + n + ' of ' + max + '</b><strong>' + t[0] + '</strong><span>' + t[1] + '</span>';
    }
    q.addEventListener('change', draw); draw();
  });
})();

/* Missed-calls calculator on the locksmith page */
(function () {
  'use strict';
  var g = function (i) { return document.getElementById(i); };
  if (!g('lpCalc')) return;
  function update() {
    var c = +g('lcCalls').value, j = +g('lcJob').value, r = +g('lcRate').value;
    g('lcCallsO').textContent = c; g('lcJobO').textContent = '$' + j; g('lcRateO').textContent = r + '%';
    g('lcOut').textContent = '$' + Math.round(c * 52 / 12 * j * r / 100).toLocaleString('en-US');
  }
  ['lcCalls', 'lcJob', 'lcRate'].forEach(function (i) { g(i).addEventListener('input', update); });
  update();
})();


/* Enlarge a Search Console graph */
(function () {
  'use strict';
  var box = document.createElement('dialog');
  if (!box.showModal) return;
  box.className = 'gsc-view';
  box.innerHTML = '<img alt=""><div><span></span><button type="button" class="btn btn-dark btn-sm">Close</button></div>';
  document.body.appendChild(box);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.gsc-open');
    if (b) {
      var i = b.querySelector('img'), big = box.querySelector('img');
      big.src = i.src; big.alt = i.alt; box.querySelector('span').textContent = i.alt; box.showModal();
    } else if (box.open && (e.target === box || e.target.closest('.gsc-view .btn'))) box.close();
  });
})();
