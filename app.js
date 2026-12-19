const $ = id => document.getElementById(id);
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== Text (EN / ID) ===== */
const L = {
en:{
 tag:'A small space to redirect your attention for a while, until the urge passes.',
 disc:'Calm Space is a distraction tool, not a replacement for professional support. If you\'re in crisis, tap <strong>Need help?</strong> for hotlines in 8 countries, or visit <strong>findahelpline.com</strong>.',
 need:'I need a distraction right now', plan:'📋 My plan & contacts', mood:'Optional — how are you feeling right now? (stored only on your device)',
 again:'Try another one', back:'Back', helpedQ:'Did this help?', thanks:'Thanks, noted.', help:'Need help?', exit:'✕ Quick exit', reset:'reset', close:'Close', save:'Save', saved:'Saved ✓',
 helpTitle:'Need to talk to someone?', hotlines:'Crisis lines by country', other:'Not listed? Visit <strong>findahelpline.com</strong>. In immediate danger, call your local emergency number.',
 myContacts:'My people', myThings:'Things that help me', callName:'Call',
 planTitle:'My plan & contacts', planHint:'Saved only on this device. Add people you trust and things that help.', name:'Name', phone:'Phone number', things:'Things that help me (e.g. walk outside, drink water, play music)',
 tDone:'10 minutes passed. Urges usually fade by now. How do you feel?', t1:'Stay with it. Urges rise and fall like waves.', t2:'You\'re doing well. Keep going, it\'s getting lighter.', t3:'Almost there. Just a little more.',
 a_breathing:'🫁 4-7-8 Breathing', a_box:'🔲 Box Breathing', a_doodle:'✍️ Free Doodle', a_memory:'🧩 Match the Pairs', a_grounding:'🖐️ 5-4-3-2-1 Grounding', a_music:'🎵 Calming Sounds', a_bubbles:'🫧 Pop the Bubbles', a_particles:'✨ Light Painting', a_instrument:'🎹 Tap a Tune', a_blocks:'🧱 Stack Blocks', a_worry:'📝 Worry Jar', a_stars:'⭐ Catch Falling Stars', a_sand:'🏜️ Zen Sand',
 b478:'Breathe in for 4 seconds, hold for 7, breathe out for 8.', bbox:'Breathe in 4, hold 4, out 4, hold 4. Repeat.', ready:'Get ready', in:'Breathe in', hold:'Hold', out:'Breathe out',
 clear:'Clear all', pairs:' pairs found', pairsOf:' of ', allPairs:'All pairs found ✨',
 g1:'5 things you can SEE around you', g2:'4 things you can HEAR', g3:'3 things you can FEEL through touch', g4:'2 things you can SMELL', g5:'1 good thing about yourself', gName:'Name', gPh:'Write here (not saved anywhere)', next:'Next', done:'Done', gEnd:'Good. Slowly, you\'re coming back to the present. 🌿',
 rain:'🌧️ Rain', ocean:'🌊 Ocean', hum:'🎶 Soft hum', stop:'⏹ Stop', vol:'Volume', soundHint:'Sounds are generated on your device, no internet needed.',
 tap:'Tap a tile to hear a soft tone.', addB:'Add a block', resetB:'Reset', worryHint:'Write down whatever\'s on your mind, then let it go. This text is never saved anywhere.', worryPh:'Write here...', letGo:'Let it go', sandHint:'Drag to draw lines in the sand.'
},
id:{
 tag:'Ruang kecil untuk mengalihkan perhatianmu sebentar, sampai dorongannya lewat.',
 disc:'Calm Space adalah alat pengalih perhatian, bukan pengganti bantuan profesional. Kalau kamu sedang krisis, tekan <strong>Butuh bantuan?</strong> untuk nomor darurat dari 8 negara, atau buka <strong>findahelpline.com</strong>.',
 need:'Aku butuh pengalih perhatian sekarang', plan:'📋 Rencana & kontak saya', mood:'Opsional — bagaimana perasaanmu sekarang? (disimpan hanya di perangkatmu)',
 again:'Coba yang lain', back:'Kembali', helpedQ:'Apakah ini membantu?', thanks:'Terima kasih, dicatat.', help:'Butuh bantuan?', exit:'✕ Keluar cepat', reset:'ulang', close:'Tutup', save:'Simpan', saved:'Tersimpan ✓',
 helpTitle:'Perlu bicara dengan seseorang?', hotlines:'Nomor krisis per negara', other:'Negaramu tidak ada? Buka <strong>findahelpline.com</strong>. Kalau dalam bahaya langsung, hubungi nomor darurat setempat.',
 myContacts:'Orang-orang saya', myThings:'Hal yang membantu saya', callName:'Telepon',
 planTitle:'Rencana & kontak saya', planHint:'Hanya disimpan di perangkat ini. Tambahkan orang yang kamu percaya dan hal-hal yang membantu.', name:'Nama', phone:'Nomor telepon', things:'Hal yang membantu saya (mis. jalan keluar, minum air, dengar musik)',
 tDone:'10 menit sudah lewat. Dorongan biasanya sudah mereda. Bagaimana perasaanmu?', t1:'Bertahanlah. Dorongan naik dan turun seperti ombak.', t2:'Kamu hebat. Lanjut terus, mulai terasa lebih ringan.', t3:'Sedikit lagi. Tinggal sebentar.',
 a_breathing:'🫁 Napas 4-7-8', a_box:'🔲 Napas Kotak', a_doodle:'✍️ Coret-coret Bebas', a_memory:'🧩 Cocokkan Pasangan', a_grounding:'🖐️ Grounding 5-4-3-2-1', a_music:'🎵 Suara Menenangkan', a_bubbles:'🫧 Pecahkan Gelembung', a_particles:'✨ Lukis Cahaya', a_instrument:'🎹 Mainkan Nada', a_blocks:'🧱 Susun Balok', a_worry:'📝 Toples Kekhawatiran', a_stars:'⭐ Tangkap Bintang Jatuh', a_sand:'🏜️ Pasir Zen',
 b478:'Tarik napas 4 detik, tahan 7, buang 8.', bbox:'Tarik 4, tahan 4, buang 4, tahan 4. Ulangi.', ready:'Bersiap', in:'Tarik napas', hold:'Tahan', out:'Buang napas',
 clear:'Hapus semua', pairs:' pasang ditemukan', pairsOf:' dari ', allPairs:'Semua pasangan ditemukan ✨',
 g1:'5 hal yang bisa kamu LIHAT di sekitarmu', g2:'4 hal yang bisa kamu DENGAR', g3:'3 hal yang bisa kamu RASAKAN lewat sentuhan', g4:'2 hal yang bisa kamu CIUM', g5:'1 hal baik tentang dirimu', gName:'Sebutkan', gPh:'Tulis di sini (tidak disimpan)', next:'Lanjut', done:'Selesai', gEnd:'Bagus. Pelan-pelan, kamu kembali ke saat ini. 🌿',
 rain:'🌧️ Hujan', ocean:'🌊 Ombak', hum:'🎶 Dengung lembut', stop:'⏹ Berhenti', vol:'Volume', soundHint:'Suara dibuat langsung di perangkatmu, tidak perlu internet.',
 tap:'Ketuk kotak untuk mendengar nada lembut.', addB:'Tambah balok', resetB:'Ulang', worryHint:'Tulis apa pun yang ada di pikiranmu, lalu lepaskan. Tulisan ini tidak disimpan.', worryPh:'Tulis di sini...', letGo:'Lepaskan', sandHint:'Geser untuk menggambar garis di pasir.'
}};

