/* =====================================================================
   Audio engine — modal synthesis of struck bars.
   Nothing makes sound until WY.audio.enable() is called from a user click.
   ===================================================================== */
(function(){
  const A = WY.audio = {
    ctx:null, enabled:false, inst:"vibes", motor:false, pedal:true,
    listeners:[], voices:[], level:0,
  };

  // partial ratios / decays / gains per instrument
  const TIMBRE = {
    vibes:   { r:[1, 4.0, 10.0, 3.0], d:[3.8, 1.1, .32, .5], g:[1, .32, .1, .04], click:.18, clickF:3200 },
    marimba: { r:[1, 3.93, 9.2],      d:[1.1, .28, .08],     g:[1, .38, .12],     click:.35, clickF:1400 },
    glass:   { r:[1, 2.756, 5.404, 8.933], d:[5.5, 3.2, 1.6, .9], g:[1, .45, .25, .14], click:.05, clickF:6000, attack:.012 },
  };

  A.ensure = function(){
    if (A.ctx) return A.ctx;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    const ctx = A.ctx = new C({ latencyHint:"interactive" });

    // master chain: bus → tremolo → (dry + reverb) → comp → master → analyser → out
    A.bus = ctx.createGain();
    A.trem = ctx.createGain();
    A.lfo = ctx.createOscillator(); A.lfo.frequency.value = 5.2;
    A.lfoDepth = ctx.createGain(); A.lfoDepth.gain.value = 0;
    A.lfo.connect(A.lfoDepth).connect(A.trem.gain); A.lfo.start();
    A.bus.connect(A.trem);

    A.verb = ctx.createConvolver(); A.verb.buffer = makeIR(ctx, 3.2);
    A.wet = ctx.createGain(); A.wet.gain.value = .28;
    A.dry = ctx.createGain(); A.dry.gain.value = .9;
    A.trem.connect(A.dry); A.trem.connect(A.verb); A.verb.connect(A.wet);

    A.comp = ctx.createDynamicsCompressor();
    A.comp.threshold.value = -14; A.comp.ratio.value = 4; A.comp.attack.value = .004; A.comp.release.value = .25;
    A.master = ctx.createGain(); A.master.gain.value = 0;
    A.dry.connect(A.comp); A.wet.connect(A.comp); A.comp.connect(A.master);

    A.analyser = ctx.createAnalyser(); A.analyser.fftSize = 2048; A.analyser.smoothingTimeConstant = .72;
    A.master.connect(ctx.destination); A.master.connect(A.analyser);   // analyser is a tap only
    // analysis-only input (mic, media players) — never routed to the speakers through here
    A.monitor = ctx.createGain(); A.monitor.connect(A.analyser);
    A.fbuf = new Uint8Array(A.analyser.frequencyBinCount);
    A.tbuf = new Uint8Array(A.analyser.fftSize);
    return ctx;
  };

  function makeIR(ctx, sec){
    const len = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c=0;c<2;c++){ const d=b.getChannelData(c);
      for (let i=0;i<len;i++){ const t=i/len; d[i]=(Math.random()*2-1)*Math.pow(1-t,3.2)*(i<ctx.sampleRate*.012?i/(ctx.sampleRate*.012):1); } }
    return b;
  }

  /* ---------- phones ----------
     iPhones mute Web Audio while the ring/silent switch is on, unless the page is a
     "playback" session (iOS 17+) or a media element is playing (older iOS). Do both.
     iOS also only lets a finished tap — not a touch-down — start audio, and suspends it
     after calls or app switches, so every later tap wakes it again. */
  const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
  A.session = function(type){ try{ if (navigator.audioSession) navigator.audioSession.type = type; }catch(e){} };
  let hush = null;
  function keepAlive(on){
    if (!IOS) return;
    if (!on){ hush && hush.pause(); return; }
    if (!hush){                                       // half a second of silence, looped
      const n=4000, b=new Uint8Array(44+n), d=new DataView(b.buffer), w=(o,s)=>{ for(let i=0;i<s.length;i++) b[o+i]=s.charCodeAt(i); };
      w(0,"RIFF"); d.setUint32(4,36+n,true); w(8,"WAVEfmt "); d.setUint32(16,16,true); d.setUint16(20,1,true); d.setUint16(22,1,true);
      d.setUint32(24,8000,true); d.setUint32(28,8000,true); d.setUint16(32,1,true); d.setUint16(34,8,true); w(36,"data"); d.setUint32(40,n,true); b.fill(128,44);
      hush=new Audio(URL.createObjectURL(new Blob([b],{type:"audio/wav"}))); hush.loop=true; hush.setAttribute("playsinline","");
    }
    if (hush.paused){ const q=hush.play(); q && q.catch(()=>{}); }
  }
  // resolves when audio runs, and never hangs if the browser is still waiting for a tap
  A.wake = function(){
    const ctx = A.ensure(); if (!ctx) return Promise.resolve(false);
    if (!A.micStream) A.session("playback");
    if (ctx.state === "running") return Promise.resolve(true);
    return Promise.race([ ctx.resume().then(()=>true, ()=>false), new Promise(r=>setTimeout(()=>r(false),500)) ]);
  };
  const wanted = () => A.ctx && (A.enabled || A.mediaOn);
  ["pointerup","touchend","click","keydown"].forEach(t=>document.addEventListener(t,()=>{ if (!wanted()) return; if (A.enabled) keepAlive(true); if (A.ctx.state!=="running") A.wake(); },{capture:true,passive:true}));
  document.addEventListener("visibilitychange",()=>{ if (document.hidden) keepAlive(false); else if (wanted()){ if (A.enabled) keepAlive(true); A.wake(); } });

  // a short rolled chord, so turning sound on is itself audible
  A.greet = function(){ [62,69,72,76].forEach((m,i)=>setTimeout(()=>A.strike(A.midi(m),.62,{inst:"vibes",sustain:true}),60+i*85)); };

  A.enable = async function(){
    const ctx = A.ensure(); if (!ctx) return false;
    A.enabled = true; keepAlive(true);
    const woke = A.wake();                            // called inside the tap itself
    A.master.gain.cancelScheduledValues(ctx.currentTime);
    A.master.gain.setTargetAtTime(.8, ctx.currentTime, .05);
    A.emit();
    await woke;
    return true;
  };
  A.disable = function(){
    A.enabled = false; keepAlive(false);
    if (A.ctx){ A.master.gain.setTargetAtTime(0, A.ctx.currentTime, .05); }
    A.stopSketch(); A.stopMic();
    A.emit();
  };
  A.on = fn => A.listeners.push(fn);
  A.emit = () => A.listeners.forEach(f=>{ try{f(A)}catch(e){} });

  A.setMotor = function(on){ A.motor = on; if (A.ctx) A.lfoDepth.gain.setTargetAtTime(on ? .45 : 0, A.ctx.currentTime, .08); };

  /* strike a bar. freq Hz, vel 0..1 */
  A.strike = function(freq, vel=.8, opts={}){
    if (!A.enabled || !A.ctx) return null;
    const ctx = A.ctx, now = ctx.currentTime + .002;
    const T = TIMBRE[opts.inst || A.inst];
    const out = ctx.createGain(); out.gain.value = 0;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan){ pan.pan.value = Math.max(-.8, Math.min(.8, (Math.log2(freq/440))*.45)); out.connect(pan).connect(A.bus); } else out.connect(A.bus);
    const v = Math.pow(vel, 1.4) * .32;
    const sus = (A.pedal || opts.sustain) ? 1 : .35;
    let longest = 0;
    T.r.forEach((r,i)=>{
      const f = freq * r; if (f > 18000) return;
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
      const g = ctx.createGain();
      const dec = T.d[i] * sus * (1 - Math.min(.6, Math.log2(freq/220)*.12));
      const amp = T.g[i] * v * (i ? (.6 + vel*.6) : 1);
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(amp, now + (T.attack || .0015));
      g.gain.exponentialRampToValueAtTime(.0001, now + dec);
      o.connect(g).connect(out); o.start(now); o.stop(now + dec + .05);
      longest = Math.max(longest, dec);
    });
    // mallet click
    if (T.click){
      const n = ctx.createBufferSource(); n.buffer = A._noise || (A._noise = noiseBuf(ctx));
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = T.clickF; bp.Q.value = 1.2;
      const g = ctx.createGain(); g.gain.setValueAtTime(T.click * v * vel, now); g.gain.exponentialRampToValueAtTime(.0001, now + .035);
      n.connect(bp).connect(g).connect(out); n.start(now); n.stop(now + .05);
    }
    out.gain.setValueAtTime(1, now);
    const voice = { out, end: now + longest };
    A.voices.push(voice);
    // voice stealing
    if (A.voices.length > 28){ const old = A.voices.shift(); try{ old.out.gain.setTargetAtTime(0, now, .02); }catch(e){} }
    setTimeout(()=>{ const i=A.voices.indexOf(voice); if(i>=0) A.voices.splice(i,1); try{out.disconnect()}catch(e){} }, (longest+.4)*1000);
    return voice;
  };
  function noiseBuf(ctx){ const b=ctx.createBuffer(1, ctx.sampleRate*.1, ctx.sampleRate), d=b.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; return b; }

  /* damp everything (pedal up) */
  A.damp = function(){ if(!A.ctx) return; const t=A.ctx.currentTime; A.voices.forEach(v=>{ try{ v.out.gain.setTargetAtTime(0, t, .06); }catch(e){} }); A.voices.length=0; };

  /* level meter 0..1 + spectrum access */
  A.read = function(){
    if (!A.analyser) return 0;
    A.analyser.getByteTimeDomainData(A.tbuf);
    let s=0; for (let i=0;i<A.tbuf.length;i+=4){ const x=(A.tbuf[i]-128)/128; s+=x*x; }
    const rms = Math.sqrt(s/(A.tbuf.length/4));
    A.level = A.level*.8 + Math.min(1, rms*4)*.2;
    return A.level;
  };
  A.spectrum = function(){ if (!A.analyser) return null; A.analyser.getByteFrequencyData(A.fbuf); return A.fbuf; };

  /* ---------- microphone (analysis only, never to speakers) ---------- */
  A.startMic = async function(){
    await A.enable(); A.session("play-and-record");
    const s = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:false, noiseSuppression:false } });
    A.micStream = s; A.micNode = A.ctx.createMediaStreamSource(s); A.micNode.connect(A.monitor);
    A.source = "mic"; A.emit();
  };
  A.stopMic = function(){
    if (A.micStream){ A.micStream.getTracks().forEach(t=>t.stop()); try{A.micNode.disconnect()}catch(e){} A.micStream=null; A.session("playback"); }
    if (A.source==="mic") A.source="instrument"; A.emit();
  };

  /* ---------- play a file / media element through the analyser ---------- */
  A.playFile = async function(file){
    await A.enable();
    A.stopFile();
    const el = A.fileEl = new Audio(URL.createObjectURL(file));
    el.crossOrigin = "anonymous";
    A.fileNode = A.ctx.createMediaElementSource(el); A.fileNode.connect(A.master);  // file in the lab follows the Sound switch
    el.onended = ()=>{ A.source="instrument"; A.emit(); };
    await el.play(); A.source = "file: " + file.name; A.emit();
  };
  A.stopFile = function(){ if (A.fileEl){ A.fileEl.pause(); try{A.fileNode.disconnect()}catch(e){} A.fileEl=null; } };
  /* route any <audio> element (composition players) through the visualisers */
  // Only over http(s): on file:// a captured element would go silent (CORS), so it plays natively there.
  A.canTap = /^https?:$/.test(location.protocol);
  A.attachMedia = function(el){
    if (!A.canTap || el._wy || !A.ctx || A.ctx.state!=="running") return false;
    try{ el._wy = A.ctx.createMediaElementSource(el); el._wy.connect(A.ctx.destination); el._wy.connect(A.monitor); return true; }
    catch(e){ return false; }
  };
  A.mediaOn = false;
  A.live = () => !!(A.ctx && A.ctx.state==="running" && (A.enabled || A.mediaOn || A.source==="mic"));

  /* ---------- generative sketch ----------
     A slow vibraphone texture over a ii–V–I–vi colour cycle with
     euclidean rhythms. Made for this site — not a listed composition. */
  const midi = m => 440*Math.pow(2,(m-69)/12);
  const CHORDS = [
    [62,65,69,72,76],   // Dm9
    [55,65,69,71,76],   // G13
    [60,64,67,71,74],   // Cmaj9
    [57,60,64,67,71],   // Am9
    [53,57,60,64,67],   // Fmaj7#11-ish
    [52,56,59,62,65],   // E7b9-ish
  ];
  function euclid(k,n){ const p=[]; let b=0; for(let i=0;i<n;i++){ b+=k; if(b>=n){b-=n;p.push(1)} else p.push(0);} return p; }
  A.startSketch = async function(){
    await A.enable(); A.stopSketch();
    A.source = "sketch"; A.emit();
    const ctx=A.ctx, step=.18, pats=[euclid(5,16),euclid(3,8),euclid(7,16)];
    let t=ctx.currentTime+.1, i=0;
    A.setMotor(true);
    const tick = ()=>{
      while (t < ctx.currentTime + .4){
        const ch = CHORDS[Math.floor(i/32) % CHORDS.length];
        const s = i % 16;
        if (s===0) schedule(midi(ch[0]-12), .55, t, true);
        if (pats[0][s]) schedule(midi(ch[(i*3)%ch.length]+12), .35+Math.random()*.25, t);
        if (pats[1][i%8] && Math.random()<.7) schedule(midi(ch[(i+2)%ch.length]), .3, t + (Math.random()<.3?step/2:0));
        if (pats[2][s] && Math.random()<.35) schedule(midi(ch[(i*5)%ch.length]+24), .18, t);
        t += step; i++;
      }
      A._sk = setTimeout(tick, 120);
    };
    function schedule(f,v,when,sus){ const d=Math.max(0,(when-ctx.currentTime)*1000); setTimeout(()=>{ if(A.source==="sketch"){ A.strike(f,v,{sustain:sus}); A.onNote && A.onNote(f,v);} }, d); }
    tick();
  };
  A.stopSketch = function(){ clearTimeout(A._sk); A._sk=null; if (A.source==="sketch"){ A.source="instrument"; A.setMotor(A._motorUser||false); A.emit(); } };

  A.midi = midi;
  A.noteName = function(f){ const m=Math.round(69+12*Math.log2(f/440)); return ["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"][(m%12+12)%12]+(Math.floor(m/12)-1); };
})();
