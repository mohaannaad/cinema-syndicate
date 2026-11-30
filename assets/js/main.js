/* ===== نقابة المهن السينمائية — shared UI ===== */
const PAGE = document.body.dataset.page || '';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- session (demo) ---------- */
const store = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return window['__'+k] || null; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){ window['__'+k] = v; } },
  del(k){ try{ localStorage.removeItem(k); }catch(e){ window['__'+k] = null; } }
};
const member = () => store.get('cs_member');

/* ---------- layout ---------- */
const NAV = [
  ['index.html','الرئيسية','home'],
  ['about.html','عن النقابة','about'],
  ['divisions.html','الشُعب','divisions'],
  ['services.html','الخدمات','services'],
  ['medical.html','الدليل الطبي','medical'],
  ['news.html','الأخبار','news'],
  ['contact.html','تواصل معنا','contact'],
];

function buildLayout(){
  const m = member();
  const header = `
  <header class="header">
    <nav class="nav">
      <a href="index.html" class="brand" aria-label="نقابة المهن السينمائية"><img src="${LOGO}" alt="نقابة المهن السينمائية"></a>
      <div class="nav-links">
        ${NAV.map(([h,t,k])=>`<a href="${h}" class="${PAGE===k?'active':''}">${t}</a>`).join('')}
        <span class="nav-indicator"></span>
      </div>
      <div class="nav-actions">
        ${m ? `<div class="member-menu">
            <button class="member-chip" id="memberBtn" aria-haspopup="true" aria-expanded="false"><span class="av">${m.name[0]}</span><span class="nm">${m.name.split(' ')[0]}</span><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button>
            <div class="member-drop" role="menu">
              <div class="md-head"><b>${m.name}</b><small>عضوية رقم <span class="num">${m.no}</span> · ${m.div}</small></div>
              <a href="services.html" role="menuitem">${I.card} خدماتي</a>
              <a href="renewal.html" role="menuitem">${I.cert} تجديد الاشتراك</a>
              <button id="logout" class="md-out" role="menuitem">${I.lock} تسجيل الخروج</button>
            </div>
          </div>`
            : `<a href="login.html" class="btn btn-primary btn-sm">${I.lock.replace('<svg','<svg style="width:16px"')} دخول الأعضاء</a>`}
        <button class="burger" aria-label="القائمة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button>
      </div>
    </nav>
  </header>
  <div class="mmenu">${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}<a href="${m?'services.html':'login.html'}">${m?'خدماتي':'دخول الأعضاء'}</a></div>`;

  const footer = `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="brand">
          <img src="${LOGO}" alt="نقابة المهن السينمائية">
          <p>منذ عام 1943 ونقابة المهن السينمائية بيت السينمائيين المصريين؛ ترعى مصالحهم، وتحمي حقوقهم، وتصون صناعة السينما المصرية.</p>
          <div class="socials">
            <a href="https://www.facebook.com/people/%D9%86%D9%82%D8%A7%D8%A8%D8%A9-%D8%A7%D9%84%D9%85%D9%87%D9%86-%D8%A7%D9%84%D8%B3%D9%8A%D9%86%D9%85%D8%A7%D8%A6%D9%8A%D8%A9/100063906407546/" target="_blank" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2.1L14 2c-3.3 0-4 2.5-4 4.1v2.4H7.5V12H10v10h4V12h2.9l.4-3.5H14z"/></svg></a>
            <a href="#" aria-label="X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.2L1.8 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg></a>
            <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12a31 31 0 00.5 4.8 3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/></svg></a>
            <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg></a>
          </div>
        </div>
        <div><h5>روابط سريعة</h5><ul>${NAV.slice(1).map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
        <div><h5>الخدمات</h5><ul>${SERVICES.slice(0,6).map(s=>`<li><a href="${s.href.startsWith('#')?'services.html'+s.href:s.href}">${s.title}</a></li>`).join('')}</ul></div>
        <div><h5>تواصل معنا</h5>
          <div class="contact-line">${I.pin}<span>20 شارع عدلي — وسط البلد، القاهرة</span></div>
          <div class="contact-line">${I.phone}<span dir="ltr">02 2396 3306</span></div>
          <div class="contact-line">${I.mail}<span>info@cinemaegypt.com</span></div>
          <div class="contact-line">${I.clock}<span>الأحد — الخميس، 9 ص حتى 3 م</span></div>
        </div>
      </div>
      <div class="footer-bottom"><span>© 2026 نقابة المهن السينمائية — جمهورية مصر العربية</span><span>نسخة تجريبية (Demo)</span></div>
    </div>
  </footer>`;

  const extras = `
  <div class="shutter open"><span></span><span></span><div class="reel">${I.reel}</div></div>
  <div class="grain"></div>
  <div class="cursor"></div>
  <div class="toasts"></div>
  <div class="modal" id="modal"><div class="bk"></div><div class="box"><button class="x" aria-label="إغلاق">${I.x}</button><div class="mc"></div></div></div>`;

  document.body.insertAdjacentHTML('afterbegin', header);
  if(!document.body.hasAttribute('data-nofooter')) document.body.insertAdjacentHTML('beforeend', footer);
  document.body.insertAdjacentHTML('beforeend', extras);
}
buildLayout();

