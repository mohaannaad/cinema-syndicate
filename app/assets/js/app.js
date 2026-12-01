/* ===== نقابة المهن السينمائية — Mobile App ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* extra icons */
Object.assign(I, {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/></svg>',
  grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3" y="3" width="7.5" height="7.5" rx="2.2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2"/></svg>',
  news:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h13v16H6a2 2 0 01-2-2z"/><path d="M17 8h3v10a2 2 0 01-2 2"/><path d="M8 8h5M8 12h5M8 16h3"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
  bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
  download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
  flip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0115.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 01-15.5 6.2L3 16M3 21v-5h5"/></svg>',
  logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 17l-5-5 5-5M5 12h11"/></svg>',
  globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>',
  receipt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0zM12 9v4M12 17h.01"/></svg>',
});

/* ---------- state ---------- */
const store = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return window['__'+k] ?? null; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){ window['__'+k] = v; } },
  del(k){ try{ localStorage.removeItem(k); }catch(e){ window['__'+k] = null; } }
};
const member = () => store.get('csa_member');
const isGuest = () => !!store.get('csa_guest');
const egp = n => Math.round(n).toLocaleString('en') + ' ج.م';
const refNo = p => p + '-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random()*89999);
const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'صباح الخير' : 'مساء الخير'; };
const thisYear = 2026;
const isPaid = m => m && m.paidUntil >= thisYear;

/* ---------- toast / sheet ---------- */
function toast(msg, type=''){
  const t = document.createElement('div'); t.className = 'toast '+type; t.innerHTML = `<i></i><span>${msg}</span>`;
  $('.toasts').appendChild(t);
  setTimeout(()=>{ t.classList.add('out'); setTimeout(()=>t.remove(),350); }, 2800);
}
function openSheet(html, onMount){
  const s = $('.sheet'); $('.sheet .body').innerHTML = html; s.classList.add('open');
  onMount && onMount($('.sheet .body'));
}
function closeSheet(){ $('.sheet').classList.remove('open'); }
$('.sheet .bk').addEventListener('click', closeSheet);
/* swipe-down to close */
(()=>{ let y0=null; const p=$('.sheet .panel');
  p.addEventListener('touchstart',e=>{ if(p.scrollTop<=0) y0=e.touches[0].clientY; },{passive:true});
  p.addEventListener('touchmove',e=>{ if(y0==null) return; const d=e.touches[0].clientY-y0; if(d>0) p.style.transform=`translateY(${d}px)`; },{passive:true});
  p.addEventListener('touchend',e=>{ if(y0==null) return; const d=e.changedTouches[0].clientY-y0; p.style.transform=''; y0=null; if(d>110) closeSheet(); });
})();

function lockedSheet(){
  openSheet(`<div class="center">
    <div style="width:70px;height:70px;border-radius:22px;background:#f3ece0;color:#8a6420;display:grid;place-items:center;margin:0 auto 16px">${I.lock.replace('<svg','<svg style="width:30px"')}</div>
    <h3>هذه الخدمة للأعضاء فقط</h3><p class="sub">سجّل دخولك برقم العضوية للوصول لكل الخدمات.</p>
    <button class="btn btn-primary" data-go="login">دخول الأعضاء</button>
    <button class="btn btn-light mt-1" data-go="s/register">طلب عضوية جديدة</button></div>`);
}

/* ---------- helpers for forms ---------- */
function validate(scope){
  let ok = true;
  $$('[required]',scope).forEach(f=>{
    const bad = f.type==='checkbox' ? !f.checked : !String(f.value).trim() || (f.pattern && !new RegExp('^'+f.pattern+'$').test(f.value));
    if(bad){ f.classList.add('err'); setTimeout(()=>f.classList.remove('err'),1500); if(ok) f.focus?.(); ok=false; }
  });
  if(!ok) toast('أكمل الحقول المطلوبة بشكل صحيح','err');
  return ok;
}
function initDrops(root){
  $$('.drop',root).forEach(d=>{
    const inp = $('input',d);
    inp.addEventListener('change',()=>{ const f=inp.files[0]; if(!f) return; d.classList.add('has'); $('small',d).textContent=f.name; $('.di',d).innerHTML=I.check; });
  });
}
function initOtp(root){
  const ins = $$('.otp input',root);
  ins.forEach((inp,k)=>{
    inp.addEventListener('input',()=>{ inp.value=inp.value.replace(/\D/g,'').slice(-1); if(inp.value&&ins[k+1]) ins[k+1].focus(); });
    inp.addEventListener('keydown',e=>{ if(e.key==='Backspace'&&!inp.value&&ins[k-1]) ins[k-1].focus(); });
  });
}
const otpVal = root => $$('.otp input',root).map(i=>i.value).join('');
function wizard(root, labels, hooks={}){
  const panes = $$('.pane',root); let i=0;
  const bar = $('.stepper',root), lab = $('.step-label',root);
  const draw = ()=>{
    if(bar) bar.innerHTML = labels.map((_,k)=>`<i class="${k<i?'done':k===i?'active':''}"></i>`).join('');
    if(lab) lab.innerHTML = `<b>${labels[i]}</b><span class="num">${i+1} / ${labels.length}</span>`;
    panes.forEach((p,k)=>p.classList.toggle('active',k===i));
    root.closest('.screen').scrollTo({top:0,behavior:'smooth'});
  };
  root.addEventListener('click',e=>{
    const n=e.target.closest('[data-next]'), p=e.target.closest('[data-prev]');
    if(n){ if(!validate(panes[i])) return; const h=hooks[n.dataset.next]; if(h && h()===false) return; i++; draw(); }
    if(p){ i--; draw(); }
  });
  draw();
  return { go:k=>{ i=k; draw(); }, get i(){ return i; } };
}
const backBar = (title, extra='') => `<div class="appbar"><button class="icon-btn" data-back>${I.back}</button><h2>${title}</h2>${extra}</div>`;

const cardHTML = (m, opts={}) => `
  <div class="mcard ${opts.cls||''}">
    <img class="reel-bg" src="assets/img/reel.png" alt="">
    <div class="row"><div class="logo-chip"><img src="${LOGO}" alt=""></div><div class="chip"></div></div>
    <div class="status ${isPaid(m)?'ok':''}"><i></i>${isPaid(m)?'عضوية سارية حتى '+m.paidUntil:'متأخر في السداد منذ '+(m.paidUntil+1)}</div>
    <div class="bottom"><div><small>عضو عامل — شعبة ${m.div}</small><b>${m.name}</b></div><div style="text-align:left"><small>رقم العضوية</small><b class="num">${m.no}</b></div></div>
  </div>`;