const HOTLINES = [
 {c:{en:'Indonesia',id:'Indonesia'}, l:[{n:'Healing119 (Kemenkes)', show:'119 → ext 8', tel:'119'}]},
 {c:{en:'Malaysia',id:'Malaysia'}, l:[{n:'Talian HEAL', show:'15555', tel:'15555'},{n:'Befrienders KL', show:'03-7627 2929', tel:'0376272929'}]},
 {c:{en:'Singapore',id:'Singapura'}, l:[{n:'Samaritans of Singapore', show:'1767', tel:'1767'},{n:'mindline', show:'1771', tel:'1771'}]},
 {c:{en:'Australia',id:'Australia'}, l:[{n:'Lifeline', show:'13 11 14', tel:'131114'}]},
 {c:{en:'United Kingdom',id:'Inggris Raya'}, l:[{n:'Samaritans', show:'116 123', tel:'116123'}]},
 {c:{en:'United States',id:'Amerika Serikat'}, l:[{n:'988 Suicide & Crisis Lifeline', show:'988', tel:'988'}]},
 {c:{en:'Canada',id:'Kanada'}, l:[{n:'9-8-8 Suicide Crisis Helpline', show:'9-8-8', tel:'988'}]},
 {c:{en:'India',id:'India'}, l:[{n:'Tele-MANAS', show:'14416', tel:'14416'}]}
];

