/* =====================================================================
   Chladni plate — sand-like particles settle on the nodal lines of a
   vibrating square plate:  f(u,v) = cos(nπu)cos(mπv) − cos(mπu)cos(nπv)
   Click = strike (new mode; x-position picks the pitch). Drag = disturb.
   ===================================================================== */
(function(){
  const cv = document.getElementById("plate"); if (!cv) return;
  const ctx = cv.getContext("2d", { alpha:false });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const PI = Math.PI;

  // modes sorted by (m²+n²) ~ rising frequency → mapped to a D-dorian ladder
  const MODES = [[1,2],[1,3],[2,3],[1,4],[2,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,6],[2,7],[3,7],[5,6],[4,7],[5,7]]
    .sort((a,b)=>(a[0]*a[0]+a[1]*a[1])-(b[0]*b[0]+b[1]*b[1]));
  const PITCH = [50,52,53,55,57,59,60,62,64,65,67,69,71,72,74,76];

  let lastW=0,lastH=0,W=0,H=0,dpr=1,S=1,ox=0,oy=0,img,bg,N=0,px,py,vx,vy;
  let cur=[1,2], prev=[1,2], blend=1, energy=.6, running=false, visible=true, last=0, idleT=0;
  const rings=[]; const mouse={x:-1e4,y:-1e4,down:false,px:0,py:0,on:false};

  function resize(){
    const r = cv.getBoundingClientRect(); if (r.width<2) return;   // hidden page
    if (img && r.width===lastW && r.height===lastH) return; lastW=r.width; lastH=r.height;
    dpr = Math.min(window.devicePixelRatio||1, coarse?1.5:1.6);
    W = Math.max(2, Math.floor(r.width*dpr)); H = Math.max(2, Math.floor(r.height*dpr));
    cv.width=W; cv.height=H;
    S = Math.max(W,H); ox=(W-S)/2; oy=(H-S)/2;     // square plate covering the screen
    img = ctx.createImageData(W,H);
    bg = new Uint8ClampedArray(W*H*4);
    for (let i=0;i<bg.length;i+=4){ bg[i]=13; bg[i+1]=13; bg[i+2]=12; bg[i+3]=255; }
    const target = Math.min(coarse?6000:15000, Math.floor((r.width*r.height)/(coarse?70:95)));
    if (target !== N){
      N=target; px=new Float32Array(N); py=new Float32Array(N); vx=new Float32Array(N); vy=new Float32Array(N);
      for (let i=0;i<N;i++){ px[i]=Math.random()*W; py[i]=Math.random()*H; }
    }
    if (reduce){ settle(260); draw(); }
  }

  let fF=0,fU=0,fV=0;
  function field(u,v,m,n){
    const a=n*PI*u, b=m*PI*v, c=m*PI*u, d=n*PI*v;
    const ca=Math.cos(a), cb=Math.cos(b), cc=Math.cos(c), cd=Math.cos(d);
    fF = ca*cb - cc*cd;
    fU = -n*PI*Math.sin(a)*cb + m*PI*Math.sin(c)*cd;
    fV = -m*PI*ca*Math.sin(b) + n*PI*cc*Math.sin(d);
  }

  function step(dt){
    const k = 1/S, e = energy, mx=mouse.x, my=mouse.y, R=(coarse?90:130)*dpr, R2=R*R;
    const jit = S*.0034*(.75+e), pull = S*.00035;
    for (let i=0;i<N;i++){
      let x=px[i], y=py[i];
      const u=(x-ox)*k, v=(y-oy)*k;
      field(u,v,cur[0],cur[1]);
      let F0=fF, F1=fU, F2=fV;
      if (blend<1){ field(u,v,prev[0],prev[1]); const t=blend, s=1-t; F0=fF*s+F0*t; F1=fU*s+F1*t; F2=fV*s+F2*t; }
      const a = Math.max(.1, Math.abs(F0));
      // vibrating regions throw sand; gradient of f² pulls it to nodes
      let dx = (Math.random()-.5)*jit*a*2 - F0*F1*pull;
      let dy = (Math.random()-.5)*jit*a*2 - F0*F2*pull;
      // pointer
      const ddx=x-mx, ddy=y-my, d2=ddx*ddx+ddy*ddy;
      if (d2<R2){
        const d=Math.sqrt(d2)+.001, f=(1-d/R);
        if (mouse.down){ vx[i]+=ddx/d*f*5*dpr; vy[i]+=ddy/d*f*5*dpr; }
        else { dx += (Math.random()-.5)*f*3*dpr; dy += (Math.random()-.5)*f*3*dpr; }
      }
      vx[i]*=.86; vy[i]*=.86;
      x += dx + vx[i]; y += dy + vy[i];
      if (x<0) x+=W; else if (x>=W) x-=W;
      if (y<0) y+=H; else if (y>=H) y-=H;
      px[i]=x; py[i]=y;
    }
  }
  function settle(n){ const e0=energy; energy=.1; for(let s=0;s<n;s++) step(1); energy=e0; }

  function draw(){
    if (!img) return;
    const d = img.data; d.set(bg);
    const k=1/S;
    for (let i=0;i<N;i++){
      const x=px[i]|0, y=py[i]|0, o=(y*W+x)*4;
      const sp = Math.abs(vx[i])+Math.abs(vy[i]);
      if (sp>1.2*dpr){ d[o]+=120; d[o+1]+=52; d[o+2]+=24; }
      else { d[o]+=78; d[o+1]+=74; d[o+2]+=68; }
      if (dpr>1.2 && x+1<W){ const p=o+4; d[p]+=30; d[p+1]+=28; d[p+2]+=26; }
    }
    ctx.putImageData(img,0,0);
    // strike rings
    for (let j=rings.length-1;j>=0;j--){
      const r=rings[j]; r.t+=1/60;
      const rad=r.t*S*.55, al=Math.max(0,1-r.t*1.1);
      if (al<=0){ rings.splice(j,1); continue; }
      ctx.strokeStyle=`rgba(255,90,42,${al*.7})`; ctx.lineWidth=1.2*dpr;
      ctx.beginPath(); ctx.arc(r.x,r.y,rad,0,PI*2); ctx.stroke();
      ctx.strokeStyle=`rgba(238,233,224,${al*.25})`;
      ctx.beginPath(); ctx.arc(r.x,r.y,rad*.62,0,PI*2); ctx.stroke();
    }
  }

  function loop(t){
    if (!running) return;
    const dt=Math.min(.05,(t-last)/1000||.016); last=t;
    const lvl = WY.audio && WY.audio.live() ? WY.audio.read() : 0;
    energy += (Math.max(.15, lvl*2.2) - energy)*.03;
    if (blend<1) blend=Math.min(1, blend+dt*.9);
    idleT += dt;
    if (idleT>9 && !mouse.on){ idleT=0; setMode(Math.floor(Math.random()*MODES.length), null, false); }
    step(dt); draw();
    requestAnimationFrame(loop);
  }
  function start(){ if (running||reduce) return; running=true; last=performance.now(); requestAnimationFrame(loop); }
  function stop(){ running=false; }

  const modeOut=document.getElementById("modeOut"), freqOut=document.getElementById("freqOut");
  function setMode(idx, at, sound=true, vel=.8){
    idx=Math.max(0,Math.min(MODES.length-1,idx));
    const m=MODES[idx];
    if (m[0]===cur[0]&&m[1]===cur[1]) { energy=Math.min(2.2, energy+.9); }
    else { prev=cur; cur=m; blend=0; energy=Math.min(2.2, energy+1.2); }
    if (at) rings.push({x:at[0],y:at[1],t:0});
    const f = WY.audio.midi(PITCH[idx]);
    if (modeOut) modeOut.textContent=`mode (${m[0]},${m[1]})`;
    if (freqOut) freqOut.textContent=`${f.toFixed(1)} Hz · ${WY.audio.noteName(f)}`;
    if (sound && WY.audio.enabled){ WY.audio.strike(f, vel, {inst:"vibes"}); WY.audio.strike(f*2, vel*.35, {inst:"glass"}); }
    if (reduce){ settle(220); draw(); }
  }
  WY.plate = { setMode, strikeAt:(fx,fy)=>{} };

  // pointer
  const pos = e => { const r=cv.getBoundingClientRect(); return [(e.clientX-r.left)*dpr,(e.clientY-r.top)*dpr,r]; };
  cv.addEventListener("pointermove", e=>{ const [x,y]=pos(e); mouse.x=x; mouse.y=y; mouse.on=true; idleT=0; });
  cv.addEventListener("pointerleave", ()=>{ mouse.on=false; mouse.down=false; mouse.x=mouse.y=-1e4; });
  cv.addEventListener("pointerdown", e=>{
    const [x,y,r]=pos(e); mouse.down=true; mouse.x=x; mouse.y=y; mouse.px=x; mouse.py=y; idleT=0;
    const idx=Math.floor(((e.clientX-r.left)/r.width)*MODES.length);
    const vel=.45+.55*(1-(e.clientY-r.top)/r.height);
    setMode(idx,[x,y],true,vel);
    if (!WY.audio.enabled) document.dispatchEvent(new CustomEvent("wy:hint"));
  });
  window.addEventListener("pointerup", ()=>{ mouse.down=false; });

  // run only while visible
  new IntersectionObserver(es=>{ visible=es[0].isIntersecting; visible&&!document.hidden?start():stop(); },{threshold:0}).observe(cv);
  document.addEventListener("visibilitychange", ()=>{ document.hidden?stop():(visible&&start()); });
  let rz; new ResizeObserver(()=>{ if(!img){ resize(); return; } clearTimeout(rz); rz=setTimeout(resize,150); }).observe(cv);

  resize();
  setMode(5+Math.floor(Math.random()*6),null,false);
  if (reduce){ settle(200); draw(); } else { settle(110); start(); }
})();