/* ---------- nav indicator ---------- */
function moveIndicator(el){
  const ind = $('.nav-indicator'); if(!ind || !el) { if(ind) ind.style.width = 0; return; }
  const p = el.parentElement.getBoundingClientRect(), r = el.getBoundingClientRect();
  ind.style.width = (r.width - 28) + 'px';
  ind.style.left = (r.left - p.left + 14) + 'px';
}
const activeLink = $('.nav-links a.active');
requestAnimationFrame(()=>moveIndicator(activeLink));
$$('.nav-links a').forEach(a=>{
  a.addEventListener('mouseenter',()=>moveIndicator(a));
  a.addEventListener('mouseleave',()=>moveIndicator(activeLink));
});
window.addEventListener('resize',()=>moveIndicator(activeLink));

/* hide header on scroll down */
let lastY = 0;
window.addEventListener('scroll',()=>{
  const y = scrollY;
  $('.header').classList.toggle('hide', y > lastY && y > 300 && !$('.mmenu.open'));
  lastY = y;
},{passive:true});

/* mobile menu */
$('.burger').addEventListener('click',()=>{ $('.mmenu').classList.toggle('open'); document.body.style.overflow = $('.mmenu.open') ? 'hidden' : ''; });

/* member menu */
const mBtn = $('#memberBtn');
if(mBtn){
  mBtn.addEventListener('click',e=>{ e.stopPropagation(); const o = mBtn.parentElement.classList.toggle('open'); mBtn.setAttribute('aria-expanded', o); });
  document.addEventListener('click',e=>{ if(!e.target.closest('.member-menu')) { mBtn.parentElement.classList.remove('open'); mBtn.setAttribute('aria-expanded', false); } });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') mBtn.parentElement.classList.remove('open'); });
}
/* logout */
$('#logout')?.addEventListener('click',()=>{ store.del('cs_member'); toast('تم تسجيل الخروج','ok'); setTimeout(()=>go('index.html'),600); });

/* ---------- page transitions ---------- */
function go(href){
  const sh = $('.shutter');
  sh.classList.remove('open'); void sh.offsetWidth; sh.classList.add('closing');
  setTimeout(()=>location.href = href, 560);
}
document.addEventListener('click', e=>{
  const a = e.target.closest('a[href]');
  if(!a) return;
  const h = a.getAttribute('href');
  if(a.target === '_blank' || h.startsWith('#') || h.startsWith('mailto') || h.startsWith('tel') || /^https?:/.test(h) || e.metaKey || e.ctrlKey) return;
  if(h.includes('#') && h.split('#')[0] === location.pathname.split('/').pop()) return;
  e.preventDefault(); go(h);
});
window.addEventListener('pageshow', e=>{ if(e.persisted){ const sh=$('.shutter'); sh.classList.remove('closing'); sh.classList.add('open'); }});

