/* Mahmud Ibrahim — independent educational model. No real equipment or network I/O. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TwinEngine=api;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
  const LIMIT=24, TARGET=45;
  const initial=()=>({tick:0,raw:12,buffer:0,produced:0,delivered:0,temp:36,speed:2,gate:true,cooling:false,isolated:false,conveyorFault:false,robotFault:false,cyber:false,energy:0,activeTicks:0,stoppedTicks:0,log:[{t:0,msg:'Schicht bereit. Heute bitte ohne Drama.',kind:'info'}],history:[]});
  const note=(s,msg,kind='info')=>({...s,log:[{t:s.tick,msg,kind},...s.log].slice(0,40)});
  const trip=s=>s.temp>=75||s.robotFault||s.cyber&&!s.isolated;
  const phase=s=>s.tick%12<8?'green':'red';
  const actions={
    speed:(s,n)=>({...s,speed:Math.max(1,Math.min(3,Number(n)||1))}),
    gate:s=>note({...s,gate:!s.gate},s.gate?'Zufahrt geschlossen.':'Zufahrt freigegeben.'),
    cool:s=>note({...s,cooling:!s.cooling},s.cooling?'Zusatzkühlung aus.':'Zusatzkühlung an.'),
    jam:s=>s.conveyorFault?s:note({...s,conveyorFault:true},'Störung: Förderband blockiert. Materialfluss unterbrochen.','warn'),
    breakdown:s=>s.robotFault?s:note({...s,robotFault:true},'Störung: Roboter im Schutzstopp.','warn'),
    heat:s=>note({...s,temp:Math.max(80,s.temp)},'Störung: Motortemperatur über Grenzwert.','warn'),
    cyber:s=>s.cyber?s:note({...s,cyber:true},'Simulierter Anomaliealarm. Steuerung stoppt vorsorglich.','warn'),
    isolate:s=>s.cyber&&!s.isolated?note({...s,isolated:true},'Alarmquelle isoliert. Lokaler, reduzierter Betrieb möglich.','good'):s,
    repair:s=>s.conveyorFault||s.robotFault?note({...s,conveyorFault:false,robotFault:false},'Wartung abgeschlossen. Mechanische Störungen behoben.','good'):s,
    resolve:s=>s.cyber&&s.isolated?note({...s,cyber:false,isolated:false},'Simulierter Alarm geprüft und zurückgesetzt.','good'):s
  };
  function step(old){
    let s={...old,tick:old.tick+1}, delivered=0;
    if(s.gate&&phase(s)==='green'&&s.tick%3===0){delivered=Math.min(6,LIMIT-s.raw);s.raw+=delivered;s.delivered+=delivered;}
    const blocked=trip(old), conveyor=!old.conveyorFault&&!blocked;
    const inbound=conveyor?Math.min(s.raw,LIMIT-s.buffer,old.speed):0;
    s.raw-=inbound;s.buffer+=inbound;
    const capacity=old.isolated?1:2;
    const made=blocked?0:Math.min(s.buffer,capacity);
    s.buffer-=made;s.produced+=made;
    s.temp=Math.max(24,Math.min(110,old.temp+(made?1.2*old.speed:-2.3)-(old.cooling?4:0)));
    s.energy+=Math.round((made*2+(inbound?old.speed:0)+(old.cooling?2:0))*10)/10;
    s.activeTicks+=made>0?1:0;s.stoppedTicks+=made===0?1:0;
    s.history=[...old.history,{tick:s.tick,produced:s.produced,temp:s.temp}].slice(-30);
    if(old.temp<75&&s.temp>=75)s=note(s,'Temperaturlimit erreicht. Schutzstopp ab nächstem Takt.','warn');
    if(old.temp>=75&&s.temp<75)s=note(s,'Temperatur wieder im sicheren Simulationsbereich.','good');
    if(old.produced<TARGET&&s.produced>=TARGET)s=note(s,'Schichtziel erreicht. Zeit für einen Kaffee?','good');
    return s;
  }
  function apply(s,name,value){return actions[name]?actions[name](s,value):s}
  function status(s){return {traffic:s.gate?phase(s):'closed',conveyor:s.conveyorFault?'fault':trip(s)?'stopped':'ready',robot:trip(s)?'stopped':s.buffer||s.raw?'ready':'idle',monitor:s.temp>=75?'fault':s.temp>=60?'warn':'ready',security:s.cyber&&!s.isolated?'fault':s.isolated?'warn':'ready'};}
  return {initial,step,apply,status,trip,phase,LIMIT,TARGET};
});
