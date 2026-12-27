(() => {
  'use strict';
  const E=window.TwinEngine,$=id=>document.getElementById(id);
  let s=E.initial(),timer=null;
  const text=(id,value)=>{$(id).textContent=value;};
  const change=(name,value)=>{s=E.apply(s,name,value);draw();};
  function plot(){
    const canvas=$('chart'),rect=canvas.getBoundingClientRect(),dpr=Math.max(1,window.devicePixelRatio||1);
    const W=Math.max(100,rect.width),H=Math.max(100,rect.height);
    canvas.width=W*dpr;canvas.height=H*dpr;const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);
    const left=34,right=W-15,top=10,bottom=H-24,max=Math.max(100,...s.history.map(x=>x.produced));
    ctx.lineWidth=1;ctx.font='11px system-ui';ctx.textAlign='right';ctx.fillStyle='#a6b8c5';ctx.strokeStyle='#2b3d4d';
    for(let i=0;i<5;i++){const y=bottom-(bottom-top)*i/4;ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(right,y);ctx.stroke();ctx.fillText(String(Math.round(max*i/4)),left-5,y+4);}
    const h=s.history.length?s.history:[{tick:0,temp:s.temp,produced:s.produced}];
    const x=i=>left+(right-left)*(h.length===1?0:i/(h.length-1));
    for(const [key,color] of [['temp','#ffba72'],['produced','#59e1f3']]){
      ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=2;ctx.beginPath();
      h.forEach((v,i)=>{const a=x(i),b=bottom-(bottom-top)*v[key]/max;i===0?ctx.moveTo(a,b):ctx.lineTo(a,b);});
      ctx.stroke();const end=h[h.length-1];ctx.beginPath();ctx.arc(x(h.length-1),bottom-(bottom-top)*end[key]/max,3,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle='#a6b8c5';ctx.textAlign='left';ctx.fillText('Takt '+h[0].tick,left,H-5);ctx.textAlign='right';ctx.fillText('Takt '+s.tick,right,H-5);
    canvas.setAttribute('aria-label','Takt '+s.tick+', Temperatur '+s.temp.toFixed(1)+' Grad, '+s.produced+' Fertigteile.');
  }
  function draw(){
    const st=E.status(s),blocked=E.trip(s),running=!!timer;
    text('state',blocked?'SCHUTZSTOPP':running?'IN BETRIEB':'BEREIT / PAUSE');$('state').classList.toggle('critical',blocked);
    text('clock','TAKT '+String(s.tick).padStart(3,'0'));text('production',s.produced+' / '+E.TARGET);$('target').value=Math.min(E.TARGET,s.produced);
    text('temperature',s.temp.toFixed(1)+' °C');$('temperature').classList.toggle('critical',s.temp>=75);text('temp-note',s.temp>=75?'Schutzstopp':s.temp>=60?'Erhöht':'Normal');
    text('material',s.raw+s.buffer);text('availability',s.tick?Math.round(s.activeTicks/s.tick*100)+' %':'—');
    text('flow-state',blocked?'● SCHUTZSTOPP':running?'● LÄUFT':'● PAUSE');$('flow-state').classList.toggle('critical',blocked);
    $('traffic').className='station '+st.traffic;text('traffic-status',({green:'Grün',red:'Rot',closed:'Geschlossen'})[st.traffic]);
    text('raw',s.raw+' Einheiten');$('raw-boxes').replaceChildren(...Array.from({length:12},(_,i)=>{const e=document.createElement('i');if(i<Math.ceil(s.raw/2))e.className='full';return e;}));
    $('conveyor').className='station '+(st.conveyor==='fault'?'fault':st.conveyor==='stopped'?'warn':running?'running':'');text('conveyor-status',st.conveyor==='fault'?'Blockiert':st.conveyor==='stopped'?'Schutzstopp':'Puffer: '+s.buffer);
    $('robot').className='station '+(blocked?'fault':running?'running':'');text('robot-status',blocked?'Schutzstopp':s.isolated?'Reduziert':'Kapazität 2 / Takt');text('output',s.produced+' Einheiten');
    $('monitor').className=st.monitor;text('monitor-status',st.monitor==='fault'?'Übertemperatur':st.monitor==='warn'?'Erhöht':'Normal');$('temp-bar').style.width=Math.min(100,s.temp/110*100)+'%';$('temp-bar').style.background=s.temp>=75?'#ff818a':s.temp>=60?'#ffba72':'#59e1f3';
    $('security').className=st.security;text('security-status',st.security==='fault'?'Anomalie erkannt':st.security==='warn'?'Isoliert · reduziert':'Normal');
    $('start').disabled=running;$('pause').disabled=!running;$('step').disabled=running;$('repair').disabled=running||!(s.conveyorFault||s.robotFault);$('isolate').disabled=!s.cyber||s.isolated;$('resolve').disabled=!s.cyber||!s.isolated;
    $('speed').value=s.speed;text('speed-value',s.speed+' Einheiten/Takt');text('gate','Zufahrt: '+(s.gate?'offen':'zu'));$('gate').setAttribute('aria-pressed',String(s.gate));text('cool','Kühlung: '+(s.cooling?'an':'aus'));$('cool').setAttribute('aria-pressed',String(s.cooling));
    text('guidance',s.cyber&&!s.isolated?'Anomaliealarm: Isoliere die simulierte Alarmquelle, bevor die Produktion weitergeht.':s.temp>=75?'Übertemperatur: Kühlung einschalten, Takte weiterlaufen lassen, bis die Temperatur sinkt.':s.robotFault||s.conveyorFault?'Für mechanische Wartung zuerst pausieren, danach warten und neu starten.':s.isolated?'Reduzierter Betrieb: Alarm prüfen und zurücksetzen.':s.produced>=E.TARGET?'Schichtziel erreicht. Wie stabil kannst du den Betrieb halten?':'Beobachte den Puffer und die Temperatur. Hohe Fördergeschwindigkeit erhöht die Wärme.');
    $('event-list').replaceChildren(...s.log.map(event=>{const el=document.createElement('div'),time=document.createElement('time'),span=document.createElement('span');el.className='event '+event.kind;time.textContent='Takt '+event.t;span.textContent=event.msg;el.append(time,span);return el;}));plot();
  }
  function tick(){s=E.step(s);draw();}
  $('start').addEventListener('click',()=>{if(!timer){timer=setInterval(tick,850);draw();}});
  $('pause').addEventListener('click',()=>{clearInterval(timer);timer=null;draw();});
  $('step').addEventListener('click',tick);
  $('reset').addEventListener('click',()=>{clearInterval(timer);timer=null;s=E.initial();draw();});
  $('speed').addEventListener('input',e=>change('speed',e.target.value));
  for(const name of ['gate','cool','repair','isolate','resolve'])$(name).addEventListener('click',()=>change(name));
  document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>change(b.dataset.action)));
  $('export').addEventListener('click',()=>{const csv='Takt;Kategorie;Ereignis\n'+[...s.log].reverse().map(e=>[e.t,e.kind,'"'+e.msg.replaceAll('"','""')+'"'].join(';')).join('\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='MI-LAB-Schichtprotokoll.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);});
  window.addEventListener('resize',plot);draw();
})();
