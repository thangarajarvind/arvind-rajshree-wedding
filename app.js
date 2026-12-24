/* Arvind & Rajshree — wedding invitation */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ───────── CONFIG ───────── */
  const MUHURTHAM = new Date('2027-02-18T04:30:00+05:30');
  const RECEPTION_END = new Date('2027-02-19T21:00:00+05:30');
  const WHATSAPP = { Groom: '919442002917', Bride: '919442146757', Both: '919442002917' };
  const EVENTS = {
    muhurtham: {
      title: 'Arvind & Rajshree — Wedding Muhurtham',
      start: '20270217T230000Z', end: '20270218T003000Z',
      location: 'Arulmigu Sri Balathandayuthapani Swamy Temple, Elagampalayam, Sirumugai, Tamil Nadu',
      details: 'Muhurtham 4:30 AM – 6:00 AM IST. With love, the families of M. Thangaraj & T. Poornima and K. Balasundaram & B. Kalaiselvi.'
    },
    reception: {
      title: 'Arvind & Rajshree — Wedding Reception',
      start: '20270219T123000Z', end: '20270219T153000Z',
      location: 'K.V.R. Mahal, Karamadai, Mettupalayam Road, Coimbatore, Tamil Nadu',
      details: 'Reception 6:00 PM – 9:00 PM IST. We look forward to celebrating with you!'
    }
  };
  const MAPS = [
    'https://www.google.com/maps?q=Arulmigu+Sri+Balathandayuthapani+Swamy+Temple,+Elagampalayam,+Sirumugai&output=embed',
    'https://www.google.com/maps?q=K.V.R.+Mahal,+Karamadai,+Mettupalayam+Road,+Coimbatore&output=embed'
  ];

  /* ───────── MANDALA (generated SVG) ───────── */
  (function drawMandala() {
    const svg = $('#mandala');
    const ns = 'http://www.w3.org/2000/svg';
    const add = (tag, attrs, parent = svg) => {
      const e = document.createElementNS(ns, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      parent.appendChild(e); return e;
    };
    const g = add('g', { fill: 'none', stroke: 'currentColor', 'stroke-width': 1.1 });
    const ring = (count, r, len, w, rot = 0) => {
      for (let i = 0; i < count; i++) {
        const a = (360 / count) * i + rot;
        add('path', {
          d: `M0,${-r} C${w},${-r - len * .4} ${w * .6},${-r - len * .85} 0,${-r - len} C${-w * .6},${-r - len * .85} ${-w},${-r - len * .4} 0,${-r}Z`,
          transform: `rotate(${a})`
        }, g);
      }
    };
    [88, 96, 150, 172, 192].forEach((r, i) => add('circle', { r, 'stroke-dasharray': i % 2 ? '2 5' : '' }, g));
    ring(16, 96, 52, 16);
    ring(16, 100, 34, 9, 11.25);
    ring(32, 150, 20, 5);
    for (let i = 0; i < 48; i++) add('circle', { r: 2.2, cx: 0, cy: -182, transform: `rotate(${i * 7.5})`, fill: 'currentColor', stroke: 'none' }, g);
  })();

  /* ───────── PETAL SHOWER (canvas) ───────── */
  const cvs = $('#petals'), ctx = cvs.getContext('2d');
  let parts = [], raf = null, last = 0;
  const COLORS = ['#f6f0e4', '#fffaf0', '#f2a23a', '#e8892b', '#c9363c', '#e7c46f'];
  const fit = () => { cvs.width = innerWidth * devicePixelRatio; cvs.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); };
  fit(); addEventListener('resize', fit);
  function spawn(n, x, y) {
    for (let i = 0; i < n; i++) {
      const jasmine = Math.random() < .45;
      parts.push({
        x: x ?? Math.random() * innerWidth, y: y ?? -20 - Math.random() * 200,
        vx: (Math.random() - .5) * (x != null ? 6 : 1.4), vy: x != null ? -Math.random() * 6 - 2 : Math.random() * 1.6 + 1,
        r: Math.random() * Math.PI * 2, vr: (Math.random() - .5) * .08, s: Math.random() * 6 + 6,
        c: jasmine ? '#fffaf0' : COLORS[2 + (Math.random() * 4 | 0)], jasmine, w: Math.random() * 6, life: 1
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function drawPetal(p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.max(0, p.life);
    if (p.jasmine) { // five-petal jasmine
      ctx.fillStyle = p.c; ctx.strokeStyle = '#e8d8bb'; ctx.lineWidth = .6;
      for (let k = 0; k < 5; k++) { ctx.rotate(Math.PI * 2 / 5); ctx.beginPath(); ctx.ellipse(0, -p.s * .45, p.s * .22, p.s * .45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = '#e7c46f'; ctx.beginPath(); ctx.arc(0, 0, p.s * .12, 0, 7); ctx.fill();
    } else { // marigold / rose petal
      ctx.fillStyle = p.c; ctx.beginPath();
      ctx.moveTo(0, -p.s * .6); ctx.bezierCurveTo(p.s * .5, -p.s * .5, p.s * .4, p.s * .4, 0, p.s * .5);
      ctx.bezierCurveTo(-p.s * .4, p.s * .4, -p.s * .5, -p.s * .5, 0, -p.s * .6); ctx.fill();
    }
    ctx.restore();
  }
  function tick(t) {
    const dt = Math.min(32, t - (last || t)) / 16.7; last = t;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts.forEach(p => {
      p.w += .04 * dt; p.vy += (p.vy < 1.6 ? .12 : 0) * dt;
      p.x += (p.vx + Math.sin(p.w) * .7) * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.vx *= .99;
      if (p.y > innerHeight * .75) p.life -= .02 * dt;
      drawPetal(p);
    });
    parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 30);
    if (parts.length) raf = requestAnimationFrame(tick); else { raf = null; last = 0; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  const shower = (n = 90) => { if (!reduceMotion) spawn(n); };

  /* ───────── TEMPLE BELL (Web Audio, no file needed) ───────── */
  function bell() {
    if (!$('#soundToggle').checked) return;
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const ring = (when) => {
        const out = ac.createGain(); out.connect(ac.destination);
        out.gain.setValueAtTime(.0001, when); out.gain.exponentialRampToValueAtTime(.35, when + .01); out.gain.exponentialRampToValueAtTime(.0001, when + 4.5);
        [[523, 1], [1046, .5], [1380, .35], [2093, .2], [2740, .12]].forEach(([f, a]) => {
          const o = ac.createOscillator(), g = ac.createGain();
          o.frequency.value = f; o.type = 'sine'; g.gain.value = a;
          o.connect(g).connect(out); o.start(when); o.stop(when + 4.6);
        });
      };
      ring(ac.currentTime); ring(ac.currentTime + .9);
    } catch (e) { /* audio unsupported */ }
  }

  /* ───────── INTRO ───────── */
  const intro = $('#intro'), env = $('#envelope');
  function openInvite() {
    if (env.classList.contains('open')) return;
    env.classList.add('open'); $('#introHint').style.opacity = 0; bell();
    setTimeout(() => {
      intro.classList.add('gone'); document.body.classList.remove('locked');
      $('#main').classList.add('show'); $('#nav').classList.add('show'); shower(140);
      revealCheck();
    }, reduceMotion ? 200 : 2300);
  }
  $('#seal').addEventListener('click', openInvite);
  env.addEventListener('click', openInvite);
  // Skip intro via ?skip (handy while editing)
  if (location.search.includes('skip') || location.hash) { intro.classList.add('gone'); document.body.classList.remove('locked'); $('#main').classList.add('show'); $('#nav').classList.add('show'); }

  /* ───────── COUNTDOWN ───────── */
  const pad = n => String(n).padStart(2, '0');
  function countdown() {
    const now = new Date(), diff = MUHURTHAM - now;
    if (diff <= 0) {
      $('#countdown').innerHTML = now < RECEPTION_END ? '<p class="script" style="font-size:2.4rem;color:var(--maroon)">The celebrations are on!</p>' : '<p class="script" style="font-size:2.4rem;color:var(--maroon)">Happily married ❤</p>';
      $('#countdownLabel').textContent = 'Thank you for your blessings';
      return clearInterval(cdTimer);
    }
    const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
    $('#cd-d').textContent = d; $('#cd-h').textContent = pad(h); $('#cd-m').textContent = pad(m); $('#cd-s').textContent = pad(s);
  }
  const cdTimer = setInterval(countdown, 1000); countdown();

  /* ───────── LOCAL TIME ZONE NOTE ───────── */
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (tz !== 'Asia/Calcutta' && tz !== 'Asia/Kolkata') {
    $$('.event-local').forEach(el => {
      const s = new Date(el.dataset.start), e = new Date(el.dataset.end);
      const day = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).format(s);
      const t = d => new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(d);
      const zone = new Intl.DateTimeFormat(undefined, { timeZoneName: 'short' }).formatToParts(s).find(p => p.type === 'timeZoneName')?.value || '';
      el.textContent = `Your time: ${day}, ${t(s)} – ${t(e)} ${zone}`;
    });
  }

  /* ───────── CALENDAR ───────── */
  $$('.cal-btn').forEach(btn => btn.addEventListener('click', () => {
    const ev = EVENTS[btn.dataset.ics];
    const existing = btn.parentElement.nextElementSibling;
    if (existing?.classList.contains('cal-menu')) return existing.remove();
    const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title)}&dates=${ev.start}/${ev.end}&details=${encodeURIComponent(ev.details)}&location=${encodeURIComponent(ev.location)}`;
    const menu = document.createElement('div');
    menu.className = 'cal-menu';
    menu.innerHTML = `<a href="${gcal}" target="_blank" rel="noopener">Google Calendar</a><button type="button">Apple / Outlook (.ics)</button>`;
    btn.parentElement.after(menu);
    menu.querySelector('button').addEventListener('click', () => {
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ArvindRajshree//Wedding//EN', 'BEGIN:VEVENT',
        `UID:${btn.dataset.ics}-arvind-rajshree-2027`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
        `DTSTART:${ev.start}`, `DTEND:${ev.end}`, `SUMMARY:${ev.title}`, `DESCRIPTION:${ev.details}`, `LOCATION:${ev.location.replace(/,/g, '\\,')}`,
        'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Reminder', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })), download: `${btn.dataset.ics}.ics` });
      a.click(); toast('Calendar file downloaded'); menu.remove();
    });
  }));

  /* ───────── MAP TABS ───────── */
  $$('.venue-tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.venue-tabs button').forEach(x => x.classList.toggle('active', x === b));
    $('#mapFrame').src = MAPS[b.dataset.map];
  }));

  /* ───────── RITUAL FLIP (touch) ───────── */
  $$('.ritual').forEach(r => r.addEventListener('click', () => r.classList.toggle('flip')));

  /* ───────── RSVP → WhatsApp ───────── */
  $('#rsvpForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const events = f.getAll('events');
    const msg = `Vanakkam! 🙏\nRSVP for Arvind & Rajshree's wedding\n\nName: ${f.get('name')}\nGuests: ${f.get('count')}\nAttending: ${events.length ? events.join(', ') : 'Unable to attend — sending blessings'}\n${f.get('note') ? `Note: ${f.get('note')}` : ''}`;
    window.open(`https://wa.me/${WHATSAPP[f.get('side')]}?text=${encodeURIComponent(msg.trim())}`, '_blank', 'noopener');
    shower(80); toast('Thank you! Opening WhatsApp…');
  });

  /* ───────── BLESSINGS WALL (stored locally in this browser) ───────── */
  const KEY = 'ar-wishes';
  const wall = $('#wishWall');
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function renderWishes() {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    wall.innerHTML = list.length ? list.slice().reverse().map((w, i) =>
      `<div class="wish" style="--r:${((i * 37) % 7) - 3}deg;animation-delay:${-i * .7}s"><p>“${esc(w.msg)}”</p><b>${esc(w.from)}</b></div>`).join('')
      : '<p class="wish-empty">Be the first to tie a wish for the couple ✨</p>';
  }
  $('#wishForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    list.push({ from: f.get('from').trim(), msg: f.get('msg').trim(), at: Date.now() });
    localStorage.setItem(KEY, JSON.stringify(list));
    e.target.reset(); renderWishes(); shower(50); toast('Your wish has been tied 🎐');
  });
  renderWishes();

  /* ───────── SHARE ───────── */
  $('#shareBtn').addEventListener('click', async () => {
    const data = { title: 'Arvind & Rajshree · Wedding', text: 'You are invited to the wedding of Arvind & Rajshree — 18 Feb 2027 🌸', url: location.href.split('?')[0] };
    if (navigator.share) { try { await navigator.share(data); } catch (e) {} }
    else { await navigator.clipboard?.writeText(data.url); toast('Link copied'); }
  });

  /* ───────── NAV, PROGRESS, REVEAL ───────── */
  const nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
  burger.addEventListener('click', () => { burger.classList.toggle('x'); links.classList.toggle('open'); });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('x'); links.classList.remove('open'); }));
  const sections = $$('main section[id]');
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    $('#progress').style.width = (y / h * 100) + '%';
    nav.classList.toggle('solid', y > 40);
    let cur = '';
    sections.forEach(s => { if (s.offsetTop - 120 <= y) cur = s.id; });
    $$('#navLinks a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  function revealCheck() { $$('.reveal:not(.in)').forEach(el => io.observe(el)); }
  revealCheck();

  // Tap the monogram for a petal blessing
  $('.monogram-wrap').addEventListener('click', e => { if (!reduceMotion) spawn(40, e.clientX, e.clientY); });

  /* ───────── TOAST ───────── */
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600); }
})();