/* ---------- reveal ---------- */
function splitLines(){
  $$('[data-split]').forEach(el=>{
    el.innerHTML = el.innerHTML.split('<br>').map((l,i)=>`<span class="split-line"><span style="transition-delay:${.15+i*.12}s">${l}</span></span>`).join('');
  });
}
splitLines();
const io = new IntersectionObserver(es=>es.forEach(en=>{
  if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
}),{threshold:.12, rootMargin:'0px 0px -40px 0px'});
function observe(root=document){
  $$('[data-reveal],[data-split]',root).forEach((el)=>{
    const d = el.dataset.delay; if(d) el.style.transitionDelay = d + 's';
    io.observe(el);
  });
  $$('[data-stagger]',root).forEach(p=>{
    [...p.children].forEach((c,i)=>{ if(!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal',''); c.style.transitionDelay = (i*0.08)+'s'; io.observe(c); });
  });
}
observe();

/* ---------- counters ---------- */
const cio = new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting) return;
  const el = en.target, to = +el.dataset.count, dur = 1800, t0 = performance.now();
  const step = t=>{ const p = Math.min((t-t0)/dur,1), e = 1-Math.pow(1-p,4); el.textContent = Math.round(to*e).toLocaleString('en'); if(p<1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cio.unobserve(el);
}),{threshold:.5});
$$('[data-count]').forEach(el=>cio.observe(el));

/* ---------- cursor ---------- */
const cur = $('.cursor');
let cx=0,cy=0,tx=0,ty=0;
window.addEventListener('mousemove',e=>{ tx=e.clientX; ty=e.clientY; });
(function loop(){ cx+=(tx-cx)*.18; cy+=(ty-cy)*.18; const h=cur.offsetWidth/2; cur.style.transform=`translate(${cx-h}px,${cy-h}px)`; requestAnimationFrame(loop); })();
document.addEventListener('mouseover',e=>{ cur.classList.toggle('big', !!e.target.closest('.poster,.news,.pio,.trip')); });

/* ---------- hero spotlight & tilt ---------- */
$$('.hero,.page-hero').forEach(h=>h.addEventListener('mousemove',e=>{
  const r=h.getBoundingClientRect(); h.style.setProperty('--mx',(e.clientX-r.left)+'px'); h.style.setProperty('--my',(e.clientY-r.top)+'px');
}));
function tilt(sel, amt=10){
  $$(sel).forEach(c=>{
    c.addEventListener('mousemove',e=>{
      const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
      c.style.transform=`perspective(900px) rotateY(${(x-.5)*amt}deg) rotateX(${(.5-y)*amt}deg)`;
      c.style.setProperty('--gx',x*100+'%'); c.style.setProperty('--gy',y*100+'%');
    });
    c.addEventListener('mouseleave',()=>c.style.transform='');
  });
}

/* ---------- toast & modal ---------- */
function toast(msg, type=''){
  const t = document.createElement('div'); t.className = 'toast '+type; t.innerHTML = `<i></i><span>${msg}</span>`;
  $('.toasts').appendChild(t);
  setTimeout(()=>{ t.classList.add('out'); setTimeout(()=>t.remove(),400); }, 3400);
}
function openModal(html){
  const m = $('#modal'); $('.mc',m).innerHTML = html; m.classList.add('open'); document.body.style.overflow='hidden';
  observe(m);
}
function closeModal(){ $('#modal').classList.remove('open'); document.body.style.overflow=''; }
$('#modal .bk').addEventListener('click',closeModal);
$('#modal .x').addEventListener('click',closeModal);
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });

/* ---------- member gate ---------- */
function requireMember(next){
  if(member()) return true;
  openModal(`
    <div class="center">
      <div style="width:70px;height:70px;border-radius:20px;background:#f3ece0;color:#8a6420;display:grid;place-items:center;margin:0 auto 18px">${I.lock.replace('<svg','<svg style="width:30px"')}</div>
      <h3 class="h3">هذه الخدمة للأعضاء فقط</h3>
      <p class="muted mt-1">سجّل دخولك برقم العضوية للوصول إلى الخدمة. لو لسه مش عضو، تقدر تقدّم طلب قيد جديد.</p>
      <div class="flex mt-3" style="justify-content:center">
        <a href="login.html?next=${encodeURIComponent(next||location.pathname.split('/').pop())}" class="btn btn-primary">دخول الأعضاء</a>
        <a href="register.html" class="btn btn-light">طلب عضوية جديدة</a>
      </div>
    </div>`);
  return false;
}

/* ---------- forms helpers ---------- */
function validate(scope){
  let ok = true;
  $$('[required]',scope).forEach(f=>{
    const bad = f.type==='checkbox' ? !f.checked : !String(f.value).trim() || (f.pattern && !new RegExp('^'+f.pattern+'$').test(f.value));
    f.classList.toggle('err', bad);
    if(bad && ok){ f.focus?.(); ok = false; }
    if(bad) setTimeout(()=>f.classList.remove('err'),1600);
  });
  if(!ok) toast('من فضلك أكمل الحقول المطلوبة بشكل صحيح','err');
  return ok;
}
function wizard(root, onStep){
  const panes = $$('.step-pane',root), sts = $$('.steps .st',root);
  let i = 0;
  const show = n=>{
    i = n; panes.forEach((p,k)=>p.classList.toggle('active',k===n));
    sts.forEach((s,k)=>{ s.classList.toggle('active',k===n); s.classList.toggle('done',k<n); });
    scrollTo({top:root.getBoundingClientRect().top+scrollY-110,behavior:'smooth'});
    onStep && onStep(n);
  };
  root.addEventListener('click',e=>{
    const nx = e.target.closest('[data-next]'), pv = e.target.closest('[data-prev]');
    if(nx){ if(!validate(panes[i])) return; if(nx.dataset.before && window[nx.dataset.before] && window[nx.dataset.before]()===false) return; show(i+1); }
    if(pv) show(i-1);
  });
  return { show, get i(){ return i; } };
}
function initDrops(root=document){
  $$('.drop',root).forEach(d=>{
    const inp = $('input',d);
    if(d.tagName!=='LABEL') d.addEventListener('click',()=>inp.click());
    ['dragover','dragenter'].forEach(ev=>d.addEventListener(ev,e=>{e.preventDefault(); d.classList.add('over');}));
    ['dragleave','drop'].forEach(ev=>d.addEventListener(ev,e=>{e.preventDefault(); d.classList.remove('over');}));
    const set = f=>{ if(!f) return; d.classList.add('has'); $('small',d).textContent = f.name + ' — ' + (f.size/1024).toFixed(0) + ' KB'; $('.di',d).innerHTML = I.check; };
    d.addEventListener('drop',e=>set(e.dataTransfer.files[0]));
    inp.addEventListener('change',()=>set(inp.files[0]));
  });
}
function initOtp(root=document){
  $$('.otp',root).forEach(o=>{
    const ins = $$('input',o);
    ins.forEach((inp,k)=>{
      inp.addEventListener('input',()=>{ inp.value = inp.value.replace(/\D/g,'').slice(-1); if(inp.value && ins[k+1]) ins[k+1].focus(); });
      inp.addEventListener('keydown',e=>{ if(e.key==='Backspace' && !inp.value && ins[k-1]) ins[k-1].focus(); });
    });
  });
}
const otpVal = root => $$('.otp input',root).map(i=>i.value).join('');
const refNo = p => p + '-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random()*89999);
const egp = n => n.toLocaleString('en') + ' ج.م';
initDrops(); initOtp();