let lang = store.get('cs-lang', (navigator.language||'id').toLowerCase().startsWith('id') ? 'id' : 'en');
const t = k => (L[lang][k] !== undefined ? L[lang][k] : L.en[k]) || k;

function applyLang(){
  document.documentElement.lang = lang;
  $('langBtn').textContent = lang === 'id' ? 'EN' : 'ID';
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
  document.querySelectorAll('[data-i18n-html]').forEach(e => e.innerHTML = t(e.dataset.i18nHtml));
  document.querySelectorAll('[data-i18n-ph]').forEach(e => e.placeholder = t(e.dataset.i18nPh));
}
$('langBtn').addEventListener('click', () => {
  lang = lang === 'id' ? 'en' : 'id'; store.set('cs-lang', lang); applyLang();
  if(currentId) openActivity(currentId);
  if(tEnd) tick();
});

/* ===== Theme, exit ===== */
function setTheme(th){ document.documentElement.dataset.theme = th; $('themeBtn').textContent = th === 'dark' ? '☀️' : '🌙'; store.set('cs-theme', th); }
setTheme(store.get('cs-theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
$('exitBtn').addEventListener('click', () => location.replace('https://www.google.com'));

/* ===== Mood ===== */
document.querySelectorAll('#moodRow button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('#moodRow button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const log = store.get('cs-mood', []); log.push({m:btn.dataset.mood, at:Date.now()}); store.set('cs-mood', log.slice(-50));
}));

/* ===== 10-minute wait timer ===== */
const WAIT = 10*60*1000; let tEnd = null, tInt = null;
function tick(){
  const rem = tEnd - Date.now(), el = WAIT - Math.max(rem, 0);
  if(rem <= 0){ clearInterval(tInt); $('timerTxt').textContent = '✅'; $('timerMsg').textContent = t('tDone'); return; }
  const s = Math.ceil(rem/1000);
  $('timerTxt').textContent = String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
  $('timerMsg').textContent = t(el < 3*60000 ? 't1' : el < 6*60000 ? 't2' : 't3');
}
function startTimer(){
  if(tEnd) return;
  tEnd = Date.now() + WAIT; $('timerBar').style.display = 'block'; tick(); tInt = setInterval(tick, 1000);
}
$('timerReset').addEventListener('click', () => { clearInterval(tInt); tEnd = null; $('timerBar').style.display = 'none'; });