/* pseudo QR (visual only) */
function qrSVG(seed){
  let s = 0; for(const c of String(seed)) s = (s*31 + c.charCodeAt(0)) >>> 0;
  const rnd = ()=>{ s = (s*1664525 + 1013904223) >>> 0; return s/4294967296; };
  const n=25, cells=[];
  const finder=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#0b1013"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#0b1013"/>`;
  for(let y=0;y<n;y++) for(let x=0;x<n;x++){
    const inF=(x<8&&y<8)||(x>n-9&&y<8)||(x<8&&y>n-9); if(inF) continue;
    if(rnd()>.52) cells.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
  }
  return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><g fill="#0b1013">${cells.join('')}</g>${finder(0,0)}${finder(n-7,0)}${finder(0,n-7)}</svg>`;
}

/* ================= SCREENS ================= */
const NOTIFS = [
  {ic:'alert', t:'اشتراكك متأخر', p:'اشتراك سنة 2025 لم يُسدد بعد — جدّد الآن لتجنب غرامة إضافية.', d:'اليوم', u:true},
  {ic:'plane', t:'رحلة جديدة متاحة', p:'تم فتح الحجز لرحلة الأقصر وأسوان — الأماكن محدودة.', d:'أمس', u:true},
  {ic:'news', t:'خبر جديد', p:NEWS[0].t, d:'منذ يومين'},
  {ic:'heart', t:'الرعاية الطبية 2026', p:'تم تحديث شبكة المستشفيات المتعاقدة.', d:'الأسبوع الماضي'},
];

const S = {};

/* ---- login ---- */
S.login = { tab:false, cls:'login', render:()=>`
  <div class="top">
    <img class="reel-big" src="assets/img/reel.png" alt="">
    <div style="align-self:flex-start;margin-bottom:auto;background:var(--chrome);padding:8px 12px;border-radius:14px"><img src="${LOGO}" alt="" style="height:30px"></div>
    <h1>أهلاً بيك<br>في بيتك</h1>
    <p>بوابة أعضاء نقابة المهن السينمائية</p>
  </div>
  <div class="bottom">
    <div id="l1">
      <h2>دخول الأعضاء</h2><p class="sub">للتجربة: رقم العضوية <b class="num">10234</b></p>
      <div class="field"><label>رقم العضوية</label><input class="input num" id="no" inputmode="numeric" value="10234"></div>
      <div class="field"><label>آخر 4 أرقام من الرقم القومي</label><input class="input num" id="nid" inputmode="numeric" maxlength="4" value="1234"></div>
      <button class="btn btn-primary mt-1" id="send">إرسال رمز التحقق</button>
      <div class="link-row">مش عضو؟ <button data-go="s/register">قدّم طلب عضوية</button></div>
      <div class="link-row" style="margin-top:6px"><button id="guest" style="color:var(--steel)">الدخول كزائر</button></div>
    </div>
    <div id="l2" class="hidden">
      <h2>رمز التحقق</h2><p class="sub">أرسلنا رمزًا إلى <span class="num" dir="ltr">010****4521</span> — للتجربة: <b class="num">1234</b></p>
      <div class="otp"><input inputmode="numeric"><input inputmode="numeric"><input inputmode="numeric"><input inputmode="numeric"></div>
      <button class="btn btn-primary mt-3" id="verify">دخول</button>
      <button class="btn btn-light mt-1" id="chg">تغيير رقم العضوية</button>
    </div>
  </div>`,
  mount(el){
    initOtp(el);
    $('#send',el).onclick=()=>{
      if(!$('#no',el).value.trim() || $('#nid',el).value.length!==4){ toast('أدخل رقم العضوية وآخر 4 أرقام','err'); return; }
      $('#send',el).textContent='جارِ الإرسال…';
      setTimeout(()=>{ $('#l1',el).classList.add('hidden'); $('#l2',el).classList.remove('hidden'); $('#l2',el).style.animation='paneIn .5s var(--ease)'; $('.otp input',el).focus(); toast('تم إرسال رمز التحقق','ok'); },600);
    };
    $('#chg',el).onclick=()=>{ $('#l2',el).classList.add('hidden'); $('#l1',el).classList.remove('hidden'); $('#send',el).textContent='إرسال رمز التحقق'; };
    $('#verify',el).onclick=()=>{
      if(otpVal(el)!=='1234'){ toast('رمز التحقق غير صحيح','err'); return; }
      const no=$('#no',el).value.trim(); store.del('csa_guest');
      store.set('csa_member', {...DEMO_MEMBER, no}); toast('أهلاً '+DEMO_MEMBER.name.split(' ')[0]+' 👋','ok'); nav('home', true);
    };
    $('#guest',el).onclick=()=>{ store.set('csa_guest',true); nav('home', true); };
  }
};

/* ---- home ---- */
S.home = { tab:'home', render:()=>{
  const m = member();
  return `
  <div class="dark-area">
    <div class="top-row">
      ${m?`<div class="av">${m.name[0]}</div>`:`<div class="av" style="font-size:0"><img src="assets/img/reel.png" style="width:30px"></div>`}
      <div class="hi"><small>${greeting()}</small><b>${m?m.name.split(' ')[0]:'زائرنا العزيز'}</b></div>
      <button class="icon-btn" data-go="notifications">${I.bell}${m?'<span class="dot"></span>':''}</button>
    </div>
    <div class="home-title">نقابة المهن السينمائية</div>
    <p style="color:#9fb0b7;font-size:13px">منذ 1943 — بيت السينمائيين المصريين</p>
    ${m ? `<a class="home-card" data-go="card">${cardHTML(m)}</a>`
        : `<div class="mt-2" style="background:rgba(255,255,255,.05);border:1px solid var(--line-d);border-radius:22px;padding:18px">
             <b style="font-size:15px">إنت داخل كزائر</b><p style="color:#9fb0b7;font-size:13px;margin:4px 0 14px">سجّل دخولك عشان توصل لكارنيهك الرقمي وكل خدماتك.</p>
             <div class="btn-row"><button class="btn btn-chrome" data-go="login">دخول الأعضاء</button><button class="btn btn-ghost" data-go="s/register">طلب عضوية</button></div></div>`}
  </div>
  ${m ? (isPaid(m)
    ? `<div class="alert ok"><div class="ic">${I.check}</div><div><b>عضويتك سارية</b>حتى 31 ديسمبر ${m.paidUntil}</div></div>`
    : `<div class="alert"><div class="ic">${I.alert}</div><div><b>اشتراكك متأخر</b>آخر سداد ${m.paidUntil}</div><button class="go" data-go="s/renewal">جدّد الآن</button></div>`) : ''}
  <div class="sec">
    <div class="sec-h"><h3>خدمات سريعة</h3><a data-go="services">الكل</a></div>
    <div class="quick stg">
      ${[['renewal','card','تجديد الاشتراك'],['medical','heart','الدليل الطبي'],['trips','plane','الرحلات'],['complaint','chat','شكوى']].map(([id,ic,t])=>`<button class="qk" data-svc="${id}"><span class="ic">${I[ic]}</span>${t}</button>`).join('')}
    </div>
  </div>
  <div class="sec">
    <div class="sec-h"><h3>على الشاشة الآن</h3></div>
    <div class="hscroll stg">${SHOWS.map(s=>`<div class="poster" style="background-image:url('${s.img}')"><div><b>${s.t}</b><small>${s.g}</small></div></div>`).join('')}</div>
  </div>
  <div class="sec">
    <div class="sec-h"><h3>آخر الأخبار</h3><a data-go="news">الكل</a></div>
    <div class="list stg">${NEWS.slice(0,3).map((n,i)=>newsItem(n,i)).join('')}</div>
  </div>
  <div class="sec">
    <div class="sec-h"><h3>الشُعب الفنية</h3><a data-go="about">عن النقابة</a></div>
    <div class="div-grid stg">${DIVISIONS.map(d=>`<div class="dv">${I[d.k]}${d.name}</div>`).join('')}</div>
  </div>`;
}};
const newsItem = (n,i) => `<a class="item" data-go="news/${i}"><div class="th" style="background-image:url('${n.img}')"></div><div class="tx"><b>${n.t}</b><small>${n.c} · ${n.d}</small></div></a>`;

/* ---- services ---- */
S.services = { tab:'services', render:()=>`
  <div class="page-head"><div class="bg-word">الخدمات</div><h1>الخدمات</h1><p>${member()?'كل الخدمات متاحة لعضويتك':'بعض الخدمات تتطلب تسجيل الدخول'}</p></div>
  <div class="sec">
    <div class="search">${I.search}<input id="q" placeholder="ابحث عن خدمة…"></div>
    <div class="chips" id="cats"></div>
    <div class="list" id="list"></div>
  </div>`,
  mount(el){
    const cats=['الكل',...new Set(SERVICES.map(s=>s.cat))]; let cat='الكل';
    $('#cats',el).innerHTML = cats.map(c=>`<button class="chip ${c==='الكل'?'active':''}" data-c="${c}">${c}</button>`).join('');
    const draw=()=>{
      const q=$('#q',el).value.trim(), m=member();
      const l=SERVICES.filter(s=>(cat==='الكل'||s.cat===cat)&&(!q||(s.title+s.desc).includes(q)));
      $('#list',el).innerHTML = l.length ? l.map((s,k)=>{ const locked=s.access==='member'&&!m;
        return `<button class="item ${locked?'locked':''}" data-svc="${s.id}" style="animation:up .5s ${k*.04}s var(--ease) both;text-align:start;width:100%">
          <div class="ic">${I[locked?'lock':s.icon]}</div><div class="tx"><b>${s.title}</b><small>${s.desc}</small></div>${I.chev.replace('<svg','<svg class="chev"')}</button>`; }).join('')
        : `<div class="empty">لا توجد خدمات مطابقة</div>`;
    };
    draw();
    $('#q',el).oninput=draw;
    $('#cats',el).onclick=e=>{ const b=e.target.closest('.chip'); if(!b) return; cat=b.dataset.c; $$('.chip',el).forEach(x=>x.classList.toggle('active',x===b)); draw(); };
  }
};
function openService(id){
  const s = SERVICES.find(x=>x.id===id); if(!s) return;
  if(s.access==='member' && !member()) return lockedSheet();
  if(id==='verify') return verifySheet();
  if(id==='certificate') return certSheet();
  nav('s/'+id);
}

/* ---- digital card ---- */
S.card = { tab:'card', get cls(){ return member()?'dark':''; }, render:()=>{
  const m = member();
  if(!m) return `<div class="page-head"><h1>الكارنيه الرقمي</h1><p>متاح للأعضاء بعد تسجيل الدخول</p></div>
    <div class="sec center"><div class="mcard" style="filter:grayscale(1);opacity:.5"><div class="row"><div class="logo-chip"><img src="${LOGO}" alt=""></div><div class="chip"></div></div></div>
    <button class="btn btn-primary mt-3" data-go="login">دخول الأعضاء</button></div>`;
  return `<div style="background:var(--ink);min-height:100%;color:#fff;padding:calc(var(--safe-t) + 18px) 18px 0">
    <div class="top-row dark-area" style="padding:0;background:none;overflow:visible;border-radius:0"><div class="hi"><small>الكارنيه الرقمي</small><b>بطاقة العضوية</b></div><button class="icon-btn" id="flipBtn">${I.flip}</button></div>
    <div class="card-stage mt-3"><div class="flip" id="flip">
      ${cardHTML(m)}
      <div class="mcard back"><div class="qr">${qrSVG(m.no+m.name)}</div><div class="info"><small>امسح الرمز للتحقق</small><b>${m.name}</b>رقم <span class="num">${m.no}</span><br>عضو منذ <span class="num">${m.since}</span><br>شعبة ${m.div}</div></div>
    </div></div>
    <div class="flip-hint">${I.flip} اضغط على الكارنيه لقلبه</div>
    <div class="actions-3">
      <button class="act" id="shareBtn">${I.share}مشاركة</button>
      <button class="act" id="dlBtn">${I.download}حفظ</button>
      <button class="act" data-svc="certificate">${I.cert}إفادة عضوية</button>
    </div>
    <div class="summary mt-3" style="background:rgba(255,255,255,.04);border-color:var(--line-d);color:#fff">
      <div class="r" style="border-color:var(--line-d)"><span>الحالة</span><b>${isPaid(m)?'<span class="tag ok">سارية</span>':'<span class="tag lock">متأخر</span>'}</b></div>
      <div class="r" style="border-color:var(--line-d)"><span>مسدد حتى</span><b class="num">${m.paidUntil}</b></div>
      <div class="r" style="border-color:var(--line-d)"><span>الرقم القومي</span><b class="num">${m.id}</b></div>
    </div>
    ${isPaid(m)?'':`<button class="btn btn-chrome mt-2" data-go="s/renewal">تجديد الاشتراك</button>`}
    <div style="height:30px"></div>
  </div>`;
  },
  mount(el){
    const f=$('#flip',el); if(!f) return;
    const t=()=>f.classList.toggle('flipped');
    f.onclick=t; $('#flipBtn',el).onclick=t;
    $('#shareBtn',el).onclick=async()=>{ try{ if(navigator.share){ await navigator.share({title:'كارنيه نقابة المهن السينمائية',text:'عضوية رقم '+member().no}); return; } }catch(e){} toast('تم نسخ رابط التحقق','ok'); };
    $('#dlBtn',el).onclick=()=>toast('تم حفظ الكارنيه في الصور','ok');
  }
};

/* ---- news ---- */
S.news = { tab:'news', render:()=>`
  <div class="page-head"><div class="bg-word">الأخبار</div><h1>آخر الأخبار</h1><p>جوائز ومهرجانات وإنتاجات أعضاء النقابة</p></div>
  <div class="sec"><div class="chips" id="cats"></div><div class="list" id="list"></div></div>`,
  mount(el){
    const cats=['الكل',...new Set(NEWS.map(n=>n.c))]; let cat='الكل';
    $('#cats',el).innerHTML=cats.map(c=>`<button class="chip ${c==='الكل'?'active':''}" data-c="${c}">${c}</button>`).join('');
    const draw=()=>{ $('#list',el).innerHTML=NEWS.map((n,i)=>({n,i})).filter(x=>cat==='الكل'||x.n.c===cat).map(({n,i},k)=>newsItem(n,i).replace('class="item"',`class="item" style="animation:up .5s ${k*.05}s var(--ease) both"`)).join(''); };
    draw();
    $('#cats',el).onclick=e=>{ const b=e.target.closest('.chip'); if(!b) return; cat=b.dataset.c; $$('.chip',el).forEach(x=>x.classList.toggle('active',x===b)); draw(); };
  }
};
S.article = { tab:false, render:(id)=>{ const n=NEWS[+id]||NEWS[0]; return `
  <div class="article-cover" style="background-image:url('${n.img}')"><button class="icon-btn" data-back>${I.back}</button></div>
  <div class="article-body">
    <div class="flex"><span class="tag">${n.c}</span> <small class="muted">${n.d}</small></div>
    <h1>${n.t}</h1>
    <p>في إنجاز جديد يُضاف إلى رصيد السينما المصرية، يواصل صُنّاع الأفلام من أعضاء النقابة حصد الجوائز والمشاركة في المحافل الدولية.</p>
    <p>وتحرص نقابة المهن السينمائية على دعم أعضائها في مشاركاتهم الخارجية، وتهنئ فريق العمل على هذا النجاح.</p>
    <p class="muted" style="font-size:13px">* نص تجريبي للعرض.</p>
    <button class="btn btn-light mt-2" id="sh">${I.share} مشاركة الخبر</button>
    <div class="sec-h mt-3"><h3>أخبار أخرى</h3></div>
    <div class="list">${NEWS.map((x,i)=>({x,i})).filter(o=>o.i!=id).slice(0,3).map(o=>newsItem(o.x,o.i)).join('')}</div>
  </div>`; },
  mount(el){ $('#sh',el).onclick=()=>toast('تم نسخ رابط الخبر','ok'); }
};

/* ---- profile ---- */
S.profile = { tab:'profile', render:()=>{
  const m = member();
  if(!m) return `<div class="page-head center" style="padding-bottom:34px"><div class="profile-head" style="padding:10px 0 0"><div class="av">${I.user.replace('<svg','<svg style="width:40px"')}</div><h1>زائر</h1><p>سجّل دخولك لإدارة عضويتك</p></div></div>
    <div class="sec"><button class="btn btn-primary" data-go="login">دخول الأعضاء</button><button class="btn btn-light mt-1" data-go="s/register">طلب عضوية جديدة</button>
    <div class="group mt-3">${gi('info','عن النقابة','about')}${gi('phone','تواصل معنا','contact')}</div></div>`;
  return `<div class="page-head" style="padding:0"><div class="profile-head"><div class="av">${m.name[0]}</div><h1>${m.name}</h1><p>عضوية رقم <span class="num">${m.no}</span> · شعبة ${m.div}</p></div></div>
  <div class="sec">
    <p class="group-t">العضوية</p>
    <div class="group">${gi('card','الكارنيه الرقمي','card')}${gi('receipt','سجل المدفوعات','payments')}${gi('cert','طلب إفادة عضوية','svc:certificate')}</div>
    <p class="group-t">الإعدادات</p>
    <div class="group">
      <button class="gi" data-toggle="notif"><span class="ic">${I.bell}</span><span>الإشعارات</span><i class="switch on"></i></button>
      <button class="gi" data-toggle="dark"><span class="ic">${I.moon}</span><span>الوضع الداكن</span><i class="switch"></i></button>
      <button class="gi" id="lang"><span class="ic">${I.globe}</span><span>اللغة</span><small>العربية</small></button>
    </div>
    <p class="group-t">المساعدة</p>
    <div class="group">${gi('info','عن النقابة','about')}${gi('phone','تواصل معنا','contact')}${gi('chat','شكوى أو مقترح','s/complaint')}</div>
    <div class="group"><button class="gi danger" id="out"><span class="ic">${I.logout}</span><span>تسجيل الخروج</span></button></div>
    <p class="center muted" style="font-size:12px">الإصدار 1.0.0 — نسخة تجريبية</p>
  </div>`;
  },
  mount(el){
    $$('[data-toggle]',el).forEach(b=>b.onclick=()=>{ const s=$('.switch',b); s.classList.toggle('on'); toast(b.dataset.toggle==='dark'?'الوضع الداكن متاح في النسخة النهائية':(s.classList.contains('on')?'تم تفعيل الإشعارات':'تم إيقاف الإشعارات')); });
    $('#lang',el) && ($('#lang',el).onclick=()=>toast('النسخة الإنجليزية في المرحلة القادمة'));
    $('#out',el) && ($('#out',el).onclick=()=>openSheet(`<h3>تسجيل الخروج</h3><p class="sub">هل تريد تسجيل الخروج من حسابك؟</p><button class="btn btn-danger" id="yes">تسجيل الخروج</button><button class="btn btn-light mt-1" onclick="closeSheet()">إلغاء</button>`,b=>{ $('#yes',b).onclick=()=>{ closeSheet(); store.del('csa_member'); store.del('csa_guest'); toast('تم تسجيل الخروج','ok'); nav('login',true); }; }));
  }
};
const gi = (ic,t,go) => go.startsWith('svc:') ? `<button class="gi" data-svc="${go.slice(4)}"><span class="ic">${I[ic]}</span><span>${t}</span>${I.chev.replace('<svg','<svg class="chev"')}</button>`
  : `<button class="gi" data-go="${go}"><span class="ic">${I[ic]}</span><span>${t}</span>${I.chev.replace('<svg','<svg class="chev"')}</button>`;

/* ---- notifications / payments / about / contact ---- */
S.notifications = { tab:false, render:()=>`${backBar('الإشعارات','<button class="btn btn-sm btn-light" id="rd">قراءة الكل</button>')}
  <div class="pad list stg">${NOTIFS.map(n=>`<div class="notif ${n.u?'unread':''}"><div class="ic">${I[n.ic]}</div><div><b>${n.t}</b><p>${n.p}</p><small>${n.d}</small></div></div>`).join('')}</div>`,
  mount(el){ $('#rd',el).onclick=()=>{ $$('.notif',el).forEach(n=>n.classList.remove('unread')); NOTIFS.forEach(n=>n.u=false); toast('تم تعليم الكل كمقروء'); }; } };

S.payments = { tab:false, render:()=>{ const pays = store.get('csa_pays')||[{y:2024,a:600,d:'12 مارس 2024',r:'REN-2024-31842'},{y:2023,a:600,d:'4 فبراير 2023',r:'REN-2023-11573'}];
  return `${backBar('سجل المدفوعات')}<div class="pad list stg">${pays.map(p=>`<div class="item"><div class="ic">${I.receipt}</div><div class="tx"><b>اشتراك سنة ${p.y}</b><small>${p.d} · <span class="num">${p.r}</span></small></div><b class="num" style="font-size:14px">${egp(p.a)}</b></div>`).join('')}</div>`; } };

S.about = { tab:false, render:()=>`${backBar('عن النقابة')}
  <div class="pad stg">
    <div class="card" style="background:var(--ink);color:#fff;border:0"><span class="tag" style="background:rgba(255,255,255,.1);color:#fff">منذ 21 نوفمبر 1943</span>
      <h3 style="font-family:var(--f-display);font-size:28px;margin:10px 0 6px">حين توقفت الكاميرات</h3>
      <p style="color:#a8b6bc;font-size:14px">وُلدت فكرة النقابة حين انقطع ورود الفيلم الخام إلى مصر وتوقفت الكاميرات، فاجتمع المحترفون في نادي السينما المصرية — 20 شارع عدلي — وأسسوا نقابتهم لترعى مصالحهم.</p></div>
    <div class="card mt-2"><p style="font-family:var(--f-display);font-size:20px;line-height:1.8">«نقابة سنرعاها في أيام الرخاء لترعانا في أيام الضنك»</p></div>
    <div class="card mt-2"><small class="muted">نقيب المهن السينمائية</small><h3 style="font-size:20px">مسعد فودة</h3></div>
    <div class="sec-h mt-3"><h3>الشُعب الفنية</h3></div>
    <div class="div-grid">${DIVISIONS.map(d=>`<div class="dv">${I[d.k]}${d.name}</div>`).join('')}</div>
    <div class="sec-h mt-3"><h3>روّاد السينما</h3></div>
    <div class="hscroll">${PIONEERS.map(p=>`<div class="poster" style="flex-basis:130px;background-image:url('${p.img}');filter:grayscale(1)"><div><b style="font-family:var(--f-display);font-size:17px">${p.n}</b><small>${p.r}</small></div></div>`).join('')}</div>
  </div>` };

S.contact = { tab:false, render:()=>`${backBar('تواصل معنا')}
  <div class="pad stg">
    <a class="item" href="tel:0223963306"><div class="ic">${I.phone}</div><div class="tx"><small>اتصل بنا</small><b class="num" dir="ltr" style="text-align:right">02 2396 3306</b></div></a>
    <a class="item mt-1" href="mailto:info@cinemaegypt.com"><div class="ic">${I.mail}</div><div class="tx"><small>البريد الإلكتروني</small><b>info@cinemaegypt.com</b></div></a>
    <a class="item mt-1" href="https://maps.google.com/?q=20+Adly+Street+Cairo" target="_blank"><div class="ic">${I.pin}</div><div class="tx"><small>العنوان</small><b>20 شارع عدلي — القاهرة</b></div></a>
    <div class="item mt-1"><div class="ic">${I.clock}</div><div class="tx"><small>مواعيد العمل</small><b>الأحد — الخميس، 9 ص حتى 3 م</b></div></div>
    <button class="btn btn-primary mt-3" data-go="s/complaint">أرسل رسالة أو شكوى</button>
  </div>` };

/* ================= SERVICE SCREENS ================= */
S['s/renewal'] = { tab:false, render:()=>{ const m=member(); return `${backBar('تجديد الاشتراك')}
  <div class="pad" id="wz">
    <div class="stepper"></div><div class="step-label"></div>
    <div class="pane">
      ${cardHTML(m)}
      <div class="summary mt-2"><div class="r"><span>مسدد حتى</span><b class="num">${m.paidUntil}</b></div><div class="r"><span>الحالة</span><b>${isPaid(m)?'<span class="tag ok">سارية</span>':'<span class="tag lock">متأخر في السداد</span>'}</b></div></div>
      <div class="sticky-cta" style="padding-inline:0"><button class="btn btn-primary" data-next>متابعة</button></div>
    </div>
    <div class="pane">
      <div class="field"><label>سنوات السداد</label><div class="choice-list" id="years"></div></div>
      <div class="field"><label>الكارنيه</label><div class="choice-grid">
        <label class="choice"><input type="radio" name="card" value="0" checked><span>تجديد<small>مجانًا</small></span></label>
        <label class="choice"><input type="radio" name="card" value="150"><span>جديد<small>+150</small></span></label>
        <label class="choice"><input type="radio" name="card" value="250"><span>بدل فاقد<small>+250</small></span></label></div></div>
      <div class="field"><label>الاستلام</label><div class="choice-grid">
        <label class="choice"><input type="radio" name="ship" value="-1" checked><span>رقمي<small>مجانًا</small></span></label>
        <label class="choice"><input type="radio" name="ship" value="0"><span>من النقابة<small>مجانًا</small></span></label>
        <label class="choice"><input type="radio" name="ship" value="60"><span>توصيل<small>+60</small></span></label></div></div>
      <div class="summary" id="sum"></div>
      <div class="sticky-cta" style="padding-inline:0"><div class="btn-row"><button class="btn btn-light" data-prev style="flex:.6">السابق</button><button class="btn btn-primary" data-next>الدفع</button></div></div>
    </div>
    <div class="pane">
      <div class="choice-list">
        <label class="choice"><input type="radio" name="pay" value="card" checked><span><div>بطاقة بنكية<br><small>Visa · Mastercard · Meeza</small></div></span></label>
        <label class="choice"><input type="radio" name="pay" value="fawry"><span><div>فوري<br><small>كود دفع من أي منفذ</small></div></span></label>
        <label class="choice"><input type="radio" name="pay" value="wallet"><span><div>محفظة إلكترونية<br><small>فودافون كاش وغيرها</small></div></span></label>
      </div>
      <p class="hint mt-2">بيئة تجريبية — لن يتم خصم أي مبالغ.</p>
      <div class="summary mt-2"><div class="r total"><span>الإجمالي</span><b class="num" id="tot"></b></div></div>
      <div class="sticky-cta" style="padding-inline:0"><div class="btn-row"><button class="btn btn-light" data-prev style="flex:.6">السابق</button><button class="btn btn-chrome" id="pay">تأكيد الدفع</button></div></div>
    </div>
    <div class="pane"><div class="success"><div class="check">${I.check}</div><h3>تم التجديد بنجاح</h3><p id="okTxt"></p><div class="code-box" id="ref"></div></div>
      <div class="summary" id="rc"></div>
      <button class="btn btn-primary mt-3" data-go="card">عرض الكارنيه</button><button class="btn btn-light mt-1" data-home>الرئيسية</button></div>
  </div>`; },
  mount(el){
    const M=member(), fee=M.fee; let total=0;
    const yrs=[]; for(let y=M.paidUntil+1;y<=thisYear+1;y++) yrs.push(y);
    $('#years',el).innerHTML = yrs.map(y=>{ const late=y<thisYear, req=y<=thisYear, v=late?fee*1.1:fee;
      return `<label class="choice"><input type="checkbox" name="yr" value="${y}" data-v="${v}" ${req?'checked onclick="return false"':''}><span><div>سنة <span class="num">${y}</span><br><small>${req?'إلزامي':'اختياري — سداد مقدم'}${late?' · شامل غرامة 10%':''}</small></div><b class="num" style="margin-inline-start:auto">${egp(v)}</b></span></label>`; }).join('');
    const calc=()=>{ const ys=$$('[name=yr]:checked',el), c=+$('[name=card]:checked',el).value, s=+$('[name=ship]:checked',el).value;
      const yt=ys.reduce((a,i)=>a+ +i.dataset.v,0); total=yt+c+Math.max(s,0)+15;
      $('#sum',el).innerHTML=`<div class="r"><span>الاشتراكات</span><b class="num">${egp(yt)}</b></div>${c?`<div class="r"><span>الكارنيه</span><b class="num">${egp(c)}</b></div>`:''}${s>0?`<div class="r"><span>التوصيل</span><b class="num">${egp(s)}</b></div>`:''}<div class="r"><span>رسوم الخدمة</span><b class="num">${egp(15)}</b></div><div class="r total"><span>الإجمالي</span><b class="num">${egp(total)}</b></div>`;
      $('#tot',el).textContent=egp(total); };
    el.addEventListener('change',calc); calc();
    const W=wizard($('#wz',el),['بيانات العضوية','الرسوم والخيارات','الدفع','تم']);
    const finish=()=>{
      const ys=$$('[name=yr]:checked',el).map(i=>+i.value), until=Math.max(...ys), ref=refNo('REN');
      M.paidUntil=until; store.set('csa_member',M);
      const pays=store.get('csa_pays')||[{y:2024,a:600,d:'12 مارس 2024',r:'REN-2024-31842'},{y:2023,a:600,d:'4 فبراير 2023',r:'REN-2023-11573'}];
      ys.slice().reverse().forEach(y=>pays.unshift({y,a:total/ys.length,d:new Date().toLocaleDateString('ar-EG'),r:ref})); store.set('csa_pays',pays);
      $('#okTxt',el).textContent='عضويتك سارية حتى 31 ديسمبر '+until; $('#ref',el).textContent=ref;
      $('#rc',el).innerHTML=`<div class="r"><span>السنوات</span><b class="num">${ys.join('، ')}</b></div><div class="r total"><span>المبلغ المسدد</span><b class="num">${egp(total)}</b></div>`;
      W.go(3); toast('تم الدفع بنجاح','ok');
    };
    $('#pay',el).onclick=()=>{
      if($('[name=pay]:checked',el).value==='fawry') return openSheet(`<div class="center"><h3>كود الدفع عبر فوري</h3><p class="sub">استخدم الكود في أي منفذ فوري خلال 48 ساعة</p><div class="code-box">${Math.floor(100000000+Math.random()*899999999)}</div><button class="btn btn-primary" id="pf">محاكاة: تم الدفع</button></div>`,b=>{ $('#pf',b).onclick=()=>{ closeSheet(); finish(); }; });
      openSheet(`<div class="center"><h3>تأكيد العملية</h3><p class="sub">أدخل الرمز المرسل لهاتفك — للتجربة: <b class="num">1234</b></p><div class="otp"><input inputmode="numeric"><input inputmode="numeric"><input inputmode="numeric"><input inputmode="numeric"></div><button class="btn btn-primary mt-3" id="ok">دفع ${egp(total)}</button></div>`,b=>{
        initOtp(b); setTimeout(()=>$('.otp input',b).focus(),400);
        $('#ok',b).onclick=()=>{ if(otpVal(b)!=='1234') return toast('رمز التحقق غير صحيح','err'); $('#ok',b).textContent='جارِ المعالجة…'; setTimeout(()=>{ closeSheet(); finish(); },900); };
      });
    };
  }
};

S['s/register'] = { tab:false, render:()=>`${backBar('طلب عضوية جديدة')}
  <form class="pad" id="wz" onsubmit="return false" novalidate>
    <div class="stepper"></div><div class="step-label"></div>
    <div class="pane">
      <div class="field"><label>الاسم رباعي <em>*</em></label><input class="input" name="name" required></div>
      <div class="field"><label>الرقم القومي <em>*</em></label><input class="input num" name="nid" required pattern="\\d{14}" maxlength="14" inputmode="numeric" placeholder="14 رقم"></div>
      <div class="field"><label>رقم الموبايل <em>*</em></label><input class="input num" name="phone" required pattern="01\\d{9}" maxlength="11" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx"></div>
      <div class="field"><label>المحافظة <em>*</em></label><select class="input" name="gov" required><option value="">اختر</option><option>القاهرة</option><option>الجيزة</option><option>الإسكندرية</option><option>أخرى</option></select></div>
      <div class="sticky-cta" style="padding-inline:0"><button class="btn btn-primary" data-next>التالي</button></div>
    </div>
    <div class="pane">
      <div class="field"><label>الشعبة <em>*</em></label><div class="choice-grid">${DIVISIONS.map((d,i)=>`<label class="choice"><input type="radio" name="div" value="${d.name}" ${i===0?'required':''}><span>${d.name}</span></label>`).join('')}</div></div>
      <div class="field"><label>المؤهل <em>*</em></label><select class="input" name="edu" required><option value="">اختر</option><option>المعهد العالي للسينما</option><option>بكالوريوس / ليسانس آخر</option><option>دبلوم فني</option></select></div>
      <div class="field"><label>سنة التخرج <em>*</em></label><input class="input num" name="grad" required pattern="\\d{4}" maxlength="4" inputmode="numeric"></div>
      <div class="sticky-cta" style="padding-inline:0"><div class="btn-row"><button class="btn btn-light" data-prev style="flex:.6">السابق</button><button class="btn btn-primary" data-next="div">التالي</button></div></div>
    </div>
    <div class="pane">
      <p class="hint" style="margin-bottom:12px">صور واضحة JPG أو PDF</p>
      ${['صورة شخصية','بطاقة الرقم القومي','شهادة المؤهل'].map(t=>`<label class="drop"><input type="file" accept="image/*,.pdf"><div class="di">${I.upload}</div><div><b>${t}</b><small>اضغط للرفع أو التصوير</small></div></label>`).join('')}
      <div class="sticky-cta" style="padding-inline:0"><div class="btn-row"><button class="btn btn-light" data-prev style="flex:.6">السابق</button><button class="btn btn-primary" data-next="files">مراجعة</button></div></div>
    </div>
    <div class="pane">
      <div class="summary" id="rev"></div>
      <label style="display:flex;gap:10px;font-size:13.5px;margin-top:14px"><input type="checkbox" required style="width:20px;height:20px;accent-color:#1f4b58;flex:none"> أقر بصحة البيانات وأوافق على لائحة القيد.</label>
      <div class="sticky-cta" style="padding-inline:0"><div class="btn-row"><button class="btn btn-light" data-prev style="flex:.6">تعديل</button><button class="btn btn-chrome" data-next="send">إرسال الطلب</button></div></div>
    </div>
    <div class="pane"><div class="success"><div class="check">${I.check}</div><h3>تم استلام طلبك</h3><p>هنبعتلك رسالة بموعد مقابلة لجنة القيد.</p><div class="code-box" id="ref"></div></div>
      <button class="btn btn-primary" data-home>الرئيسية</button></div>
  </form>`,
  mount(el){
    const f=$('#wz',el); initDrops(el);
    wizard(f,['البيانات الشخصية','البيانات المهنية','المستندات','المراجعة','تم'],{
      div:()=>{ if(!$('[name=div]:checked',el)){ toast('اختر الشعبة','err'); return false; } },
      files:()=>{ if($$('.drop.has',el).length<3){ toast('ارفع المستندات الثلاثة','err'); return false; }
        $('#rev',el).innerHTML=[['الاسم',f.elements.name.value],['الرقم القومي',f.elements.nid.value],['الموبايل',f.elements.phone.value],['الشعبة',$('[name=div]:checked',el).value],['المؤهل',f.elements.edu.value+' — '+f.elements.grad.value]].map(([a,b])=>`<div class="r"><span>${a}</span><b>${b}</b></div>`).join(''); },
      send:()=>{ $('#ref',el).textContent=refNo('MEM'); toast('تم إرسال الطلب','ok'); }
    });
  }
};

S['s/permit'] = { tab:false, render:()=>`${backBar('تصريح عمل مؤقت')}
  <form class="pad" id="wz" onsubmit="return false" novalidate>
    <div class="stepper"></div><div class="step-label"></div>
    <div class="pane">
      <div class="field"><label>الاسم بالكامل <em>*</em></label><input class="input" name="name" required></div>
      <div class="field"><label>الجنسية <em>*</em></label><select class="input" name="nat" required><option value="">اختر</option><option>مصري</option><option>عربي</option><option>أجنبي</option></select></div>
      <div class="field"><label>الوظيفة في العمل <em>*</em></label><select class="input" name="job" required><option value="">اختر</option>${DIVISIONS.map(d=>`<option>${d.name}</option>`).join('')}</select></div>
      <div class="sticky-cta" style="padding-inline:0"><button class="btn btn-primary" data-next>التالي</button></div>
    </div>
    <div class="pane">
      <div class="field"><label>اسم العمل الفني <em>*</em></label><input class="input" name="work" required></div>
      <div class="field"><label>جهة الإنتاج <em>*</em></label><input class="input" name="prod" required></div>
      <div class="field"><label>المدة</label><div class="choice-grid">
        <label class="choice"><input type="radio" name="dur" value="1" data-p="1500" checked><span>شهر<small class="num">1,500</small></span></label>
        <label class="choice"><input type="radio" name="dur" value="3" data-p="3500"><span>3 شهور<small class="num">3,500</small></span></label>
        <label class="choice"><input type="radio" name="dur" value="6" data-p="6000"><span>6 شهور<small class="num">6,000</small></span></label></div></div>
      <label class="drop"><input type="file"><div class="di">${I.upload}</div><div><b>خطاب جهة الإنتاج</b><small>PDF أو صورة</small></div></label>
      <div class="sticky-cta" style="padding-inline:0"><div class="btn-row"><button class="btn btn-light" data-prev style="flex:.6">السابق</button><button class="btn btn-primary" data-next="fees">التالي</button></div></div>
    </div>
    <div class="pane">
      <div class="summary" id="sum"></div>
      <div class="sticky-cta" style="padding-inline:0"><div class="btn-row"><button class="btn btn-light" data-prev style="flex:.6">السابق</button><button class="btn btn-chrome" data-next="issue">دفع وإصدار</button></div></div>
    </div>
    <div class="pane"><div class="success"><div class="check">${I.check}</div><h3>تم إصدار التصريح المبدئي</h3><p>يُعتمد من الشعبة المختصة خلال 48 ساعة.</p><div class="code-box" id="ref"></div></div><button class="btn btn-primary" data-home>الرئيسية</button></div>
  </form>`,
  mount(el){
    const f=$('#wz',el); initDrops(el);
    wizard(f,['بيانات المتقدم','العمل الفني','الرسوم','تم'],{
      fees:()=>{ if(!$('.drop.has',el)){ toast('ارفع خطاب جهة الإنتاج','err'); return false; } const d=$('[name=dur]:checked',el);
        $('#sum',el).innerHTML=`<div class="r"><span>المتقدم</span><b>${f.elements.name.value}</b></div><div class="r"><span>الوظيفة</span><b>${f.elements.job.value}</b></div><div class="r"><span>العمل</span><b>${f.elements.work.value}</b></div><div class="r"><span>المدة</span><b>${d.value} شهر</b></div><div class="r total"><span>الإجمالي</span><b class="num">${egp(+d.dataset.p)}</b></div>`; },
      issue:()=>{ $('#ref',el).textContent=refNo('PRM'); toast('تم إصدار التصريح','ok'); }
    });
  }
};

S['s/complaint'] = { tab:false, render:()=>{ const m=member(); return `${backBar('شكوى أو مقترح')}
  <div class="pad">
    <div class="chips" style="margin-inline:0;padding:0"><button class="chip active" data-t="new">طلب جديد</button><button class="chip" data-t="track">متابعة طلب</button></div>
    <form id="nf" onsubmit="return false" novalidate>
      <div class="choice-grid" style="margin-bottom:14px">
        <label class="choice"><input type="radio" name="kind" value="شكوى" checked><span>شكوى</span></label>
        <label class="choice"><input type="radio" name="kind" value="مقترح"><span>مقترح</span></label>
        <label class="choice"><input type="radio" name="kind" value="استفسار"><span>استفسار</span></label></div>
      <div class="field"><label>الاسم <em>*</em></label><input class="input" name="name" required value="${m?m.name:''}"></div>
      <div class="field"><label>الجهة المعنية <em>*</em></label><select class="input" name="dep" required><option value="">اختر</option><option>شئون الأعضاء</option><option>الرعاية الطبية</option><option>الشئون المالية</option><option>الرحلات والأنشطة</option></select></div>
      <div class="field"><label>التفاصيل <em>*</em></label><textarea class="input" name="msg" required placeholder="اكتب التفاصيل بوضوح…"></textarea></div>
      <label class="drop"><input type="file"><div class="di">${I.upload}</div><div><b>مرفق (اختياري)</b><small>صورة أو مستند</small></div></label>
      <div class="sticky-cta" style="padding-inline:0"><button class="btn btn-primary" id="send">إرسال</button></div>
    </form>
    <div id="tf" class="hidden">
      <p class="hint" style="margin-bottom:10px">للتجربة: <b class="num">CMP-2026-48213</b></p>
      <div class="field"><input class="input num" id="tno" dir="ltr" placeholder="CMP-2026-xxxxx"></div>
      <button class="btn btn-primary" id="tb">استعلام</button><div id="tr" class="mt-2"></div>
    </div>
  </div>`; },
  mount(el){
    initDrops(el);
    $$('[data-t]',el).forEach(b=>b.onclick=()=>{ $$('[data-t]',el).forEach(x=>x.classList.toggle('active',x===b)); $('#nf',el).classList.toggle('hidden',b.dataset.t!=='new'); $('#tf',el).classList.toggle('hidden',b.dataset.t==='new'); });
    $('#send',el).onclick=()=>{ if(!validate($('#nf',el))) return; const ref=refNo('CMP');
      $('#nf',el).innerHTML=`<div class="success"><div class="check">${I.check}</div><h3>تم استلام طلبك</h3><p>تم تحويله للجهة المختصة — الرد خلال 48 ساعة.</p><div class="code-box">${ref}</div></div><button class="btn btn-primary" data-home>الرئيسية</button>`; toast('تم الإرسال','ok'); };
    $('#tb',el).onclick=()=>{ const v=$('#tno',el).value.trim(); if(!v) return $('#tno',el).classList.add('err');
      $('#tr',el).innerHTML=`<div class="summary"><div class="r"><span>رقم الطلب</span><b class="num">${v}</b></div><div class="r"><span>النوع</span><b>شكوى — الرعاية الطبية</b></div><div class="r"><span>الحالة</span><b><span class="tag">قيد المراجعة</span></b></div></div>`; };
  }
};

S['s/medical'] = { tab:false, render:()=>`${backBar('الدليل الطبي')}
  <div class="pad">
    <div class="search">${I.search}<input id="q" placeholder="ابحث باسم الجهة أو المنطقة…"></div>
    <div class="chips" id="cats"></div>
    <p class="hint" style="margin-bottom:10px"><b class="num" id="cnt"></b> جهة متعاقدة · بيانات تجريبية</p>
    <div class="list" id="list"></div>
  </div>`,
  mount(el){
    const icn={'مستشفيات':'heart','مراكز النظارات':'search','مراكز الأشعة':'shield','معامل التحاليل':'doc','الصيدليات':'cert','أطباء الأسنان':'users','العلاج الطبيعي':'users'};
    const cats=['الكل',...new Set(MEDICAL.map(x=>x.c))]; let cat='الكل';
    $('#cats',el).innerHTML=cats.map(c=>`<button class="chip ${c==='الكل'?'active':''}" data-c="${c}">${c}</button>`).join('');
    const draw=()=>{ const q=$('#q',el).value.trim(); const l=MEDICAL.filter(x=>(cat==='الكل'||x.c===cat)&&(!q||(x.n+x.a+x.g).includes(q)));
      $('#cnt',el).textContent=l.length;
      $('#list',el).innerHTML=l.length?l.map((x,k)=>`<button class="item" data-i="${MEDICAL.indexOf(x)}" style="animation:up .5s ${k*.04}s var(--ease) both;width:100%;text-align:start"><div class="ic">${I[icn[x.c]]}</div><div class="tx"><b>${x.n}</b><small>${x.g} — ${x.a}</small></div><span class="tag ok">${x.disc}</span></button>`).join(''):`<div class="empty">لا توجد نتائج</div>`; };
    draw(); $('#q',el).oninput=draw;
    $('#cats',el).onclick=e=>{ const b=e.target.closest('.chip'); if(!b) return; cat=b.dataset.c; $$('.chip',el).forEach(x=>x.classList.toggle('active',x===b)); draw(); };
    $('#list',el).onclick=e=>{ const b=e.target.closest('[data-i]'); if(!b) return; const x=MEDICAL[+b.dataset.i];
      openSheet(`<span class="tag">${x.c}</span><h3 class="mt-1">${x.n}</h3><p class="sub">${x.g} — ${x.a}</p>
        <div class="summary"><div class="r"><span>الخصم للأعضاء</span><b>${x.disc}</b></div><div class="r"><span>التليفون</span><b class="num" dir="ltr">${x.p}</b></div></div>
        <div class="btn-row mt-2"><a class="btn btn-primary" href="tel:${x.p}">${I.phone} اتصال</a><a class="btn btn-light" target="_blank" href="https://maps.google.com/?q=${encodeURIComponent(x.a+' '+x.g)}">${I.pin} الخريطة</a></div>`); };
  }
};

S['s/trips'] = { tab:false, render:()=>`${backBar('الرحلات')}
  <div class="pad"><div class="chips" id="cats"></div><div class="list" id="list"></div></div>`,
  mount(el){
    const cats=['الكل',...new Set(TRIPS.map(t=>t.t))]; let cat='الكل';
    $('#cats',el).innerHTML=cats.map(c=>`<button class="chip ${c==='الكل'?'active':''}" data-c="${c}">${c}</button>`).join('');
    const draw=()=>{ $('#list',el).innerHTML=TRIPS.filter(t=>cat==='الكل'||t.t===cat).map((t,k)=>`
      <div class="trip" style="animation:up .5s ${k*.06}s var(--ease) both"><div class="im" style="background-image:url('${t.img}')"><span class="tag">${t.t}</span></div>
      <div class="bd"><h4>${t.n}</h4><div class="meta"><span>${I.cal}${t.date}</span><span>${I.clock}${t.d}</span></div>
      <div class="hint" style="display:flex;justify-content:space-between">الأماكن المتبقية <b class="num" style="color:var(--ink)">${t.left} / ${t.seats}</b></div>
      <div class="seats"><i style="width:${(1-t.left/t.seats)*100}%"></i></div>
      <div class="ft"><div><b>${t.p.toLocaleString('en')}</b> <small>ج.م / فرد</small></div><button class="btn btn-primary btn-sm" data-id="${t.id}">احجز</button></div></div></div>`).join(''); };
    draw();
    $('#cats',el).onclick=e=>{ const b=e.target.closest('.chip'); if(!b) return; cat=b.dataset.c; $$('.chip',el).forEach(x=>x.classList.toggle('active',x===b)); draw(); };
    $('#list',el).onclick=e=>{ const b=e.target.closest('[data-id]'); if(!b) return; const t=TRIPS.find(x=>x.id==b.dataset.id);
      openSheet(`<h3>${t.n}</h3><p class="sub">${t.date} · ${t.d}</p>
        <div class="item"><div class="tx"><b>البالغين</b><small>${egp(t.p)} للفرد</small></div><div class="flex" style="display:flex;gap:10px;align-items:center"><button class="icon-btn" data-d="ad" data-v="-1">−</button><b class="num" id="ad">1</b><button class="icon-btn" data-d="ad" data-v="1">+</button></div></div>
        <div class="item mt-1"><div class="tx"><b>الأطفال</b><small>نصف السعر</small></div><div style="display:flex;gap:10px;align-items:center"><button class="icon-btn" data-d="ch" data-v="-1">−</button><b class="num" id="ch">0</b><button class="icon-btn" data-d="ch" data-v="1">+</button></div></div>
        <div class="summary mt-2"><div class="r total"><span>الإجمالي</span><b class="num" id="tt"></b></div></div>
        <button class="btn btn-primary mt-2" id="bk">تأكيد الحجز</button>`, s=>{
          const v={ad:1,ch:0}; const upd=()=>{ $('#ad',s).textContent=v.ad; $('#ch',s).textContent=v.ch; $('#tt',s).textContent=egp(t.p*v.ad+t.p/2*v.ch); };
          s.onclick=e=>{ const d=e.target.closest('[data-d]'); if(!d) return; const k=d.dataset.d; v[k]=Math.max(k==='ad'?1:0,Math.min(6,v[k]+ +d.dataset.v)); upd(); };
          upd();
          $('#bk',s).onclick=()=>{ const n=v.ad+v.ch; if(n>t.left) return toast('العدد أكبر من المتاح','err'); t.left-=n; draw();
            $('.sheet .body').innerHTML=`<div class="success"><div class="check">${I.check}</div><h3>تم الحجز المبدئي</h3><p>سدد قيمة الحجز خلال 72 ساعة لتأكيده.</p><div class="code-box">${refNo('TRP')}</div><button class="btn btn-primary" onclick="closeSheet()">تمام</button></div>`; toast('تم حجز '+n+' أماكن','ok'); };
        }); };
  }
};

function verifySheet(){
  openSheet(`<h3>التحقق من عضوية</h3><p class="sub">أدخل رقم العضوية — للتجربة: <b class="num">10234</b></p>
    <div class="field"><input class="input num" id="vno" inputmode="numeric" placeholder="رقم العضوية"></div>
    <button class="btn btn-primary" id="vb">${I.search} تحقق</button><div id="vr" class="mt-2"></div>`, s=>{
    $('#vb',s).onclick=()=>{ const v=$('#vno',s).value.trim(); if(!v) return $('#vno',s).classList.add('err');
      $('#vr',s).innerHTML = v===DEMO_MEMBER.no ? `<div class="summary"><div class="r"><span>الاسم</span><b>${DEMO_MEMBER.name}</b></div><div class="r"><span>الشعبة</span><b>${DEMO_MEMBER.div}</b></div><div class="r"><span>الحالة</span><b><span class="tag ok">عضوية سارية</span></b></div></div>`
        : `<div class="summary"><div class="r"><span>النتيجة</span><b><span class="tag lock">لا توجد عضوية بهذا الرقم</span></b></div></div>`; };
  });
}
function certSheet(){
  const m=member();
  openSheet(`<h3>إفادة عضوية</h3><p class="sub">اختر الجهة الموجّه إليها الإفادة</p>
    <div class="field"><select class="input" id="cto"><option>إلى من يهمه الأمر</option><option>جهة العمل</option><option>السفارات والقنصليات</option><option>البنوك</option></select></div>
    <button class="btn btn-primary" id="cb">إصدار الإفادة</button><div id="cr"></div>`, s=>{
    $('#cb',s).onclick=()=>{ $('#cr',s).innerHTML=`<div class="card mt-2" style="border-style:dashed"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><img src="${LOGO}" style="height:26px"><small class="num muted">${refNo('CRT')}</small></div>
      <b style="font-size:14px">${$('#cto',s).value}</b><p style="font-size:13.5px;color:#3c494f;margin-top:6px">تشهد نقابة المهن السينمائية بأن السيد/ <b>${m.name}</b> عضو عامل بالنقابة — شعبة ${m.div} — برقم عضوية <b class="num">${m.no}</b>، وأن عضويته ${isPaid(m)?'سارية':'مسجلة'} حتى تاريخه.</p></div>
      <button class="btn btn-light mt-1" id="dl">${I.download} حفظ PDF</button>`; $('#cb',s).disabled=true; $('#dl',s).onclick=()=>toast('تم حفظ الإفادة','ok'); };
  });
}

/* ================= ROUTER ================= */
const TAB_ORDER = ['home','services','card','news','profile'];
let current = null, currentPath = null;
function resolve(path){
  if(path.startsWith('news/')) return {key:'article', arg:path.split('/')[1]};
  return {key:path, arg:null};
}
const depth = p => p.split('/').length + (S[resolve(p).key]?.tab ? 0 : 1) - (p.startsWith('s/')||p.startsWith('news/') ? 1 : 0);

function nav(path, replace=false){
  if(replace){ history.replaceState({p:path},'', '#/'+path); render(path,'fade'); }
  else location.hash = '#/'+path;
}
function render(path, mode){
  let {key,arg} = resolve(path);
  if(!S[key]) { key='home'; path='home'; }
  const svcDef = key.startsWith('s/') && SERVICES.find(x=>x.id===key.slice(2));
  if(svcDef && svcDef.access==='member' && !member()){ lockedSheet(); history.replaceState({},'', '#/'+(currentPath||'home')); if(current) return; key='home'; path='home'; }
  const def = S[key];
  const el = document.createElement('section');
  el.className = 'screen ' + (def.cls||'') + (def.tab ? '' : ' no-tab');
  el.innerHTML = def.render(arg);
  const stack = $('#stack'); const old = current;
  stack.appendChild(el);
  def.mount && def.mount(el, arg);
  if(old){
    const inC = mode==='push'?'enter-push':mode==='pop'?'enter-pop':'enter-fade';
    const outC = mode==='push'?'leave-push':mode==='pop'?'leave-pop':'leave-fade';
    el.classList.add(inC); old.classList.add(outC);
    setTimeout(()=>{ old.remove(); el.classList.remove(inC); }, 520);
  }
  current = el; currentPath = path;
  // tabbar
  const tb = $('.tabbar');
  tb.classList.toggle('hide', !def.tab);
  $$('.tabbar [data-tab]').forEach(t=>t.classList.toggle('active', t.dataset.tab===def.tab));
}
window.addEventListener('hashchange',()=>{
  const p = location.hash.replace(/^#\//,'') || 'home';
  if(p===currentPath) return;
  const a = S[resolve(currentPath||'home').key], b = S[resolve(p).key] || {};
  let mode = 'fade';
  if(a && b){
    if(a.tab && !b.tab) mode='push';
    else if(!a.tab && b.tab) mode='pop';
    else if(!a.tab && !b.tab) mode = depth(p) >= depth(currentPath) ? 'push' : 'pop';
  }
  if(p==='login' || currentPath==='login') mode='fade';
  render(p, mode);
});

/* global clicks */
document.addEventListener('click', e=>{
  const go = e.target.closest('[data-go]'); const svc = e.target.closest('[data-svc]');
  const back = e.target.closest('[data-back]'); const home = e.target.closest('[data-home]');
  if(go){ e.preventDefault(); closeSheet(); nav(go.dataset.go); }
  else if(svc){ e.preventDefault(); openService(svc.dataset.svc); }
  else if(back){ e.preventDefault(); history.length>1 ? history.back() : nav('home'); }
  else if(home){ e.preventDefault(); nav('home'); }
});
$$('.tabbar [data-tab]').forEach(t=>t.addEventListener('click',()=>{ const k=t.dataset.tab; if(k===currentPath){ current.scrollTo({top:0,behavior:'smooth'}); return; } nav(k); }));

/* boot */
setTimeout(()=>{
  $('.splash').classList.add('out');
  const start = location.hash.replace(/^#\//,'');
  if(!member() && !isGuest()) nav('login', true);
  else nav(start && start!=='login' ? start : 'home', true);
}, 1700);