/* ---------- shared service modals ---------- */
function verifyModal(){
  openModal(`
    <h3 class="h3">التحقق من عضوية</h3>
    <p class="muted mt-1">أدخل رقم العضوية للتأكد من سريانها. (للتجربة: <b class="num">10234</b>)</p>
    <div class="field mt-2"><input class="input num" id="vno" placeholder="رقم العضوية" inputmode="numeric"></div>
    <button class="btn btn-primary btn-block mt-2" id="vbtn">${I.search.replace('<svg','<svg style="width:18px"')} تحقق الآن</button>
    <div id="vres"></div>`);
  $('#vbtn').onclick = ()=>{
    const v = $('#vno').value.trim(), r = $('#vres');
    if(!v) return $('#vno').classList.add('err');
    $('#vbtn').innerHTML = '<span class="reel" style="width:20px;height:20px;display:inline-block;animation:spin 1s linear infinite">'+I.reel+'</span> جارِ التحقق';
    setTimeout(()=>{
      $('#vbtn').innerHTML = 'تحقق مرة أخرى';
      r.innerHTML = v === DEMO_MEMBER.no
        ? `<div class="summary mt-2" data-reveal><div class="row"><span>الاسم</span><b>${DEMO_MEMBER.name}</b></div><div class="row"><span>الشعبة</span><b>${DEMO_MEMBER.div}</b></div><div class="row"><span>عضو منذ</span><b class="num">${DEMO_MEMBER.since}</b></div><div class="row"><span>الحالة</span><b><span class="tag ok">عضوية سارية</span></b></div></div>`
        : `<div class="summary mt-2" data-reveal><div class="row"><span>النتيجة</span><b><span class="tag lock">لا توجد عضوية بهذا الرقم</span></b></div></div>`;
      observe(r);
    }, 900);
  };
}
function certificateModal(){
  if(!requireMember('services.html#certificate')) return;
  const m = member();
  openModal(`
    <h3 class="h3">طلب إفادة عضوية</h3>
    <p class="muted mt-1">اختر الجهة الموجّه إليها الإفادة وسيتم إصدارها فورًا.</p>
    <div class="field mt-2"><label>الجهة الموجّه إليها</label>
      <select class="input" id="cto"><option>إلى من يهمه الأمر</option><option>جهة العمل</option><option>السفارات والقنصليات</option><option>البنوك</option></select></div>
    <button class="btn btn-primary btn-block mt-2" id="cbtn">إصدار الإفادة</button>
    <div id="cres"></div>`);
  $('#cbtn').onclick = ()=>{
    const ref = refNo('CRT');
    $('#cres').innerHTML = `<div class="receipt" data-reveal>
      <div class="hd"><img src="${LOGO}" alt=""><span class="num muted">${ref}</span></div>
      <p style="font-weight:700;margin-bottom:6px">${$('#cto').value}</p>
      <p style="font-size:14.5px;color:#3c494f">تشهد نقابة المهن السينمائية بأن السيد/ <b>${m.name}</b> عضو عامل بالنقابة — شعبة <b>${m.div}</b> — برقم عضوية <b class="num">${m.no}</b>، وأن عضويته سارية حتى تاريخه. وقد أُعطيت له هذه الإفادة بناءً على طلبه.</p>
      <button class="btn btn-light btn-sm mt-2 no-print" onclick="window.print()">${I.print.replace('<svg','<svg style="width:16px"')} طباعة</button></div>`;
    observe($('#cres')); $('#cbtn').disabled = true; toast('تم إصدار الإفادة بنجاح','ok');
  };
}