/* ===== Help & plan ===== */
function renderHelp(){
  const plan = store.get('cs-plan', {c:[], things:''});
  let h = '';
  const cs = (plan.c || []).filter(x => x.p);
  if(cs.length || plan.things){
    h += '<div class="hl"><b>' + t('myContacts') + '</b>';
    cs.forEach(x => h += '<br>' + esc(x.n || '') + ' — <a href="tel:' + esc(x.p.replace(/[^\d+]/g,'')) + '">' + t('callName') + ' ' + esc(x.p) + '</a>');
    h += '</div>';
    if(plan.things) h += '<div class="hl"><b>' + t('myThings') + '</b><br>' + esc(plan.things).replace(/\n/g,'<br>') + '</div>';
  }
  $('myPlanView').innerHTML = h;
  $('hotlineList').innerHTML = HOTLINES.map(g => '<div class="hl"><b>' + g.c[lang] + '</b>' +
    g.l.map(x => '<br>' + esc(x.n) + ': <a href="tel:' + x.tel + '">' + esc(x.show) + '</a>').join('') + '</div>').join('');
}
$('helpFab').addEventListener('click', () => { renderHelp(); $('helpModal').classList.remove('hidden'); });
$('closeHelp').addEventListener('click', () => $('helpModal').classList.add('hidden'));
$('helpModal').addEventListener('click', e => { if(e.target === $('helpModal')) $('helpModal').classList.add('hidden'); });
$('planBtn').addEventListener('click', () => {
  const p = store.get('cs-plan', {c:[], things:''}); const c = p.c || [];
  $('n1').value = (c[0]||{}).n || ''; $('p1').value = (c[0]||{}).p || '';
  $('n2').value = (c[1]||{}).n || ''; $('p2').value = (c[1]||{}).p || '';
  $('things').value = p.things || ''; $('savePlan').textContent = t('save');
  $('planModal').classList.remove('hidden');
});
$('savePlan').addEventListener('click', () => {
  store.set('cs-plan', {c:[{n:$('n1').value.trim(), p:$('p1').value.trim()},{n:$('n2').value.trim(), p:$('p2').value.trim()}], things:$('things').value.trim()});
  $('savePlan').textContent = t('saved');
});
$('closePlan').addEventListener('click', () => $('planModal').classList.add('hidden'));
$('planModal').addEventListener('click', e => { if(e.target === $('planModal')) $('planModal').classList.add('hidden'); });

