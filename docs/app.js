(() => {
  "use strict";
  const modules = window.MI_MODULES;
  const $ = id => document.getElementById(id);
  const links = m => "https://github.com/mahmud-ibrahim-tech/" + m.repo;
  let active = 0;
  let completed = new Set();
  try { completed = new Set(JSON.parse(localStorage.getItem("mi-lab-progress-v1") || "[]").filter(id => modules.some(m => m.id === id))); } catch (_) {}
  const element = (tag, cls, value) => {const e=document.createElement(tag); if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e;};
  function progress() {
    $("score").textContent=completed.size + " / " + modules.length;
    $("progress").max=modules.length; $("progress").value=completed.size;
    $("progress").textContent=completed.size+" / "+modules.length;
    document.querySelectorAll(".module").forEach((b,i)=>{
      const marker=b.querySelector(".done"); marker.hidden=!completed.has(modules[i].id);
    });
  }
  function metrics(data) {
    $("metric-grid").replaceChildren(...data.map(([label,value]) => {
      const w=element("div","metric");w.append(element("small","",label),element("strong","",value));return w;
    }));
  }
  function answer(m, option, button) {
    document.querySelectorAll(".choice").forEach(b=>b.classList.remove("selected"));
    button.classList.add("selected");
    const feedback=$("feedback"); feedback.className="feedback"+(option.good?" good":"");
    feedback.replaceChildren(element("strong","",option.headline),element("p","",option.detail));feedback.hidden=false;
    metrics(option.metrics || m.metrics);
    $("event").textContent=m.short+": "+option.headline;
    $("status").textContent=option.good?"● CHALLENGE GELÖST":"● SIMULATION";
    if(option.good) {
      completed.add(m.id);
      try {localStorage.setItem("mi-lab-progress-v1",JSON.stringify([...completed]));} catch(_){}
      progress();
      if(completed.size===modules.length) $("event").textContent="Alle fünf Challenges gelöst. Neugier ist ein guter Anfang.";
    }
  }
  function select(index, focus=false) {
    active=(index+modules.length)%modules.length; const m=modules[active];
    document.querySelectorAll(".module").forEach((b,i)=>b.setAttribute("aria-pressed",i===active?"true":"false"));
    $("chapter").textContent="STATION "+m.number+" / "+m.chapter.toUpperCase();
    $("mission-title").textContent=m.title;
    $("mission-media").className="mission-media "+m.id;
    $("media-caption").textContent=m.chapter;
    $("scenario").textContent=m.scenario;
    $("question").textContent=m.question;
    $("tech").textContent=m.tech;
    $("demo").href=m.demo; $("code").href=links(m);
    $("feedback").hidden=true; $("feedback").replaceChildren();
    $("status").textContent="● SIMULATION";
    metrics(m.metrics);
    $("choices").replaceChildren(...m.choices.map(o=>{const b=element("button","choice",o.label);b.type="button";b.addEventListener("click",()=>answer(m,o,b));return b;}));
    if(focus){$("console").scrollIntoView({block:"start"});$("mission-title").focus({preventScroll:true});}
    $("event").textContent=m.short+" geladen. Die Entscheidung liegt bei dir.";
  }
  for(const [index,m] of modules.entries()) {
    const button=element("button","module");button.type="button";button.setAttribute("aria-pressed","false");
    const image=element("div","tile-image "+m.id);image.setAttribute("aria-hidden","true");
    const body=element("span","module-text");body.append(element("small","","STATION "+m.number),element("strong","",m.short));
    const marker=element("span","done","✓");marker.setAttribute("aria-label","Abgeschlossen");marker.hidden=true;
    button.append(image,body,marker);button.addEventListener("click",()=>select(index,true));$("module-grid").append(button);
    const row=element("div","recruiter-row");const intro=element("div","");intro.append(element("h3","",m.title),element("p","",m.description),element("small","",m.tests+" verifizierte Tests · "+m.tech));
    const actions=element("div","actions");
    for(const [label,url,cls] of [["Demo ↗",m.demo,"primary"],["Code ↗",links(m),"secondary"]]){const a=element("a",cls,label);a.href=url;a.target="_blank";a.rel="noopener";actions.append(a);}
    row.append(intro,actions);$("recruiter-list").append(row);
  }
  $("next").addEventListener("click",()=>select(active+1,true));
  $("mode").addEventListener("click",()=>{
    const recruiter=$("mode").getAttribute("aria-pressed")!=="true";
    $("mode").setAttribute("aria-pressed",String(recruiter));
    $("mode").textContent=recruiter?"Explore Mode":"Recruiter Mode";
    $("recruiter").hidden=!recruiter;
    document.body.classList.toggle("recruiter-mode",recruiter);
    $("nav-lab").setAttribute("href",recruiter?"#recruiter":"#lab");
    $("nav-lab").textContent=recruiter?"Projekte":"Labor";
    (recruiter?$("recruiter"):$("lab")).scrollIntoView({block:"start"});
  });
  select(0);progress();
  $("event").textContent="Alle Lernsimulationen bereit. Zumindest bevor du angekommen bist.";
})();