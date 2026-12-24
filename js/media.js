/* =====================================================================
   Media — waveform audio players, the featured video, and lazy YouTube
   embeds. Playing media also drives the Chladni plate and the 3D
   spectrogram (when the site is served over http/https).
   ===================================================================== */
(function(){
  const A = WY.audio, $ = s=>document.querySelector(s);
  const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const T = (o)=> typeof o==="string" ? esc(o) : `<span class="ko">${esc(o.ko)}</span><span class="en">${esc(o.en)}</span>`;
  const fmt = s => { s=Math.max(0,Math.floor(s||0)); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); };
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/></svg>';

  /* one thing plays at a time */
  const all = new Set();
  function soloize(me){ closeYT(); all.forEach(m=>{ if(m!==me) m.pause(); }); if (A.source==="sketch") A.stopSketch(); }
  function setOn(){ A.mediaOn=[...all].some(m=>!m.paused); A.emit(); mini(); }

  /* mini player — music may keep playing while visitors browse other pages */
  const info=new Map(); let last=null, held=false;
  const mBox=$("#mini"), mBtn=$("#miniBtn");
  function mini(){ if(!mBox) return;
    const on=[...info.keys()].find(m=>!m.paused); if(on){ last=on; held=false; }
    const show=last && (on||held) && WY.view!==info.get(last).view;
    mBox.hidden=!show; if(!show) return;
    $("#miniT").textContent=info.get(last).title; mBtn.innerHTML=last.paused?ICON_PLAY:ICON_PAUSE; }
  if (mBox){
    mBtn.addEventListener("click",()=>{ if(last.paused) last.play(); else { held=true; last.pause(); } });
    $("#miniGo").addEventListener("click",()=>WY.go("#"+info.get(last).view));
  }
  document.addEventListener("wy:view",()=>{ held=false; mini();
    if (!(WY.view==="media" && WY.tab==="own")) document.querySelectorAll("#featured video").forEach(v=>v.pause());
    closeYT();
  });

  const cover=(id,title,img)=>`<button class="yt__frame" data-yt="${id}" aria-label="Play ${esc(title)} on YouTube"><img src="${esc(img)}" alt="" loading="lazy"><span class="yt__play">${ICON_PLAY}</span></button>`;
  const cap=r=>`<div class="vid__cap"><span class="mono">${r.type==="youtube"?"YouTube":"Video"} · ${fmt(r.dur)}</span><h3>${esc(r.title)}</h3><p>${T(r.by)}</p><p class="dim">${T(r.note)}</p></div>`;
  // an embedded player would keep sounding on a hidden page, so put its cover back
  function closeYT(){ document.querySelectorAll("#media iframe").forEach(f=>f.replaceWith(f._cover)); }

  /* ---------- waveform player ---------- */
  function player(host, item){
    const peaks = (WY.peaks||{})[item.peaks] || [];
    host.innerHTML = `<button class="pl__btn" aria-label="Play ${esc(item.title)}">${ICON_PLAY}</button>
      <div class="pl__wave"><canvas></canvas><span class="pl__hover"></span></div>
      <span class="pl__t mono"><b>0:00</b> / ${fmt(item.dur)}</span>`;
    const btn=host.querySelector(".pl__btn"), wave=host.querySelector(".pl__wave"), cv=wave.querySelector("canvas"), tOut=host.querySelector(".pl__t b"), hov=host.querySelector(".pl__hover");
    let el=null, hoverX=-1, raf=0;
    const ensureEl=()=>{ if(el) return el; el=new Audio(); el.preload="none"; el.src=item.src||item.audio;
      el.addEventListener("play",()=>{ soloize(el); btn.innerHTML=ICON_PAUSE; host.classList.add("on"); setOn(); loop(); });
      el.addEventListener("pause",()=>{ btn.innerHTML=ICON_PLAY; host.classList.remove("on"); setOn(); });
      el.addEventListener("ended",()=>{ el.currentTime=0; draw(); });
      el.addEventListener("timeupdate",()=>{ tOut.textContent=fmt(el.currentTime); });
      all.add(el); info.set(el,{title:item.title,view:host.closest("main > section").id}); return el; };
    btn.addEventListener("click", async ()=>{
      const e=ensureEl();
      if (!e.paused){ e.pause(); return; }
      if (A.canTap){ A.ensure(); try{ await A.ctx.resume(); }catch(_){} A.attachMedia(e); }
      try{ await e.play(); }catch(err){ console.warn(err); }
    });
    // seek
    wave.addEventListener("pointermove",e=>{ const r=wave.getBoundingClientRect(); hoverX=(e.clientX-r.left)/r.width; hov.style.left=(hoverX*100)+"%"; hov.textContent=fmt(hoverX*item.dur); draw(); });
    wave.addEventListener("pointerleave",()=>{ hoverX=-1; draw(); });
    wave.addEventListener("click",e=>{ const r=wave.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width; const m=ensureEl();
      const go=()=>{ m.currentTime=x*(m.duration||item.dur); draw(); };
      if (m.readyState>=1) go(); else { m.preload="metadata"; m.addEventListener("loadedmetadata",go,{once:true}); m.load(); }
      if (m.paused) btn.click(); });
    function draw(){
      const d=Math.min(2,devicePixelRatio||1), W=cv.clientWidth*d, H=cv.clientHeight*d; if(!W) return;
      if (cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
      const c=cv.getContext("2d"); c.clearRect(0,0,W,H);
      const n=peaks.length||1, bw=W/n, prog=el&&el.duration? el.currentTime/el.duration : (el? el.currentTime/item.dur:0);
      const lvl = el && !el.paused && A.live() ? A.read() : 0;
      for (let i=0;i<n;i++){
        const x=i*bw, p=peaks[i]||0, played=i/n<prog, near=played && (prog-i/n)<.012;
        const h=Math.max(1.5*d, p*H*.9*(near?1+lvl*1.5:1));
        c.fillStyle = played ? (near?"#ffd2bd":"#ff5a2a") : (hoverX>=0 && i/n<hoverX ? "rgba(238,233,224,.55)" : "rgba(238,233,224,.28)");
        c.fillRect(x+bw*.18,(H-h)/2,Math.max(1,bw*.64),h);
      }
    }
    function loop(){ cancelAnimationFrame(raf); const f=()=>{ draw(); if(el && !el.paused) raf=requestAnimationFrame(f); }; f(); }
    new ResizeObserver(draw).observe(wave); draw();
  }

  /* ---------- compositions ---------- */
  const comp=$("#compList");
  if (comp){
    comp.innerHTML = WY.compositions.map(w=>`<article class="cmp reveal" id="w-${w.id}">
        <div class="cmp__head">
          <span class="cmp__k mono">${w.kind==="arr"?"Arrangement":"Composition"} · ${esc(w.year)}</span>
          <h3 class="cmp__t">${esc(w.title)}</h3>
          <p class="cmp__s">${esc(w.sub)}</p>
        </div>
        <div class="cmp__info"><p>${T(w.inst)}</p><p class="dim">${T(w.note)}</p>
          ${w.youtube?`<a class="cmp__yt mono" href="#yt-${w.youtube}" data-ytjump="${w.youtube}">▶ <span class="ko">공연 영상 보기</span><span class="en">Watch the video</span></a>`:""}</div>
        <div class="pl" data-id="${w.id}"></div>
      </article>`).join("") +
      `<p class="cmp__more reveal"><span class="ko">더 많은 작품·편곡·악보가 순차적으로 업데이트될 예정입니다.</span><span class="en">More works, arrangements and scores will be added.</span></p>`;
    WY.compositions.forEach(w=>player(comp.querySelector(`.pl[data-id="${w.id}"]`), w));
  }

  /* YouTube covers: nothing loads from YouTube until someone presses play */
  document.addEventListener("click",e=>{ const b=e.target.closest("[data-yt]"); if(!b) return; closeYT(); all.forEach(m=>m.pause()); if (A.source==="sketch") A.stopSketch();
    const f=document.createElement("iframe"); f.src=`https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
    f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen=true; f.referrerPolicy="strict-origin-when-cross-origin"; f.title="YouTube video";
    f._cover=b; b.replaceWith(f); });

  /* ---------- recordings: featured video + audio ---------- */
  const feat=$("#featured"), rec=$("#recList");
  WY.recordings.forEach(r=>{
    if (r.type==="video" && feat){
      feat.insertAdjacentHTML("beforeend",`<article class="feat reveal"><div class="vid"><video id="vid-${r.id}" controls playsinline preload="none" poster="${esc(r.poster)}"><source src="${esc(r.src)}" type="video/mp4"></video></div>${cap(r)}</article>`);
      const v=document.getElementById("vid-"+r.id); all.add(v);
      v.addEventListener("play",()=>{ soloize(v); if (A.ctx && A.ctx.state==="running") A.attachMedia(v); setOn(); });
      v.addEventListener("pause",setOn);
    } else if (r.type==="youtube" && feat){
      feat.insertAdjacentHTML("beforeend",`<article class="feat reveal"><div class="vid">${cover(r.youtube,r.title,r.poster)}</div>${cap(r)}</article>`);
    } else if (rec){
      const li=document.createElement("article"); li.className="rec reveal";
      li.innerHTML=`<div class="rec__h"><span class="mono">Audio · ${fmt(r.dur)}</span><h3>${esc(r.title)}</h3><p>${T(r.by)} <span class="dim">— ${T(r.note)}</span></p></div><div class="pl" data-id="${r.id}"></div>`;
      rec.appendChild(li); player(li.querySelector(".pl"), r);
    }
  });

  /* ---------- YouTube (privacy-friendly, loads only on click) ---------- */
  const yt=$("#ytGrid");
  if (yt){
    yt.innerHTML = WY.youtube.map(v=>`<article class="yt reveal" id="yt-${v.id}">
        ${cover(v.id,v.title,`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`)}
        <div class="yt__meta"><span class="mono">${esc(v.year)} · ${esc(v.note)}</span><h4>${esc(v.title)}</h4><p>${esc(v.by)}</p></div>
      </article>`).join("");
    const more=$("#ytMore"); if (more) more.href=WY.youtubeChannel;
  }
  document.addEventListener("click",e=>{ const a=e.target.closest("[data-ytjump]"); if(!a) return; e.preventDefault();
    WY.go("#youtube",()=>{ const card=document.getElementById("yt-"+a.dataset.ytjump); if(!card) return;
      card.scrollIntoView({block:"center"}); card.classList.add("flash"); setTimeout(()=>card.classList.remove("flash"),1600); }); });
})();