/* ===== Navigation, weighted pick ===== */
const IDS = ['breathing','box','doodle','memory','grounding','music','bubbles','particles','instrument','blocks','worry','stars','sand'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let activeCleanup = null, currentId = null;
function runCleanup(){ if(activeCleanup){ try{ activeCleanup(); }catch(e){} activeCleanup = null; } }
function pick(excl){
  const score = store.get('cs-score', {});
  const pool = IDS.filter(i => i !== excl && !(reduce && (i === 'stars' || i === 'particles')));
  const w = pool.map(i => 1 + Math.max(0, score[i] || 0));
  let r = Math.random() * w.reduce((a,b) => a+b, 0);
  for(let i = 0; i < pool.length; i++){ r -= w[i]; if(r <= 0) return pool[i]; }
  return pool[0];
}
function openActivity(id){
  runCleanup(); currentId = id; startTimer();
  $('screen-home').classList.add('hidden'); $('screen-activity').classList.remove('hidden');
  $('activityTitle').textContent = t('a_' + id); $('activityBody').innerHTML = '';
  $('yesBtn').disabled = $('noBtn').disabled = false; $('helpedQ').textContent = t('helpedQ');
  RENDERERS[id]($('activityBody'), c => activeCleanup = c);
}
$('shuffleBtn').addEventListener('click', () => openActivity(pick(null)));
$('shuffleAgainBtn').addEventListener('click', () => openActivity(pick(currentId)));
$('backHomeBtn').addEventListener('click', () => { runCleanup(); currentId = null; $('screen-activity').classList.add('hidden'); $('screen-home').classList.remove('hidden'); });
function vote(d){
  const s = store.get('cs-score', {}); s[currentId] = (s[currentId] || 0) + d; store.set('cs-score', s);
  $('helpedQ').textContent = t('thanks'); $('yesBtn').disabled = $('noBtn').disabled = true;
}
$('yesBtn').addEventListener('click', () => vote(1));
$('noBtn').addEventListener('click', () => vote(-1));

/* ===== Activities ===== */
function breath(phases, hintKey){
  return (c, reg) => {
    c.innerHTML = '<div class="breath-wrap"><div class="breath-circle" id="bc">' + t('ready') + '</div><p class="tag" style="margin-top:60px;text-align:center">' + t(hintKey) + '</p></div>';
    const circle = $('bc'); let i = 0, timer;
    function cycle(){
      const p = phases[i % phases.length];
      if(!p.hold) circle.style.transitionDuration = p.dur + 'ms';
      circle.className = 'breath-circle ' + p.cls; circle.textContent = t(p.k);
      i++; timer = setTimeout(cycle, p.dur);
    }
    timer = setTimeout(cycle, 300);
    reg(() => clearTimeout(timer));
  };
}

function canvasPos(cv, e){ const r = cv.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; return {x:p.clientX - r.left, y:p.clientY - r.top}; }
function dragCanvas(cv, onStart, onMove){
  let on = false;
  const s = e => { e.preventDefault(); on = true; const p = canvasPos(cv, e); onStart(p); };
  const m = e => { if(!on) return; e.preventDefault(); onMove(canvasPos(cv, e)); };
  const en = () => on = false;
  cv.addEventListener('mousedown', s); cv.addEventListener('mousemove', m); window.addEventListener('mouseup', en);
  cv.addEventListener('touchstart', s, {passive:false}); cv.addEventListener('touchmove', m, {passive:false}); cv.addEventListener('touchend', en);
  return () => window.removeEventListener('mouseup', en);
}

/* ===== Sound effects & visual bursts ===== */
let sfxAC = null;
function ac(){ if(!sfxAC) sfxAC = new (window.AudioContext || window.webkitAudioContext)(); if(sfxAC.state === 'suspended') sfxAC.resume(); return sfxAC; }
function closeSfx(){ if(sfxAC){ sfxAC.close(); sfxAC = null; } }
function tone(freq, type, dur, vol, delay, from){
  const a = ac(), t0 = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(from || freq, t0);
  if(from) o.frequency.exponentialRampToValueAtTime(freq, t0 + .12);
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + dur + .05);
}
const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
function popSound(size){
  const f = Math.max(380, 1000 - size*8);            // bigger bubble = deeper pop
  tone(f, 'sine', .35, .16, 0, f*1.35);                // soft "bloop" that settles down
  tone(f*2, 'sine', .25, .04, .02);                    // gentle shimmer
  const a = ac(), b = a.createBuffer(1, a.sampleRate*.05, a.sampleRate), d = b.getChannelData(0);
  for(let i = 0; i < d.length; i++) d[i] = (Math.random()*2 - 1) * (1 - i/d.length);
  const s = a.createBufferSource(), lp = a.createBiquadFilter(), g = a.createGain();
  lp.type = 'lowpass'; lp.frequency.value = 2500; g.gain.value = .05; s.buffer = b; s.connect(lp); lp.connect(g); g.connect(a.destination); s.start();
}
function chime(){
  const n = PENTA[Math.floor(Math.random()*PENTA.length)];
  tone(n, 'sine', .9, .13); tone(n*1.5, 'triangle', .7, .05, .07); tone(n*2, 'sine', .6, .05, .14);
}
function popFx(field, el){
  const fr = field.getBoundingClientRect(), r = el.getBoundingClientRect();
  const cx = r.left - fr.left + r.width/2, cy = r.top - fr.top + r.height/2;
  el.style.pointerEvents = 'none';
  el.animate([{transform:'scale(1)',opacity:.85},{transform:'scale(1.25)',opacity:.5,offset:.4},{transform:'scale(1.5)',opacity:0}], {duration:300, easing:'ease-out', fill:'forwards'});
  if(reduce) return;
  for(let i = 0; i < 8; i++){
    const d = document.createElement('div'), a = i/8*Math.PI*2, dist = r.width*.7 + 10;
    d.style.cssText = 'position:absolute;width:6px;height:6px;border-radius:50%;background:#8fcbc1;pointer-events:none;left:' + (cx-3) + 'px;top:' + (cy-3) + 'px';
    field.appendChild(d);
    d.animate([{transform:'translate(0,0) scale(1)',opacity:.9},{transform:'translate(' + Math.cos(a)*dist + 'px,' + Math.sin(a)*dist + 'px) scale(.2)',opacity:0}], {duration:450, easing:'ease-out', fill:'forwards'}).onfinish = () => d.remove();
  }
}
function starFx(field, el){
  const fr = field.getBoundingClientRect(), r = el.getBoundingClientRect();
  el.style.animation = 'none'; el.style.top = (r.top - fr.top) + 'px'; el.style.pointerEvents = 'none'; el.textContent = '✨';
  el.animate([{transform:'scale(1)',opacity:1},{transform:'scale(2.2) rotate(40deg)',opacity:0}], {duration:500, easing:'ease-out', fill:'forwards'}).onfinish = () => el.remove();
}

