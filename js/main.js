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
  sb.addEventListener("click",()=>{ if (A.enabled) A.disable(); else { A.enable(); A.greet(); } });
  A.on(()=>{ sb.setAttribute("aria-pressed",A.enabled); sbt.innerHTML="<i>Sound </i>"+(A.enabled?"on":"off"); });
  (function meter(){ const lv=A.live()?A.read():0; sbars.forEach((b,i)=>b.style.height=(3+Math.min(8,lv*30*(1+Math.sin(performance.now()/90+i*1.7)*.5)))+"px"); requestAnimationFrame(meter); })();

  // toast hint when someone strikes the plate with sound off
  let hinted=false;
  document.addEventListener("wy:hint",()=>{ if(hinted) return; hinted=true;
    const t=document.createElement("button"); t.className="toast";
    t.innerHTML=`<span class="ko">소리를 켜면 판이 울립니다 — 켜기</span><span class="en">Turn sound on to hear the plate</span>`;
    Object.assign(t.style,{position:"fixed",left:"50%",bottom:"84px",transform:"translateX(-50%)",zIndex:120,padding:"10px 18px",borderRadius:"99px",background:"#ff5a2a",color:"#0d0d0c",font:"500 13px var(--sans)",boxShadow:"0 10px 30px rgba(0,0,0,.4)"});
    t.onclick=()=>{ A.enable(); A.greet(); t.remove(); }; document.body.appendChild(t); setTimeout(()=>t.remove(),5000);
  });

  /* ---------- pages: every menu item opens its own view, no long scroll ----------
     hash → [section, tab]. Old links such as #upcoming and #gallery keep working. */
  const ROUTES={ top:["hero"], about:["about","bio"], awards:["about","awards"], training:["about","training"],
    performances:["performances","archive"], upcoming:["performances","upcoming"], gallery:["performances","gallery"],
    compositions:["compositions"], media:["media","own"], youtube:["media","youtube"], research:["research"], lab:["lab"], contact:["contact"] };
  const ORDER=["about","performances","compositions","media","research","lab","contact"];
  const nav=$("#nav"), burger=$("#burger"), main=$("main"), wipe=$(".wipe"), links=$$(".nav__links a");
  const label=v=>links.find(a=>a.getAttribute("href")==="#"+v).innerHTML;
  const setMenu=o=>{ nav.classList.toggle("open",o); burger.setAttribute("aria-expanded",o); };
  burger.addEventListener("click",()=>setMenu(!nav.classList.contains("open")));
  addEventListener("keydown",e=>{ if(e.key==="Escape") setMenu(false); });
  if ("scrollRestoration" in history) history.scrollRestoration="manual";

  // previous / next at the foot of each page
  ORDER.forEach((v,i)=>{ if(v==="contact") return; const prev=ORDER[i-1]||"top", next=ORDER[i+1];
    const n=document.createElement("nav"); n.className="pager"; n.setAttribute("aria-label","Pages");
    n.innerHTML=`<a href="#${prev}" data-jump>← ${prev==="top"?'<span class="ko">처음</span><span class="en">Home</span>':label(prev)}</a><a class="pager__next" href="#${next}" data-jump>${label(next)} →</a>`;
    $("#"+v).appendChild(n); });

  function navTone(){ const solid=WY.view!=="hero" && scrollY>8; nav.classList.toggle("is-solid",solid); nav.classList.toggle("on-paper",solid && WY.view==="about"); }
  { let tick=false; addEventListener("scroll",()=>{ if(!tick){ tick=true; requestAnimationFrame(()=>{ tick=false; navTone(); }); } },{passive:true}); }

  function retitle(){ const a=links.find(x=>x.getAttribute("href")==="#"+WY.view); const t=a&&(a.querySelector("."+L())||a.lastChild).textContent.replace(/\u2060/g,""); document.title=(t?t+" — ":"")+"Wan-Yoon | 윤완"; }
  function show(key, y){
    const [v,tab]=ROUTES[key], sec=$("#"+v);
    $$("main > section").forEach(s=>s.classList.toggle("is-active",s===sec));
    sec.querySelectorAll(".panel").forEach(p=>p.hidden=p.dataset.panel!==tab);
    sec.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
    links.forEach(a=>{ const on=a.getAttribute("href")==="#"+v; a.classList.toggle("cur",on); on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"); });
    WY.view=v; WY.tab=tab; html.dataset.view=v; html.classList.remove("deep");
    scrollTo(0,y||0); navTone(); retitle();
    document.dispatchEvent(new Event("wy:view"));
  }
  const keyOf=h=>{ const k=(h||"").replace("#","").trim(); return ROUTES[k]?k:"top"; };
  let timer=0;
  function travel(key, {y=0,x,py,done}={}){
    const [v,tab]=ROUTES[key], sameView=v===WY.view; setMenu(false); clearTimeout(timer);
    wipe.className="wipe"; main.classList.remove("leave");
    const land=()=>{ show(key,y); done&&done(); };
    if (reduce || sameView){ land(); return; }
    if (A.enabled) A.strike(A.midi(74+Math.floor(Math.random()*5)), .25, {inst:"glass"});
    if (v==="hero" || WY.view==="hero"){          // the big circle only marks entering / leaving the plate
      wipe.style.setProperty("--x",(x??innerWidth/2)+"px"); wipe.style.setProperty("--y",(py??innerHeight/2)+"px"); void wipe.offsetWidth;
      wipe.className="wipe in"; timer=setTimeout(()=>{ land(); requestAnimationFrame(()=>{ wipe.className="wipe out"; }); },430);
    } else { main.classList.add("leave"); timer=setTimeout(()=>{ main.classList.remove("leave"); land(); },160); }
  }
  WY.go=(hash,done,e)=>{ const key=keyOf(hash), now=keyOf(location.hash);
    if (key!==now){ history.replaceState({y:scrollY},""); history.pushState({y:0},"",key==="top"?location.pathname+location.search:"#"+key); }
    travel(key,{done,x:e&&e.clientX||undefined,py:e&&e.clientY||undefined}); };
  addEventListener("popstate",e=>travel(keyOf(location.hash),{y:e.state&&e.state.y||0}));
  document.addEventListener("click",e=>{ const a=e.target.closest("[data-jump],[data-go],.skip"); if(!a||e.metaKey||e.ctrlKey) return; e.preventDefault(); WY.go(a.dataset.go||a.getAttribute("href"),null,e); });
  document.addEventListener("wy:lang",retitle);
  // arrow keys move between tabs
  $$(".tabs").forEach(t=>t.addEventListener("keydown",e=>{ const d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0; if(!d) return; const b=[...t.children], n=b[(b.indexOf(document.activeElement)+d+b.length)%b.length]; n.focus(); n.click(); }));

  /* ---------- bio: short version first ---------- */
  { const b=$("#bioMore"), box=$(".about__body"); const set=o=>{ box.classList.toggle("is-full",o); b.setAttribute("aria-expanded",o);
      b.innerHTML=o?'<span class="ko">접기</span><span class="en">Show less</span>':'<span class="ko">전체 소개 읽기</span><span class="en">Read full biography</span>'; };
    set(false); b.onclick=()=>{ const o=!box.classList.contains("is-full"); set(o); if(!o) box.scrollIntoView({block:"center"}); }; }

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
  const B2=(ko,en)=>en?`<span class="ko">${esc(ko)}</span><span class="en">${esc(en)}</span>`:esc(ko);
  let dayKey=WY.today(), today=new Date(dayKey+"T00:00:00");
  const P=WY.performances.map((p,i)=>({...p,_i:i, _d:p.date?new Date(p.date+"T00:00:00"):null, _e:p.end?new Date(p.end+"T00:00:00"):null}));
  const fmt=p=>{ if(!p.date) return "—"; const d=p.date.replaceAll("-","."); if(!p.end) return d; const e=p.end.split("-"); const s=p.date.split("-"); return d+" – "+(e[0]!==s[0]?e.join("."):e[1]!==s[1]?e[1]+"."+e[2]:e[2]); };
  const yearOf=p=>p.date?p.date.slice(0,4):(p.year||"—");
  const isPast=p=>p._d && (p._e||p._d) < today;
  const isNow=p=>p._d && p._d<=today && !isPast(p);      // on stage today (or running over several days)
  const roleTxt=p=> p.role ? esc(p.role) : `<span class="ko">역할 업데이트 예정</span><span class="en">Role TBA</span>`;

  /* ---------- performances: year × category filters, wall / index ---------- */
  const wall=$("#wall"), idx=$("#index"), more=$("#perfMore"), chips=$("#chips"), yrs=$("#yrs");
  const allYears=[...new Set(P.map(yearOf))].sort((a,b)=>b-a);
  const span=`${allYears[allYears.length-1]}–${allYears[0]}`;
  const STEP=innerWidth>760?18:8;
  let cat="all", year="all", view="wall", limit=STEP;
  const hit=(p,c,y)=>(c==="all"||p.cat===c)&&(y==="all"||yearOf(p)===y);
  const shown=()=>P.filter(p=>hit(p,cat,year));

  chips.innerHTML=WY.categories.map(c=>`<button data-cat="${c.id}"><span class="ko">${c.ko}</span><span class="en">${c.en}</span><sup></sup></button>`).join("");
  yrs.innerHTML=["all",...allYears].map(y=>`<button data-y="${y}">${y==="all"?'<span class="ko">전체</span><span class="en">All</span>':y}<sup></sup></button>`).join("");
  const again=()=>{ limit=STEP; renderPerf(true); };
  // an empty combination never dead-ends: the other filter opens up instead
  chips.addEventListener("click",e=>{ const b=e.target.closest("button"); if(!b) return; cat=b.dataset.cat; if(!shown().length) year="all"; again();
    if(A.enabled) A.strike(A.midi(62+WY.categories.findIndex(c=>c.id===cat)*2),.3,{inst:"marimba"}); });
  yrs.addEventListener("click",e=>{ const b=e.target.closest("button"); if(!b) return; year=b.dataset.y; if(!shown().length) cat="all"; again();
    if(A.enabled) A.strike(A.midi(74-allYears.indexOf(year)*2),.3,{inst:"vibes"}); });
  $("#perfReset").onclick=()=>{ cat=year="all"; again(); };
  $$(".views button").forEach(b=>b.onclick=()=>{ view=b.dataset.view; again(); });
  more.onclick=()=>{ limit+=STEP; renderPerf(false); };

  function cardHTML(p){
    const up=p._d && !isPast(p);
    const flag=up?`<span class="flag${isNow(p)?" flag--now":""}">${isNow(p)?"TODAY":"UPCOMING"}</span>`:p.check?`<span class="flag" style="background:#8b867c">CHECK</span>`:"";
    if (p.img) return `<button class="card" data-i="${p._i}"><div class="card__in">
        <img src="assets/img/posters/thumb/${p.img}.webp" alt="${esc(p.title)} poster" loading="lazy" decoding="async">
        <span class="card__shine"></span>${flag}</div>
        <span class="card__meta"><span class="d">${fmt(p)}</span><span class="t">${B2(p.title,p.en)}</span><span class="v">${B2(p.venue,p.venueEn)}</span></span></button>`;
    return `<div class="card card--txt"><div class="card__in"><div class="txtc${up?" up":""}">${flag}
        <span class="txtc__d">${p.date?p.date.slice(5).replace("-","."):"—"}<small>${yearOf(p)}</small></span><span class="txtc__t">${B2(p.title,p.en)}</span>
        <span class="txtc__v mono">${B2(p.venue,p.venueEn)}</span>${p.role?`<span class="txtc__r mono">${esc(p.role)}</span>`:""}</div></div></div>`;
  }
  const rowHTML=p=>`<button class="row${p.img?"":" row--txt"}" data-i="${p._i}" data-img="${p.img||""}"><span class="d">${fmt(p)}</span><span class="t">${B2(p.title,p.en)}<small>${B2(p.sub,p.subEn)}</small></span><span class="v">${B2(p.venue,p.venueEn)}</span><span class="r ${p.role?"has":""}">${roleTxt(p)}</span></button>`;

  function renderPerf(fresh){
    const items=shown(), w=view==="wall", box=w?wall:idx, make=w?cardHTML:rowHTML;
    wall.hidden=!w; idx.hidden=w;
    if (fresh) box.innerHTML="";
    const from=box.children.length, frag=document.createElement("div");
    frag.innerHTML=items.slice(from,limit).map(make).join(""); WY.fixBreaks && WY.fixBreaks(frag); box.append(...frag.children);
    const left=items.length-limit; more.hidden=left<=0;
    more.innerHTML=`<span class="ko">더 보기</span><span class="en">Show more</span><sup>${Math.max(0,left)}</sup>`;
    chips.querySelectorAll("button").forEach(b=>{ const n=P.filter(p=>hit(p,b.dataset.cat,year)).length, on=b.dataset.cat===cat; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); b.classList.toggle("zero",!n); b.querySelector("sup").textContent=n; });
    yrs.querySelectorAll("button").forEach(b=>{ const n=P.filter(p=>hit(p,cat,b.dataset.y)).length, on=b.dataset.y===year; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); b.classList.toggle("zero",!n); b.querySelector("sup").textContent=n; });
    $$(".views button").forEach(b=>{ const on=b.dataset.view===view; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); });
    const c=WY.categories.find(x=>x.id===cat), y=year==="all"?span:year;
    $("#perfCount").innerHTML=`<span class="ko">${y}${cat==="all"?"":" · "+c.ko} — <b>${items.length}</b>개의 무대</span><span class="en">${y}${cat==="all"?"":" · "+c.en} — <b>${items.length}</b> ${items.length===1?"stage":"stages"}</span>`;
    $("#perfReset").hidden=cat==="all"&&year==="all";
    if (fresh){ const bar=$(".perf__bar"), over=bar.parentNode.getBoundingClientRect().top-64;   // keep the top of the list in view
      if (over<0 && WY.view==="performances") scrollTo(0,scrollY+over);
      if (!reduce){ box.classList.remove("swap"); void box.offsetWidth; box.classList.add("swap"); } }
  }
  renderPerf(true);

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
  function showLB(){ lb.classList.remove("zoom"); const it=list[pos]; lbImg.src=it.src; lbImg.alt=it.alt||""; lbCap.innerHTML=it.cap||""; lbImg.style.animation="none"; lbImg.offsetHeight; lbImg.style.animation=""; }
  function closeLB(){ lb.hidden=true; document.body.style.overflow=""; lastFocus&&lastFocus.focus(); }
  $("#lbX").onclick=closeLB; lb.addEventListener("click",e=>{ if(e.target===lb||e.target.tagName==="FIGURE") closeLB(); });
  // phones: tap a page to enlarge it, drag to read, tap again to go back
  lbImg.addEventListener("click",()=>{ if(innerWidth<=760) lb.classList.toggle("zoom"); });
  $("#lbPrev").onclick=()=>{ pos=(pos-1+list.length)%list.length; showLB(); };
  $("#lbNext").onclick=()=>{ pos=(pos+1)%list.length; showLB(); };
  addEventListener("keydown",e=>{ if(lb.hidden) return; if(e.key==="Escape") closeLB(); if(e.key==="ArrowLeft") $("#lbPrev").click(); if(e.key==="ArrowRight") $("#lbNext").click(); });
  // a poster plus, when there are any, its program pages
  const pagesOf=p=>{ const all=[p.img,...(p.pages||[])]; return all.map((f,k)=>({ i:k?-1:p._i, src:`assets/img/posters/full/${f}.webp`, alt:p.title+(k?` — program ${k}`:""),
      cap:`<span class="d">${fmt(p)}${p.time?" "+p.time:""}${all.length>1?` · ${k+1}/${all.length}`:""}</span>${B2(p.title,p.en)}<small>${p.sub?B2(p.sub,p.subEn)+" — ":""}${B2(p.venue,p.venueEn)}</small><small>${roleTxt(p)}${p.check?' · <span class="ko">정보 확인 필요</span><span class="en">details to confirm</span>':""}</small>` })); };
  const posterItems=()=>shown().filter(p=>p.img).flatMap(pagesOf);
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

  /* ---------- upcoming + hero pill ----------
     A concert happening today moves into its own large block above the rest,
     then drops off the list at midnight (Korean time) — also in a tab left open. */
  const WD=["SUN","MON","TUE","WED","THU","FRI","SAT"];
  const dd=d=>Math.round((d-today)/864e5);
  const subOf=p=>[B2(p.sub,p.subEn), p.role&&!(p.sub||"").includes(p.role.split("— ").pop())?esc(p.role):""].filter(Boolean).join(" · ");
  const posterBtn=(p,big)=>p.img?`<button class="upc__p" data-up="${p._i}"><img src="assets/img/posters/${big?"full":"thumb"}/${p.img}.webp" alt="${esc(p.title)} poster" ${big?"":'loading="lazy"'}><span>${p.pages?'<span class="ko">포스터·프로그램</span><span class="en">Poster &amp; program</span>':'<span class="ko">포스터</span><span class="en">Poster</span>'}</span></button>`:"";
  const where=p=>`${p.time?`<b>${esc(p.time)}</b> · `:""}${B2(p.venue,p.venueEn)}`;
  const nowHTML=p=>`<article class="now${p.img?"":" now--txt"}">
      ${posterBtn(p,true)}
      <div class="now__b">
        <p class="now__k"><span class="pulse"></span><b>D-DAY</b><span class="ko">오늘 공연</span><span class="en">Today</span></p>
        <h3>${B2(p.title,p.en)}</h3>
        <p class="now__w">${where(p)}</p>
        <p class="now__s">${p.date.replaceAll("-",".")} ${WD[p._d.getDay()]}${p._e?" – "+p.end.replaceAll("-","."):""}<br>${subOf(p)}</p>
      </div></article>`;
  const upHTML=p=>{ const n=dd(p._d); return `<article class="upc reveal">
      <div class="upc__d"><small>${p.date.slice(0,4)} · ${WD[p._d.getDay()]}</small>${p.date.slice(5).replace("-",".")}</div>
      <div class="upc__t">${B2(p.title,p.en)}<small>${subOf(p)}</small></div>
      <div class="upc__v">${where(p)}<br><span class="cd">D−${n}</span></div>
      ${posterBtn(p)}</article>`; };
  function renderUp(){
    const ups=P.filter(p=>p._d && !isPast(p)).sort((a,b)=>a._d-b._d||(a.time||"").localeCompare(b.time||""));
    const now=ups.filter(isNow), later=ups.filter(p=>!isNow(p)), list=$("#upList");
    list.classList.toggle("has-now",!!now.length);
    list.innerHTML=now.map(nowHTML).join("")
      + (now.length&&later.length?'<p class="upl__h"><span class="ko">이후 공연</span><span class="en">Coming next</span></p>':"")
      + later.map(upHTML).join("")
      + WY.upcomingExtra.map(u=>`<article class="upc reveal">
      <div class="upc__d tba"><small>TBA</small>Soon</div>
      <div class="upc__t"><span class="ko">${esc(u.ko)}</span><span class="en">${esc(u.title)}</span><small>${esc(u.note)}</small></div>
      <div class="upc__v">${esc(u.venue)}</div></article>`).join("")
      || '<p class="note"><span class="ko">예정된 공연이 곧 올라옵니다.</span><span class="en">New dates coming soon.</span></p>';
    const p=ups[0], hn=$("#heroNext"), t=isNow(p||{});
    hn.classList.toggle("is-now",!!t);
    hn.innerHTML=p?`<span class="pulse"></span><span class="mono">${t?`<span class="ko">오늘 공연</span><span class="en">Today</span>${p.time?" "+p.time:""}`:"Next · "+fmt(p)}</span><span class="t">${B2(p.title,p.en)}</span>`:"";
    $('.tabs [data-tab="upcoming"]').classList.toggle("has-now",!!now.length);
    if (WY.fixBreaks){ WY.fixBreaks(list); WY.fixBreaks(hn); }
  }
  renderUp();
  $("#upList").addEventListener("click",e=>{ const b=e.target.closest("[data-up]"); if(b) openLB(pagesOf(P[b.dataset.up]),0); });
  function newDay(){ const k=WY.today(); if (k===dayKey) return; dayKey=k; today=new Date(k+"T00:00:00"); renderUp(); renderPerf(true); observeReveals(); }
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden) newDay(); });
  addEventListener("pageshow",newDay); setInterval(newDay,60000);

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
  show(keyOf(location.hash));
})();
