/* =====================================================================
   Sound Lab — vibraphone (F3–F6) + WebGL 3D spectrogram (waterfall)
   + small generative visuals for the research cards.
   ===================================================================== */
(function(){
  const A = WY.audio;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- vibraphone ---------------- */
  const wrap = document.getElementById("vibes");
  const NAMES=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];
  const isSharp = m => [1,3,6,8,10].includes(m%12);
  const LO=53, HI=89; // F3..F6 — a standard 3-octave vibraphone
  const bars = {}; const energy = {};
  const KEYS = {};
  "zsxdcvgbhnjm,".split("").forEach((k,i)=>KEYS[k]=60+i);
  "q2w3er5t6y7ui".split("").forEach((k,i)=>KEYS[k]=72+i);

  function build(){
    if (!wrap) return;
    const box=document.createElement("div"); box.className="vibes__oct";
    const up=document.createElement("div"); up.className="vibes__row up";
    const dn=document.createElement("div"); dn.className="vibes__row dn";
    const small = innerWidth<760;
    const hOf = m => Math.round((small?.72:1)*(178 - (m-LO)*2.75));
    for (let m=LO;m<=HI;m++){
      if (isSharp(m)) continue;
      dn.appendChild(mk(m,hOf(m)));
      // slot above, between this natural and the next
      if (m+1<=HI && isSharp(m+1)) up.appendChild(mk(m+1,hOf(m+1)));
      else { const g=document.createElement("span"); g.className="bar gap"; g.style.setProperty("--h",40); up.appendChild(g); }
    }
    box.append(up,dn); wrap.appendChild(box);
    const k=document.createElement("span"); k.className="k"; k.textContent="F3 — F6"; wrap.appendChild(k);
  }
  function mk(m,h){
    const b=document.createElement("button"); b.className="bar"; b.dataset.m=m;
    b.dataset.n = NAMES[m%12]+(Math.floor(m/12)-1);
    b.style.setProperty("--h",h); b.setAttribute("aria-label",b.dataset.n); b.tabIndex=-1;
    bars[m]=b; energy[m]=0; return b;
  }
  build();

  const noteOut=document.getElementById("labNote");
  async function play(m, vel=.8){
    if (!A.enabled){ await A.enable(); }
    const f=A.midi(m); A.strike(f, vel);
    hit(m, vel);
  }
  function hit(m,vel){
    if (!bars[m]) return;
    energy[m]=Math.min(1.2,(energy[m]||0)+vel);
    bars[m].classList.add("hit"); clearTimeout(bars[m]._t); bars[m]._t=setTimeout(()=>bars[m].classList.remove("hit"),160);
    if (noteOut) noteOut.textContent = bars[m].dataset.n + " · " + A.midi(m).toFixed(1)+" Hz";
  }
  // notes from the generative sketch also light the bars
  A.onNote = (f,v)=>{ const m=Math.round(69+12*Math.log2(f/440)); if(bars[m]) hit(m,v); };

  // energy decay animation
  (function decay(){
    for (const m in energy){ if (energy[m]>.002){ energy[m]*= A.pedal?.95:.86; bars[m].style.setProperty("--e",energy[m].toFixed(3)); } }
    requestAnimationFrame(decay);
  })();

  // pointer: press, sweep (glissando) and optional hover-play
  let hover = !matchMedia("(pointer: coarse)").matches, down=false, lastBar=null, lx=0,ly=0,lt=0;
  function barAt(x,y){ const el=document.elementFromPoint(x,y); return el && el.classList && el.classList.contains("bar") && !el.classList.contains("gap") ? el : null; }
  if (wrap){
    wrap.addEventListener("pointerdown", e=>{ down=true; const b=barAt(e.clientX,e.clientY); if(b){ lastBar=b; const r=b.getBoundingClientRect(); const v=.5+.5*(1-Math.abs((e.clientY-r.top)/r.height-.5)*2); play(+b.dataset.m, v); } });
    wrap.addEventListener("pointermove", e=>{
      const now=performance.now(), sp=Math.hypot(e.clientX-lx,e.clientY-ly)/Math.max(1,now-lt); lx=e.clientX; ly=e.clientY; lt=now;
      if (!down && !(hover && A.enabled)) return;
      const b=barAt(e.clientX,e.clientY);
      if (b && b!==lastBar){ lastBar=b; play(+b.dataset.m, Math.min(1, (down?.45:.22)+sp*.25)); }
      if (!b) lastBar=null;
    });
    window.addEventListener("pointerup", ()=>{ down=false; lastBar=null; });
    wrap.addEventListener("pointerleave", ()=>{ lastBar=null; });
  }
  window.addEventListener("keydown", e=>{
    if (e.repeat || e.metaKey || e.ctrlKey || /input|textarea/i.test(e.target.tagName)) return;
    const m=KEYS[e.key.toLowerCase()];
    if (m!==undefined && labInView){ e.preventDefault(); play(m,.75); }
  });
  let labInView=false;
  const labSec=document.getElementById("lab");
  if (labSec) new IntersectionObserver(es=>{ labInView=es[0].isIntersecting; },{threshold:.15}).observe(labSec);

  /* controls */
  const $=id=>document.getElementById(id);
  document.querySelectorAll("[data-inst]").forEach(b=>b.addEventListener("click",()=>{
    document.querySelectorAll("[data-inst]").forEach(x=>x.classList.toggle("on",x===b)); A.inst=b.dataset.inst;
  }));
  const tog=(btn,fn)=>btn&&btn.addEventListener("click",()=>{ const on=btn.getAttribute("aria-pressed")!=="true"; btn.setAttribute("aria-pressed",on); btn.classList.toggle("on",on); fn(on); });
  tog($("motorBtn"), on=>{ A._motorUser=on; A.ensure(); A.setMotor(on); });
  tog($("pedalBtn"), on=>{ A.pedal=on; if(!on) A.damp(); });
  tog($("hoverBtn"), on=>{ hover=on; });
  $("hoverBtn") && (()=>{ $("hoverBtn").setAttribute("aria-pressed",hover); $("hoverBtn").classList.toggle("on",hover); })();
  $("sketchBtn") && $("sketchBtn").addEventListener("click", async ()=>{
    if (A.source==="sketch"){ A.stopSketch(); } else { A.stopMic(); A.stopFile(); await A.startSketch(); }
  });
  $("micBtn") && $("micBtn").addEventListener("click", async ()=>{
    if (A.source==="mic"){ A.stopMic(); return; }
    try{ A.stopSketch(); A.stopFile(); await A.startMic(); }catch(err){ alert("마이크 권한이 필요합니다 / Microphone permission is needed."); }
  });
  $("fileIn") && $("fileIn").addEventListener("change", async e=>{ const f=e.target.files[0]; if(!f) return; A.stopSketch(); A.stopMic(); try{ await A.playFile(f); }catch(err){ console.warn(err); } });
  $("labEnable") && $("labEnable").addEventListener("click", ()=>A.enable());
  A.on(()=>{
    $("labGate") && $("labGate").classList.toggle("off", A.enabled);
    $("sketchBtn") && $("sketchBtn").classList.toggle("on", A.source==="sketch");
    $("sketchBtn") && ($("sketchBtn").textContent = A.source==="sketch" ? "■ Stop" : "▶ Sketch");
    $("micBtn") && $("micBtn").classList.toggle("on", A.source==="mic");
    $("labSrc") && ($("labSrc").textContent = "source: " + (A.source||"instrument"));
  });

  /* ---------------- WebGL waterfall spectrogram ---------------- */
  const cv=$("spectro");
  const ROWS=64, COLS=128;
  const hist=new Float32Array(ROWS*COLS); let head=0;
  let gl, prog, buf, verts, uMat, aPos, aVal, aDep, glOK=false, specVisible=false, t0=performance.now();
  let camX=0, camTX=0;

  function initGL(){
    if (!cv) return;
    gl = cv.getContext("webgl",{antialias:true,premultipliedAlpha:false}) ;
    if (!gl) return;
    const vs=`attribute vec3 p;attribute float val;attribute float dep;uniform mat4 M;varying float v;varying float d;
      void main(){v=val;d=dep;gl_Position=M*vec4(p,1.);gl_PointSize=1.5;}`;
    const fs=`precision mediump float;varying float v;varying float d;
      void main(){vec3 bone=vec3(.93,.91,.88);vec3 sig=vec3(1.,.353,.165);
      vec3 c=mix(bone*.55,sig,smoothstep(.12,.7,v));c=mix(c,bone,smoothstep(.75,1.,v)*.6);
      float a=pow(1.-d,1.6)*(.25+v*1.2);if(d<.02)a=1.;gl_FragColor=vec4(c,a);}`;
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;};
    prog=gl.createProgram(); gl.attachShader(prog,sh(gl.VERTEX_SHADER,vs)); gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,fs)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog,gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    verts=new Float32Array(ROWS*COLS*5);
    buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf); gl.bufferData(gl.ARRAY_BUFFER,verts.byteLength,gl.DYNAMIC_DRAW);
    aPos=gl.getAttribLocation(prog,"p"); aVal=gl.getAttribLocation(prog,"val"); aDep=gl.getAttribLocation(prog,"dep"); uMat=gl.getUniformLocation(prog,"M");
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,20,0);
    gl.enableVertexAttribArray(aVal); gl.vertexAttribPointer(aVal,1,gl.FLOAT,false,20,12);
    gl.enableVertexAttribArray(aDep); gl.vertexAttribPointer(aDep,1,gl.FLOAT,false,20,16);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
    glOK=true;
  }
  function persp(f,a,n,fa){const t=1/Math.tan(f/2);return[t/a,0,0,0, 0,t,0,0, 0,0,(fa+n)/(n-fa),-1, 0,0,2*fa*n/(n-fa),0];}
  function look(e,c,u){const z=norm(sub(e,c)),x=norm(cross(u,z)),y=cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1];}
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
  function mul(a,b){const o=new Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s;}return o;}

  // log-frequency columns
  function pushRow(){
    const row=head*COLS; const t=(performance.now()-t0)/1000;
    const sp = A.live() ? A.spectrum() : null;
    if (sp){
      const sr=A.ctx.sampleRate, n=sp.length, binHz=sr/2/n;
      for (let c=0;c<COLS;c++){
        const f0=40*Math.pow(12000/40,c/COLS), f1=40*Math.pow(12000/40,(c+1)/COLS);
        let b0=Math.floor(f0/binHz), b1=Math.max(b0+1,Math.floor(f1/binHz)), m=0;
        for (let b=b0;b<b1&&b<n;b++) m=Math.max(m,sp[b]);
        hist[row+c]=Math.pow(m/255,1.6);
      }
    } else {
      for (let c=0;c<COLS;c++){ const x=c/COLS; hist[row+c]=.035+.03*Math.sin(x*18+t*1.3)*Math.sin(x*5-t*.7); }
    }
    head=(head+1)%ROWS;
  }
  function render(){
    if (!glOK) return;
    const r=cv.getBoundingClientRect(), dpr=Math.min(2,devicePixelRatio||1);
    const w=Math.floor(r.width*dpr), h=Math.floor(r.height*dpr);
    if (cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; }
    gl.viewport(0,0,w,h); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
    let k=0;
    for (let r2=0;r2<ROWS;r2++){
      const src=((head-1-r2)%ROWS+ROWS)%ROWS*COLS, dep=r2/ROWS;
      for (let c=0;c<COLS;c++){
        const v=hist[src+c];
        verts[k++]=(c/(COLS-1)-.5)*2.6; verts[k++]=v*1.1-.35; verts[k++]=-dep*3.4+.6; verts[k++]=v; verts[k++]=dep;
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,buf); gl.bufferSubData(gl.ARRAY_BUFFER,0,verts);
    camX += (camTX-camX)*.05;
    const P=persp(.75,w/h,.1,20), V=look([camX*1.4,1.05,1.9],[0,-.1,-1.1],[0,1,0]);
    gl.uniformMatrix4fv(uMat,false,new Float32Array(mul(P,V)));
    for (let r2=ROWS-1;r2>=0;r2--) gl.drawArrays(gl.LINE_STRIP,r2*COLS,COLS);
  }
  initGL();
  if (cv){
    cv.addEventListener("pointermove",e=>{ const r=cv.getBoundingClientRect(); camTX=((e.clientX-r.left)/r.width-.5)*2; });
    cv.addEventListener("pointerleave",()=>{ camTX=0; });
    new IntersectionObserver(es=>{ specVisible=es[0].isIntersecting; },{threshold:0}).observe(cv);
    if (!glOK){ const c2=cv.getContext("2d"); if(c2){ c2.fillStyle="#8b867c"; c2.font="12px monospace"; c2.fillText("WebGL unavailable",16,40);} }
  }
  (function loop(){
    if (specVisible && !document.hidden){ pushRow(); render(); }
    requestAnimationFrame(loop);
  })();

  /* ---------------- small visuals for research cards ---------------- */
  WY.cardVis = function(canvas, kind){
    const c=canvas.getContext("2d"); let W,H,t=0,vis=false;
    const size=()=>{ const r=canvas.getBoundingClientRect(),d=kind==="chladni"?.5:Math.min(2,devicePixelRatio||1); W=canvas.width=r.width*d; H=canvas.height=r.height*d; };
    size(); addEventListener("resize",size);
    let mx=.5,my=.5; canvas.addEventListener("pointermove",e=>{const r=canvas.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;});
    new IntersectionObserver(es=>{vis=es[0].isIntersecting;}).observe(canvas);
    const bone="rgba(238,233,224,", sig="#ff5a2a";
    function frame(){
      requestAnimationFrame(frame); if(!vis||document.hidden) return; t+= reduce?0:1/60;
      c.clearRect(0,0,W,H); c.lineWidth=Math.max(1,W/600);
      if (kind==="sono"){
        // axes + function + playhead + sound wave below
        c.strokeStyle=bone+".15)"; c.beginPath(); c.moveTo(0,H*.4); c.lineTo(W,H*.4); c.moveTo(W*.08,0); c.lineTo(W*.08,H); c.stroke();
        const k=2+mx*6;
        c.strokeStyle=bone+".9)"; c.beginPath();
        for(let x=0;x<=W;x+=2){ const u=x/W*Math.PI*2; const y=Math.sin(u*k*.5)*Math.exp(-u*.15)+.3*Math.sin(u*k*1.5); c.lineTo(x,H*.4-y*H*.22); } c.stroke();
        const ph=(t*.25%1)*W; c.strokeStyle=sig; c.beginPath(); c.moveTo(ph,0); c.lineTo(ph,H*.75); c.stroke();
        c.strokeStyle=sig; c.globalAlpha=.8; c.beginPath();
        for(let x=0;x<=W;x+=2){ const u=x/W; const env=Math.exp(-Math.abs(u-ph/W)*12); c.lineTo(x,H*.86+Math.sin(u*W*.12*k/3)*H*.08*env); } c.stroke(); c.globalAlpha=1;
        c.fillStyle=bone+".5)"; c.font=`${H*.06}px JetBrains Mono, monospace`; c.fillText(`f(x) → ${(110*k).toFixed(0)} Hz`,W*.1,H*.12);
      } else if (kind==="hand"){
        const cx=W*.5, cy=H*.62, L=H*.42;
        const th=-Math.PI/2+Math.sin(t*.8)*.6+(mx-.5)*1.2, ti=th-.35-Math.sin(t*1.3)*.35-(my-.5)*.8;
        const p1=[cx+Math.cos(th)*L,cy+Math.sin(th)*L], p2=[cx+Math.cos(ti)*L*.75,cy+Math.sin(ti)*L*.75];
        c.strokeStyle=bone+".85)"; c.lineWidth=W/300; c.beginPath(); c.moveTo(cx,cy); c.lineTo(...p1); c.moveTo(cx,cy); c.lineTo(...p2); c.stroke();
        [p1,p2,[cx,cy]].forEach(p=>{c.fillStyle=bone+"1)";c.beginPath();c.arc(p[0],p[1],W/120,0,7);c.fill();});
        const ang=Math.atan2(p1[1]-p2[1],p1[0]-p2[0]);
        c.strokeStyle=sig; c.setLineDash([4,6]); c.beginPath(); c.moveTo(...p2); c.lineTo(...p1); c.stroke(); c.setLineDash([]);
        c.beginPath(); c.arc(p2[0],p2[1],H*.12,0,ang,ang<0); c.stroke();
        const val=(ang+Math.PI)/(2*Math.PI);
        c.fillStyle=bone+".15)"; c.fillRect(W*.82,H*.15,W*.04,H*.7); c.fillStyle=sig; c.fillRect(W*.82,H*.15+H*.7*(1-val),W*.04,H*.7*val);
        c.fillStyle=bone+".6)"; c.font=`${H*.055}px JetBrains Mono, monospace`;
        c.fillText(`atan2(Δy,Δx) = ${ang.toFixed(2)} rad`,W*.05,H*.1); c.fillText("→ Live param",W*.72,H*.93);
      } else if (kind==="max"){
        const boxes=[[.12,.2,"adc~"],[.12,.5,"fft~"],[.45,.35,"pfft~ freeze"],[.45,.7,"*~ 0.5"],[.78,.55,"dac~"]];
        const links=[[0,1],[1,2],[2,3],[0,3],[3,4],[2,4]];
        c.font=`${H*.06}px JetBrains Mono, monospace`;
        links.forEach(([a,b],i)=>{ const A1=boxes[a],B=boxes[b]; const x1=A1[0]*W+W*.06,y1=A1[1]*H+H*.08,x2=B[0]*W+W*.02,y2=B[1]*H;
          c.strokeStyle=bone+".3)"; c.beginPath(); c.moveTo(x1,y1); c.bezierCurveTo(x1,y1+H*.15,x2,y2-H*.15,x2,y2); c.stroke();
          const u=(t*.6+i*.23)%1, x=(1-u)**3*x1+3*(1-u)**2*u*x1+3*(1-u)*u*u*x2+u**3*x2, y=(1-u)**3*y1+3*(1-u)**2*u*(y1+H*.15)+3*(1-u)*u*u*(y2-H*.15)+u**3*y2;
          c.fillStyle=sig; c.beginPath(); c.arc(x,y,W/220,0,7); c.fill(); });
        boxes.forEach(b=>{ const w=c.measureText(b[2]).width+W*.03; c.fillStyle="#1b1a18"; c.strokeStyle=bone+".55)"; c.fillRect(b[0]*W,b[1]*H-H*.04,w,H*.12); c.strokeRect(b[0]*W,b[1]*H-H*.04,w,H*.12); c.fillStyle=bone+".9)"; c.fillText(b[2],b[0]*W+W*.015,b[1]*H+H*.045); });
      } else if (kind==="chladni"){
        const m=1+Math.floor(t/4)%4, n=m+1+Math.floor(t/4)%3, img=c.createImageData(W|0,H|0), d=img.data, s=Math.max(W,H);
        for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const u=(x-(W-s)/2)/s, v=(y-(H-s)/2)/s;
          const f=Math.cos(n*Math.PI*u)*Math.cos(m*Math.PI*v)-Math.cos(m*Math.PI*u)*Math.cos(n*Math.PI*v);
          const a=Math.max(0,1-Math.abs(f)*(6+3*Math.sin(t*2))); if(a<.05) continue; const o=((y|0)*(W|0)+(x|0))*4;
          d[o]=238*a+20; d[o+1]=233*a*(.4+.6*(1-a))+10; d[o+2]=224*a*(1-a*.6); d[o+3]=255*a; }
        c.putImageData(img,0,0);
      }
    }
    frame();
  };
})();
