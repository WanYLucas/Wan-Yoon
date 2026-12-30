/* CV renderer — everything comes from js/data.js */
(function(){
  const $=s=>document.querySelector(s), html=document.documentElement;
  const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const B=(ko,en)=>`<span class="ko">${esc(ko)}</span><span class="en">${esc(en||ko)}</span>`;
  const qs=new URLSearchParams(location.search);
  let saved=null; try{ saved=localStorage.getItem("wy-lang"); }catch(e){}
  setLang(qs.get("lang") || saved || "ko");
  function setLang(l){ html.dataset.lang=l; html.lang=l; try{localStorage.setItem("wy-lang",l)}catch(e){}
    const a=$("#pdf"); if(a) a.href=`assets/cv/WanYoon_CV_${l.toUpperCase()}.pdf`; }
  $("#lang").onclick=()=>setLang(html.dataset.lang==="ko"?"en":"ko");
  $("#print").onclick=()=>print();

  const C=WY.contact;
  $("#contact").innerHTML=[
    ...(C.emails||[C.email]).map(e=>`<li><a href="mailto:${esc(e)}">${esc(e)}</a></li>`),
    ...(C.instagram||[]).map((i,k)=>`<li>${k===0?"Instagram ":""}<a href="${esc(i.url)}">${esc(i.handle)}</a></li>`),
    `<li><span class="ko">서울, 대한민국</span><span class="en">Seoul, Korea</span></li>`
  ].join("");

  $("#awards").innerHTML=`<ul class="dots">`+WY.awards.map(a=>`<li>${B(a.ko,a.en)}</li>`).join("")+`</ul>`;
  $("#hl").innerHTML=WY.cv.highlights.map(h=>`<li>${B(h.ko,h.en)}</li>`).join("");

  $("#works").innerHTML=WY.compositions.map(w=>`<div class="it"><span class="y">${esc(w.year)}</span><div><b><i>${esc(w.title)}</i></b> — ${w.kind==="comp"?B("윤완 작곡","Original composition"):esc(w.sub.replace(" — ",", "))}<small>${B(w.inst.ko,w.inst.en)} · ${B(w.note.ko,w.note.en)}</small></div></div>`).join("")
;

  const recs=[...WY.recordings.map(r=>({t:r.title,by:r.by.en==="Composer TBA"?"":B(r.by.ko,r.by.en),n:B(r.note.ko,r.note.en),m:{video:"Video",youtube:"YouTube"}[r.type]||"Audio"})),
              ...WY.youtube.map(v=>({t:v.title,by:esc(v.by),n:esc(v.note)+(v.note.includes(v.year)?"":" · "+v.year),m:"YouTube"}))];
  $("#recs").innerHTML=`<ul class="cols">`+recs.map(r=>`<li><i>${esc(r.t)}</i>${r.by?" — "+r.by:""} <small>${r.n} · ${r.m}</small></li>`).join("")+`</ul>`;

  // performances by year
  const today=WY.today();
  const P=WY.performances.filter(p=>p.cv && p.date).sort((a,b)=>b.date.localeCompare(a.date));
  const by={}; P.forEach(p=>(by[p.date.slice(0,4)]=by[p.date.slice(0,4)]||[]).push(p));
  $("#perf").innerHTML=Object.keys(by).sort((a,b)=>b-a).map(y=>`<div class="yr"><span class="y">${y}</span><ul>`+
    by[y].map(p=>{ const d=p.date.slice(5).replace("-",".")+(p.end?"–"+p.end.slice(5).replace("-","."):"");
      const up=(p.end||p.date)>=today;
      return `<li><span class="d">${d}</span><span class="t">${B(p.title,p.en)}${p.role&&!(p.en||p.title).includes(p.role)?` <em>${esc(p.role)}</em>`:""}${up?` <em class="up">${B("예정","upcoming")}</em>`:""}<small>${B(p.venue,p.venueEn||p.venue)}</small></span></li>`; }).join("")+`</ul></div>`).join("")
    + `<p class="note">${B("이 외 오케스트라 및 오페라, 윈드앙상블, 현대음악, 작곡발표 등 다수 연주","Plus numerous orchestra, opera, wind ensemble, contemporary music and composition-premiere performances")}</p>`;

  $("#acts").innerHTML=WY.cv.activities.map(a=>`<div class="it"><span class="y">${a.year}</span><div>${B(a.ko,a.en)}</div></div>`).join("");
  $("#train").innerHTML=WY.cv.training.map(a=>`<div class="it"><span class="y">${a.year||"—"}</span><div>${B(a.ko,a.en)}</div></div>`).join("");
  $("#interests").innerHTML=WY.interests.map(i=>B(i.ko.replace(/ · /g,"·"),i.en.replace(/ · /g,", "))).join(" / ");
  $("#skills").innerHTML=
    WY.cv.credentials.map(c=>`<div class="it"><span class="y">✓</span><div>${B(c.ko,c.en)}</div></div>`).join("")+
    `<div class="it"><span class="y">${B("수강","Study")}</span><div>${B(WY.cv.coursework.ko,WY.cv.coursework.en)}</div></div>`+
    `<div class="it"><span class="y">${B("도구","Tools")}</span><div>${esc(WY.cv.skills)}</div></div>`+
    `<div class="it"><span class="y">${B("연구","R&D")}</span><div>${WY.works.filter(w=>w.id!=="resonance").map(w=>`<b>${esc(w.title)}</b> <small class="inl">(${esc(w.stack.join(", "))})</small>`).join(" · ")}</div></div>`;
  WY.fixBreaks && WY.fixBreaks(document.body);
  $("#upd").innerHTML=B("최종 업데이트 ","Last updated ")+new Date().toISOString().slice(0,7).replace("-",".");
})();