const RENDERERS = {
  breathing: breath([{k:'in',cls:'grow',dur:4000},{k:'hold',cls:'grow',dur:7000,hold:1},{k:'out',cls:'shrink',dur:8000}], 'b478'),
  box: breath([{k:'in',cls:'grow',dur:4000},{k:'hold',cls:'grow',dur:4000,hold:1},{k:'out',cls:'shrink',dur:4000},{k:'hold',cls:'shrink',dur:4000,hold:1}], 'bbox'),

  doodle(c, reg){
    c.innerHTML = '<div class="color-row" id="cr"></div><canvas class="cv" id="cv" style="background:#fff"></canvas><button class="ghost-btn" id="clr">' + t('clear') + '</button>';
    const cv = $('cv'), ctx = cv.getContext('2d'); cv.width = cv.clientWidth; cv.height = cv.clientHeight;
    let color = '#7C6FE0';
    ['#7C6FE0','#A7D8D0','#F2B880','#E0637A','#2E2A45'].forEach((col, i) => {
      const d = document.createElement('div'); d.className = 'color-dot' + (i ? '' : ' selected'); d.style.background = col;
      d.addEventListener('click', () => { color = col; document.querySelectorAll('.color-dot').forEach(x => x.classList.remove('selected')); d.classList.add('selected'); });
      $('cr').appendChild(d);
    });
    const off = dragCanvas(cv, p => { ctx.beginPath(); ctx.moveTo(p.x, p.y); },
      p => { ctx.lineTo(p.x, p.y); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(); });
    $('clr').addEventListener('click', () => ctx.clearRect(0, 0, cv.width, cv.height));
    reg(off);
  },

  memory(c, reg){
    const em = ['🌙','🌊','🍃','🌸','☁️','🦋'], deck = em.concat(em).sort(() => Math.random() - .5);
    c.innerHTML = '<div class="memory-grid" id="mg"></div><p class="tag" id="ms" style="margin-top:12px">0' + t('pairsOf') + em.length + t('pairs') + '</p>';
    let fl = [], m = 0, lock = false; const tos = [];
    deck.forEach(e => {
      const card = document.createElement('div'); card.className = 'memory-card'; card.dataset.e = e; card.textContent = e;
      card.addEventListener('click', () => {
        if(lock || card.classList.contains('flipped') || card.classList.contains('matched')) return;
        card.classList.add('flipped'); fl.push(card);
        if(fl.length === 2){
          lock = true;
          tos.push(setTimeout(() => {
            if(fl[0].dataset.e === fl[1].dataset.e){ fl.forEach(x => x.classList.add('matched')); m++;
              $('ms').textContent = m === em.length ? t('allPairs') : m + t('pairsOf') + em.length + t('pairs'); }
            else fl.forEach(x => x.classList.remove('flipped'));
            fl = []; lock = false;
          }, 650));
        }
      });
      $('mg').appendChild(card);
    });
    reg(() => tos.forEach(clearTimeout));
  },

  grounding(c, reg){
    let i = 0;
    function render(){
      const k = 5 - i;
      c.innerHTML = '<p style="font-size:15px"><strong>' + k + '.</strong> ' + t('gName') + ' ' + t('g' + (i+1)) + ':</p><textarea placeholder="' + esc(t('gPh')) + '"></textarea><button class="ghost-btn" id="gn">' + t(i < 4 ? 'next' : 'done') + '</button>';
      $('gn').addEventListener('click', () => { i++; if(i < 5) render(); else c.innerHTML = '<p style="font-size:15px">' + t('gEnd') + '</p>'; });
    }
    render(); reg(() => {});
  },

  music(c, reg){
    c.innerHTML = '<p class="tag">' + t('soundHint') + '</p><button class="ghost-btn" data-s="rain">' + t('rain') + '</button><button class="ghost-btn" data-s="ocean">' + t('ocean') + '</button><button class="ghost-btn" data-s="hum">' + t('hum') + '</button><button class="ghost-btn" id="sstop">' + t('stop') + '</button><p class="tag" style="margin-top:14px">' + t('vol') + ' <input type="range" id="vol" min="0" max="100" value="60" style="vertical-align:middle"></p>';
    let ac = null, master = null, nodes = [];
    function stop(){ nodes.forEach(n => { try{ n.stop(); }catch(e){} }); nodes = []; if(master){ master.disconnect(); master = null; } document.querySelectorAll('[data-s]').forEach(b => b.classList.remove('on')); }
    function noise(type){
      const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); let last = 0;
      for(let i = 0; i < d.length; i++){ const w = Math.random()*2 - 1; if(type === 'brown'){ last = (last + .02*w)/1.02; d[i] = last*3.5; } else d[i] = w; }
      const s = ac.createBufferSource(); s.buffer = b; s.loop = true; nodes.push(s); return s;
    }
    function play(kind){
      if(!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if(ac.state === 'suspended') ac.resume();
      stop(); master = ac.createGain(); master.gain.value = $('vol').value/100; master.connect(ac.destination);
      if(kind === 'rain'){
        const n = noise('white'), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), g = ac.createGain();
        hp.type = 'highpass'; hp.frequency.value = 700; lp.type = 'lowpass'; lp.frequency.value = 7000; g.gain.value = .25;
        n.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master); n.start();
      } else if(kind === 'ocean'){
        const n = noise('brown'), lp = ac.createBiquadFilter(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
        lp.type = 'lowpass'; lp.frequency.value = 600; g.gain.value = .5; lfo.frequency.value = .12; lg.gain.value = .35; nodes.push(lfo);
        n.connect(lp); lp.connect(g); g.connect(master); lfo.connect(lg); lg.connect(g.gain); n.start(); lfo.start();
      } else {
        [110, 164.8, 220].forEach(f => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.value = .12; o.connect(g); g.connect(master); o.start(); nodes.push(o); });
      }
      document.querySelector('[data-s="' + kind + '"]').classList.add('on');
    }
    c.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => play(b.dataset.s)));
    $('sstop').addEventListener('click', stop);
    $('vol').addEventListener('input', e => { if(master) master.gain.value = e.target.value/100; });
    reg(() => { stop(); if(ac) ac.close(); });
  },

  bubbles(c, reg){
    c.innerHTML = '<div class="bubble-field" id="bf"></div>'; const f = $('bf'); let on = true; const tos = [];
    function spawn(){
      if(!on) return; const b = document.createElement('div'), s = 30 + Math.random()*50;
      b.className = 'bubble'; b.style.width = b.style.height = s + 'px';
      b.style.left = Math.random()*(f.clientWidth - s) + 'px'; b.style.top = Math.random()*(f.clientHeight - s) + 'px';
      b.addEventListener('click', () => { if(b.dataset.p) return; b.dataset.p = 1; popSound(s); popFx(f, b); tos.push(setTimeout(() => b.remove(), 320), setTimeout(spawn, 400)); });
      f.appendChild(b);
    }
    for(let i = 0; i < 10; i++) spawn();
    reg(() => { on = false; tos.forEach(clearTimeout); closeSfx(); });
  },

  particles(c, reg){
    c.innerHTML = '<canvas class="cv" id="cv" style="background:#171433"></canvas>';
    const cv = $('cv'), ctx = cv.getContext('2d'); cv.width = cv.clientWidth; cv.height = cv.clientHeight;
    ctx.fillStyle = '#171433'; ctx.fillRect(0, 0, cv.width, cv.height);
    let ps = []; const cols = ['#7C6FE0','#A7D8D0','#F2B880','#E0637A'];
    const add = p => ps.push({x:p.x, y:p.y, r:4 + Math.random()*4, c:cols[Math.floor(Math.random()*4)], l:1});
    const off = dragCanvas(cv, add, add); let raf;
    (function loop(){
      ctx.fillStyle = 'rgba(23,20,51,.15)'; ctx.fillRect(0, 0, cv.width, cv.height);
      ps.forEach(p => { ctx.globalAlpha = Math.max(p.l, 0); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); p.l -= .02; });
      ctx.globalAlpha = 1; ps = ps.filter(p => p.l > 0); raf = requestAnimationFrame(loop);
    })();
    reg(() => { cancelAnimationFrame(raf); off(); });
  },

  instrument(c, reg){
    c.innerHTML = '<div class="pad-grid" id="pg"></div><p class="tag" style="margin-top:12px">' + t('tap') + '</p>';
    const notes = [261.6,293.7,329.6,349.2,392,440,493.9,523.3], cols = ['#7C6FE0','#A7D8D0','#F2B880','#E0637A','#9AC9F5','#C9A7E0','#8FD6B4','#F5D28A']; let ac = null;
    notes.forEach((fq, i) => {
      const p = document.createElement('button'); p.className = 'pad'; p.style.background = cols[i]; p.setAttribute('aria-label', 'Note ' + (i+1));
      p.addEventListener('click', () => {
        if(!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if(ac.state === 'suspended') ac.resume();
        const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = fq; o.type = 'sine';
        g.gain.setValueAtTime(.2, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + 1);
        o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 1);
      });
      $('pg').appendChild(p);
    });
    reg(() => { if(ac) ac.close(); });
  },

  blocks(c, reg){
    c.innerHTML = '<div class="block-area" id="ba"></div><button class="ghost-btn" id="ab">' + t('addB') + '</button><button class="ghost-btn" id="rb">' + t('resetB') + '</button>';
    const cols = ['#7C6FE0','#A7D8D0','#F2B880','#E0637A','#9AC9F5'];
    $('ab').addEventListener('click', () => { const b = document.createElement('div'); b.className = 'block'; b.style.width = (60 + Math.random()*120) + 'px'; b.style.background = cols[Math.floor(Math.random()*5)]; $('ba').appendChild(b); });
    $('rb').addEventListener('click', () => $('ba').innerHTML = ''); reg(() => {});
  },

  worry(c, reg){
    c.innerHTML = '<p class="tag">' + t('worryHint') + '</p><textarea id="wi" placeholder="' + esc(t('worryPh')) + '"></textarea><button class="ghost-btn" id="rl">' + t('letGo') + '</button>';
    const fl = [];
    $('rl').addEventListener('click', () => {
      const i = $('wi'), tx = i.value.trim(); if(!tx) return;
      const f = document.createElement('div'); f.className = 'worry-fly'; f.textContent = tx.length > 40 ? tx.slice(0, 40) + '…' : tx;
      const r = i.getBoundingClientRect(); f.style.left = r.left + 'px'; f.style.top = r.top + 'px';
      document.body.appendChild(f); fl.push(f); setTimeout(() => f.remove(), 2000); i.value = '';
    });
    reg(() => fl.forEach(f => f.remove()));
  },

  stars(c, reg){
    c.innerHTML = '<div class="star-field" id="sf"></div>'; const f = $('sf'); let on = true, tm;
    (function spawn(){
      if(!on) return; const s = document.createElement('div'); s.className = 'falling-star'; s.textContent = '⭐';
      s.style.left = Math.random()*(f.clientWidth - 30) + 'px'; s.style.top = '-30px'; s.style.animationDuration = (3 + Math.random()*2) + 's';
      s.addEventListener('click', () => { chime(); starFx(f, s); }); s.addEventListener('animationend', () => s.remove()); f.appendChild(s);
      tm = setTimeout(spawn, 500 + Math.random()*500);
    })();
    reg(() => { on = false; clearTimeout(tm); closeSfx(); });
  },

  sand(c, reg){
    c.innerHTML = '<canvas class="cv" id="cv"></canvas><p class="tag" style="margin-top:10px">' + t('sandHint') + '</p><button class="ghost-btn" id="clr">' + t('clear') + '</button>';
    const cv = $('cv'), ctx = cv.getContext('2d'); cv.width = cv.clientWidth; cv.height = cv.clientHeight;
    const fill = () => { ctx.fillStyle = '#E9DCC3'; ctx.fillRect(0, 0, cv.width, cv.height); }; fill();
    let last = null; ctx.lineCap = 'round';
    const seg = p => {
      ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.strokeStyle = '#C9B48F'; ctx.lineWidth = 14; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(last.x - 3, last.y - 3); ctx.lineTo(p.x - 3, p.y - 3); ctx.strokeStyle = '#F6EDD9'; ctx.lineWidth = 3; ctx.stroke(); last = p;
    };
    const off = dragCanvas(cv, p => last = p, seg);
    $('clr').addEventListener('click', fill); reg(off);
  }
};

applyLang();

/* ===== PWA: offline support ===== */
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
