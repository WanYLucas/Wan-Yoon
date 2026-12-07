/* =====================================================================
   UI — language, navigation & transitions, archive, lightbox, cursor…
   ===================================================================== */
(function(){
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const html=document.documentElement, A=WY.audio;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
  const L=()=>html.dataset.lang;
  const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  /* ---------- language ---------- */
  function setLang(l){ html.dataset.lang=l; html.lang=l; store.set("wy-lang",l); document.dispatchEvent(new Event("wy:lang")); }
  setLang(store.get("wy-lang") || "ko");
  $("#langBtn").addEventListener("click",()=>setLang(L()==="ko"?"en":"ko"));

  /* ---------- sound button + meter ---------- */
  const sb=$("#soundBtn"), sbt=sb.querySelector(".snd__txt"), sbars=sb.querySelectorAll(".snd__bars i");
  sb.addEventListener("click",()=>{ A.enabled ? A.disable() : A.enable(); });
  A.on(()=>{ sb.setAttribute("aria-pressed",A.enabled); sbt.textContent=A.enabled?"Sound on":"Sound off"; });
  (function meter(){ const lv=A.live()?A.read():0; sbars.forEach((b,i)=>b.style.height=(3+Math.min(8,lv*30*(1+Math.sin(performance.now()/90+i*1.7)*.5)))+"px"); requestAnimationFrame(meter); })();

  // toast hint when someone strikes the plate with sound off
  let hinted=false;
  document.addEventListener("wy:hint",()=>{ if(hinted) return; hinted=true;
    const t=document.createElement("button"); t.className="toast";
    t.innerHTML=`<span class="ko">소리를 켜면 판이 울립니다 — 켜기</span><span class="en">Turn sound on to hear the plate</span>`;
    Object.assign(t.style,{position:"fixed",left:"50%",bottom:"84px",transform:"translateX(-50%)",zIndex:120,padding:"10px 18px",borderRadius:"99px",background:"#ff5a2a",color:"#0d0d0c",font:"500 13px var(--sans)",boxShadow:"0 10px 30px rgba(0,0,0,.4)"});
    t.onclick=()=>{ A.enable(); t.remove(); }; document.body.appendChild(t); setTimeout(()=>t.remove(),5000);
  });

  /* ---------- nav: burger, current section, wipe jumps ---------- */
  const nav=$("#nav"), burger=$("#burger");
  burger.addEventListener("click",()=>{ const o=!nav.classList.contains("open"); nav.classList.toggle("open",o); burger.setAttribute("aria-expanded",o); });
  const wipe=$(".wipe");
  function jump(hash, x, y){
    const el=hash==="#top"?document.body:$(hash); if(!el) return;
    nav.classList.remove("open");
    if (reduce){ el.scrollIntoView(); return; }
    wipe.style.setProperty("--x",x+"px"); wipe.style.setProperty("--y",y+"px");
    wipe.className="wipe in";
    if (A.enabled) A.strike(A.midi(74+Math.floor(Math.random()*5)), .25, {inst:"glass"});
    setTimeout(()=>{ (hash==="#top"?window.scrollTo(0,0):el.scrollIntoView()); history.replaceState(null,"",hash==="#top"?" ":hash);
      requestAnimationFrame(()=>{ wipe.className="wipe out"; }); },560);
  }
  $$("[data-jump]").forEach(a=>a.addEventListener("click",e=>{ e.preventDefault(); jump(a.getAttribute("href"), e.clientX||innerWidth/2, e.clientY||innerHeight/2); }));
  const links=$$(".nav__links a");
  /* nav: frosted bar after the hero, light/dark to match the section underneath */
  { const navEl=$("#nav"); let tick=false;
    const upd=()=>{ tick=false; const solid=scrollY>innerHeight*.75; navEl.classList.toggle("is-solid",solid);
      let paper=false; if(solid){ const y=navEl.offsetHeight+2; const el=document.elementFromPoint(innerWidth/2,y); paper=!!(el&&el.closest(".sec--paper")); }
      navEl.classList.toggle("on-paper",paper); };
    addEventListener("scroll",()=>{ if(!tick){ tick=true; requestAnimationFrame(upd); } },{passive:true}); addEventListener("resize",upd); upd(); }
  const secIO=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ links.forEach(a=>a.classList.toggle("cur",a.getAttribute("href")==="#"+en.target.id)); } }),{rootMargin:"-45% 0px -50% 0px"});
  $$("main > section[id]").forEach(s=>secIO.observe(s));

  /* ---------- split headings + reveals ---------- */
  $$(".split").forEach(h=>{
    // letters animate one by one, but each word (and "작곡·" / "편곡") stays on one line;
    // the middle dot gets its own class so it reads as a separator, not part of a letter
    const walk=n=>{ [...n.childNodes].forEach(c=>{ if(c.nodeType===3){ const f=document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(tok=>{ if(!tok) return; if(/^\s+$/.test(tok)){ f.appendChild(document.createTextNode(" ")); return; }
          tok.split(/(?<=·)/).forEach(part=>{ const w=document.createElement("span"); w.className="wd";
            [...part].forEach(ch=>{ const s=document.createElement("span"); s.className=ch==="·"?"ch sep":"ch"; s.textContent=ch; if(ch==="·") s.setAttribute("aria-hidden","true"); w.appendChild(s); });
            f.appendChild(w); }); });
        c.replaceWith(f); } else walk(c); }); };
    walk(h);
    [h.querySelectorAll(".ko .ch"),h.querySelectorAll(".en .ch"),h.querySelectorAll(":scope > .wd .ch")].forEach(g=>g.forEach((c,i)=>c.style.setProperty("--i",i)));
  });
  const rio=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); rio.unobserve(en.target);} }),{threshold:.12});
  const observeReveals=()=>$$(".reveal:not(.in), .sec__head:not(.in)").forEach(el=>rio.observe(el));

  /* ---------- cursor ---------- */
  if (fine){
    const cur=$(".cursor"), dot=$(".cursor__dot"), ring=$(".cursor__ring"), lab=$(".cursor__label");
    let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
    addEventListener("pointermove",e=>{ x=e.clientX; y=e.clientY; },{passive:true});
    (function f(){ rx+=(x-rx)*.18; ry+=(y-ry)*.18; dot.style.transform=`translate(${x}px,${y}px)`; ring.style.transform=`translate(${rx}px,${ry}px)`; requestAnimationFrame(f); })();
    document.addEventListener("pointerover",e=>{
      const t=e.target.closest("a,button,label,.card,.row,.gal__item,.bar,.press,#plate,#spectro");
      cur.classList.remove("is-link","is-label"); lab.textContent="";
      if(!t) return;
      if (t.classList.contains("bar")){ cur.classList.add("is-label"); lab.textContent=t.dataset.n; ring.style.borderColor="#fff"; return; }
      if (t.id==="plate"){ cur.classList.add("is-label"); lab.textContent=""; return; }
      if (t.matches(".card,.row,.press")){ cur.classList.add("is-link","is-label"); lab.textContent=L()==="ko"?"보기":"View"; return; }
      if (t.matches(".gal__item")){ cur.classList.add("is-link","is-label"); lab.textContent="Drag"; return; }
      cur.classList.add("is-link");
    });
    document.addEventListener("pointerleave",()=>cur.classList.add("is-hidden"));
    document.addEventListener("pointerenter",()=>cur.classList.remove("is-hidden"));
  }

  /* ---------- dates ---------- */
  const today=new Date(); today.setHours(0,0,0,0);
  const P=WY.performances.map((p,i)=>({...p,_i:i, _d:p.date?new Date(p.date+"T00:00:00"):null, _e:p.end?new Date(p.end+"T00:00:00"):null}));
  const fmt=p=>{ if(!p.date) return "—"; const d=p.date.replaceAll("-","."); if(!p.end) return d; const e=p.end.split("-"); const s=p.date.split("-"); return d+" – "+(e[0]!==s[0]?e.join("."):e[1]!==s[1]?e[1]+"."+e[2]:e[2]); };
  const yearOf=p=>p.date?p.date.slice(0,4):(p.year||"—");
  const isPast=p=>p._d && (p._e||p._d) < today;
  const roleTxt=p=> p.role ? esc(p.role) : `<span class="ko">역할 업데이트 예정</span><span class="en">Role TBA</span>`;

  /* ---------- performances: chips, wall, index ---------- */
  const pastCount=P.filter(p=>!p._d||isPast(p)).length;
  const years=P.filter(p=>p._d).map(p=>+p.date.slice(0,4));
  $("#perfCount").innerHTML=`<span class="ko"><b>${P.length}</b>개의 무대 · ${Math.min(...years)}–${Math.max(...years)} · 오케스트라부터 재즈 클럽까지</span><span class="en"><b>${P.length}</b> stages · ${Math.min(...years)}–${Math.max(...years)} · from concert halls to jazz clubs</span>`;
  let cat="all";
  const chips=$("#chips");
  WY.categories.forEach(c=>{
    const n=c.id==="all"?P.length:P.filter(p=>p.cat===c.id).length;
    const b=document.createElement("button"); b.dataset.cat=c.id; b.className=c.id==="all"?"on":""; b.setAttribute("role","tab");
    b.innerHTML=`<span class="ko">${c.ko}</span><span class="en">${c.en}</span><sup>${n}</sup>`;
    b.onclick=()=>{ cat=c.id; $$("#chips button").forEach(x=>x.classList.toggle("on",x===b)); filter(); if(A.enabled) A.strike(A.midi(62+WY.categories.indexOf(c)*2),.3,{inst:"marimba"}); };
    chips.appendChild(b);
  });
  const wall=$("#wall"), idx=$("#index");
  const byYear={}; P.forEach(p=>{ (byYear[yearOf(p)]=byYear[yearOf(p)]||[]).push(p); });
  const yKeys=Object.keys(byYear).sort((a,b)=>a==="—"?1:b==="—"?-1:b-a);
  let wallHTML="", idxHTML="";
  yKeys.forEach(y=>{
    wallHTML+=`<div class="yr" data-y="${y}"><h3>${y==="—"?"Undated":y}</h3><span class="mono">${byYear[y].length} <span class="ko">공연</span><span class="en">${byYear[y].length>1?"events":"event"}</span></span></div>`;
    byYear[y].forEach(p=>{
      const up=p._d && !isPast(p);
      const flag=up?`<span class="flag">UPCOMING</span>`:p.check?`<span class="flag" style="background:#8b867c">CHECK</span>`:"";
      if (p.img){
        wallHTML+=`<button class="card" data-i="${p._i}" data-cat="${p.cat}"><div class="card__in">
        <img src="assets/img/posters/thumb/${p.img}.webp" alt="${esc(p.title)} poster" loading="lazy" decoding="async">
        <span class="card__shine"></span>${flag}</div>
        <span class="card__meta"><span class="d">${fmt(p)}</span><span class="t">${esc(p.title)}</span><span class="v">${esc(p.venue)}</span></span></button>`;
      } else {
        const md=p.date?p.date.slice(5).replace("-","."):"—";
        wallHTML+=`<div class="card card--txt" data-cat="${p.cat}"><div class="card__in"><div class="txtc${up?" up":""}">${flag}
          <span class="txtc__d">${md}</span><span class="txtc__t">${esc(p.title)}</span>
          <span class="txtc__v mono">${esc(p.venue)}</span>${p.role?`<span class="txtc__r mono">${esc(p.role)}</span>`:""}</div></div></div>`;
      }
      idxHTML+=`<button class="row" data-i="${p._i}" data-cat="${p.cat}" data-img="${p.img||""}"><span class="d">${fmt(p)}</span><span class="t">${esc(p.title)}<small>${esc(p.sub)}</small></span><span class="v">${esc(p.venue)}</span><span class="r ${p.role?"has":""}">${roleTxt(p)}</span></button>`;
    });
  });
  wall.innerHTML=wallHTML; idx.innerHTML=idxHTML;
  const perfBar=$(".perf__bar");
  function filter(){
    // batch all class changes in one pass, then one layout; keep the list top in view
    $$("#wall .card, #index .row").forEach(el=>el.classList.toggle("is-hide", cat!=="all" && el.dataset.cat!==cat));
    $$("#wall .yr").forEach(y=>{ let n=y.nextElementSibling, any=false; while(n && !n.classList.contains("yr")){ if(!n.classList.contains("is-hide")) any=true; n=n.nextElementSibling; } y.classList.toggle("is-hide",!any); });
    const list=wall.hidden?idx:wall, top=list.getBoundingClientRect().top, off=(perfBar.getBoundingClientRect().height||0)+(innerWidth>760?80:20);
    if (top<off) window.scrollTo(0, scrollY+top-off);
    if (!reduce){ list.classList.remove("swap"); void list.offsetWidth; list.classList.add("swap"); }
  }
  $$(".views button").forEach(b=>b.onclick=()=>{ $$(".views button").forEach(x=>x.classList.toggle("on",x===b)); const w=b.dataset.view==="wall"; wall.hidden=!w; idx.hidden=w; });

  // 3D tilt + shine on poster cards
  if (fine && !reduce){
    wall.addEventListener("pointermove",e=>{ const c=e.target.closest(".card"); if(!c) return; const r=c.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
      const inn=c.querySelector(".card__in"); inn.style.transform=`rotateY(${(x-.5)*14}deg) rotateX(${(.5-y)*14}deg) translateZ(10px)`; inn.style.setProperty("--mx",x*100+"%"); inn.style.setProperty("--my",y*100+"%"); });
    wall.addEventListener("pointerout",e=>{ const c=e.target.closest(".card"); if(c && !c.contains(e.relatedTarget)) c.querySelector(".card__in").style.transform=""; });
    // each poster is a quiet note when sound is on
    let lastC=null; wall.addEventListener("pointerover",e=>{ const c=e.target.closest(".card[data-i]"); if(!c||c===lastC) return; lastC=c; if(A.enabled){ const p=P[c.dataset.i]; const yr=+(p.date||"2020").slice(0,4); A.strike(A.midi([62,64,65,67,69,72,74][(+c.dataset.i)%7]+(yr-2021)*0), .14, {inst:"glass"}); } });
  }
  // index row → floating poster preview
  const pv=$("#preview"), pvi=pv.querySelector("img");
  if (fine){
    idx.addEventListener("pointermove",e=>{ const r=e.target.closest(".row"); if(!r||!r.dataset.img){pv.classList.remove("on");return;} const src=`assets/img/posters/thumb/${r.dataset.img}.webp`; if(!pvi.src.endsWith(src)) pvi.src=src; pv.classList.add("on"); pv.style.transform=`translate(${e.clientX+40}px,${e.clientY-140}px)`; });
    idx.addEventListener("pointerleave",()=>pv.classList.remove("on"));
  }

  /* ---------- lightbox ---------- */
  const lb=$("#lb"), lbImg=$("#lbImg"), lbCap=$("#lbCap"); let list=[], pos=0, lastFocus=null;
  function openLB(items, i){ list=items; pos=i; lastFocus=document.activeElement; lb.hidden=false; document.body.style.overflow="hidden"; showLB(); $("#lbX").focus(); }
  function showLB(){ const it=list[pos]; lbImg.src=it.src; lbImg.alt=it.alt||""; lbCap.innerHTML=it.cap||""; lbImg.style.animation="none"; lbImg.offsetHeight; lbImg.style.animation=""; }
  function closeLB(){ lb.hidden=true; document.body.style.overflow=""; lastFocus&&lastFocus.focus(); }
  $("#lbX").onclick=closeLB; lb.addEventListener("click",e=>{ if(e.target===lb||e.target.tagName==="FIGURE") closeLB(); });
  $("#lbPrev").onclick=()=>{ pos=(pos-1+list.length)%list.length; showLB(); };
  $("#lbNext").onclick=()=>{ pos=(pos+1)%list.length; showLB(); };
  addEventListener("keydown",e=>{ if(lb.hidden) return; if(e.key==="Escape") closeLB(); if(e.key==="ArrowLeft") $("#lbPrev").click(); if(e.key==="ArrowRight") $("#lbNext").click(); });
  const posterItems=()=>$$(cat==="all"?"#wall .card[data-i]":"#wall .card[data-i]:not(.is-hide)").map(c=>{ const p=P[c.dataset.i];
    return { i:+c.dataset.i, src:`assets/img/posters/full/${p.img}.webp`, alt:p.title,
      cap:`<span class="d">${fmt(p)}</span>${esc(p.title)}<small>${esc(p.sub)} — ${esc(p.venue)}</small><small>${roleTxt(p)}${p.check?' · <span class="ko">정보 확인 필요</span><span class="en">details to confirm</span>':""}</small>` }; });
  [wall,idx].forEach(el=>el.addEventListener("click",e=>{ const c=e.target.closest("[data-i]"); if(!c) return; if(!P[c.dataset.i].img) return; const items=posterItems(); const k=items.findIndex(x=>x.i===+c.dataset.i); openLB(items, Math.max(0,k)); }));
  $(".press").addEventListener("click",()=>openLB([{src:"assets/img/photos/full/press-2019.webp",alt:"Press",cap:'<span class="d">2019.07.17</span>음악교육신문 — 퍼커셔니스트 윤완, Southern California Marimba 국제 콩쿠르 Scholastic 부문 우승'}],0));

  /* ---------- awards ---------- */
  $("#awards").innerHTML=WY.awards.map(a=>`<li class="nY"><div><span class="ko">${esc(a.ko)}</span><span class="en">${esc(a.en)}</span></div></li>`).join("");

  /* ---------- training / workshops ---------- */
  $("#training").innerHTML=WY.cv.training.map(t=>`<li><span>${esc(t.year)}</span><div><span class="ko">${esc(t.ko)}</span><span class="en">${esc(t.en)}</span></div></li>`).join("");

  /* ---------- research ---------- */
  $("#interests").innerHTML=WY.interests.map(x=>`<li><span class="ko">${esc(x.ko)}</span><span class="en">${esc(x.en)}</span></li>`).join("");
  $("#projects").innerHTML=WY.works.map(w=>`<article class="proj reveal">
    <div class="proj__vis"><canvas data-vis="${w.visual}" aria-hidden="true"></canvas></div>
    <div class="proj__body">
      <div class="proj__top mono"><span>${esc(w.year)} · ${esc(w.tag)}</span><span class="st">${esc(w.status)}</span></div>
      <h3>${esc(w.title)}</h3>
      <p class="ko">${esc(w.ko)}</p><p class="en">${esc(w.en)}</p>
      <div class="stack">${w.stack.map(s=>`<span>${esc(s)}</span>`).join("")}</div>
    </div></article>`).join("");
  $$("[data-vis]").forEach(c=>WY.cardVis(c,c.dataset.vis));

  /* ---------- upcoming + hero pill ---------- */
  const ups=P.filter(p=>p._d && !isPast(p)).sort((a,b)=>a._d-b._d);
  const dd=d=>Math.round((d-today)/864e5);
  let upHTML=ups.map(p=>{ const n=dd(p._d); return `<article class="upc reveal">
      <div class="upc__d"><small>${p.date.slice(0,4)} · ${["SUN","MON","TUE","WED","THU","FRI","SAT"][p._d.getDay()]}</small>${p.date.slice(5).replace("-",".")}</div>
      <div class="upc__t">${esc(p.title)}<small>${esc(p.sub)}</small></div>
      <div class="upc__v">${esc(p.venue)}<br><span class="cd">${n===0?"TODAY":n>0?"D−"+n:""}</span></div>
      ${p.img?`<img src="assets/img/posters/thumb/${p.img}.webp" alt="" loading="lazy">`:""}</article>`; }).join("");
  upHTML+=WY.upcomingExtra.map(u=>`<article class="upc reveal">
      <div class="upc__d tba"><small>TBA</small>Soon</div>
      <div class="upc__t"><span class="ko">${esc(u.ko)}</span><span class="en">${esc(u.title)}</span><small>${esc(u.note)}</small></div>
      <div class="upc__v">${esc(u.venue)}</div></article>`).join("");
  $("#upList").innerHTML=upHTML;
  if (ups[0]){ const p=ups[0]; $("#heroNext").innerHTML=`<span class="pulse"></span><span class="mono">Next · ${fmt(p)}</span><span class="t">${esc(p.title)}</span>`; }

  /* ---------- gallery (drag to scroll) ---------- */
  const tr=$("#galTrack");
  tr.innerHTML=WY.gallery.map((g,i)=>`<figure class="gal__item"><img src="assets/img/photos/thumb/${g}.webp" data-full="assets/img/photos/full/${g}.webp" alt="Wan Yoon on stage — photo ${i+1}" loading="lazy" draggable="false"><span>${String(i+1).padStart(2,"0")}</span></figure>`).join("");
  let dn=false,sx=0,sl=0,moved=0;
  tr.addEventListener("pointerdown",e=>{ if(e.pointerType!=="mouse") return; dn=true; moved=0; sx=e.clientX; sl=tr.scrollLeft; tr.classList.add("drag"); });
  addEventListener("pointermove",e=>{ if(!dn) return; const d=e.clientX-sx; moved=Math.max(moved,Math.abs(d)); tr.scrollLeft=sl-d; });
  addEventListener("pointerup",()=>{ dn=false; tr.classList.remove("drag"); });
  tr.addEventListener("wheel",e=>{ if(Math.abs(e.deltaY)>Math.abs(e.deltaX) && ((e.deltaY>0 && tr.scrollLeft<tr.scrollWidth-tr.clientWidth-2)||(e.deltaY<0&&tr.scrollLeft>0))){ e.preventDefault(); tr.scrollLeft+=e.deltaY; } },{passive:false});
  tr.addEventListener("click",e=>{ if(moved>6) return; const im=e.target.closest("img"); if(!im) return; const imgs=$$("#galTrack img"); openLB(imgs.map(x=>({src:x.dataset.full,alt:x.alt,cap:""})), imgs.indexOf(im)); });

  /* ---------- contact ---------- */
  const C=WY.contact, tba=`<span class="t"><span class="ko">업데이트 예정</span><span class="en">Coming soon</span></span>`;
  const ems=C.emails||(C.email?[C.email]:[]);
  $("#cEmail").innerHTML=ems.length?ems.map(e=>`<a href="mailto:${esc(e)}">${esc(e)}</a>`).join("<br>"):tba;
  $("#cCv").innerHTML=C.cv?`<a href="${esc(C.cv)}">CV — <span class="ko">보기·PDF</span><span class="en">view · PDF</span> ↗</a>`:tba;
  const soc=[...(C.instagram||[]).map(i=>`<a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.handle)} ↗</a>`), ...(C.youtube||[]).map(y=>`<a href="${esc(y.url)}" target="_blank" rel="noopener">${esc(y.label)} ↗</a>`)].filter(Boolean);
  $("#cSocial").innerHTML=soc.length?soc.join("<br>"):tba;
  ["cEmail","cCv","cSocial"].forEach(id=>$("#"+id).classList.remove("tba"));
  $("#yr").textContent=new Date().getFullYear();

  WY.fixBreaks && WY.fixBreaks(document.body);
  observeReveals();
  document.addEventListener("wy:lang",()=>{ /* re-render bits that use L() */ });
})();
