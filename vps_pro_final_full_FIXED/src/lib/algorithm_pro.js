
export function generateProSchedule({ employees, shifts, demand, vacations, sickLeaves, rules, startDate }){
  const start=new Date(startDate); const shiftMap=Object.fromEntries(shifts.map(s=>[s.id,s]));
  const schedule={}; const stat={}; employees.forEach(e=> stat[e.id]={weekHours:Number(e.yearHours||0), lastShift:null, weekendCount:0});
  const hoursOf = sh => Number((shiftMap[sh]?.hours) ?? inferHours(shiftMap[sh]?.start, shiftMap[sh]?.end));
  function inferHours(st,en){ if(!st||!en) return 8; const [sh,sm]=st.split(':').map(Number), [eh,em]=en.split(':').map(Number); let dur=(eh*60+em)-(sh*60+sm); if(dur<=0) dur+=24*60; return Math.round(dur/60) }
  const isWeekend=(start,off)=>{ const d=new Date(start); d.setDate(d.getDate()+off); const wd=d.getDay(); return wd===0||wd===6 }
  const forbidden=(prev,next)=> (prev==='N' && next==='M')
  const fairness=(a,b)=> (stat[a.id].weekHours - stat[b.id].weekHours)
  const roleP=r=> (r==='SPECIALIST'?0:r==='SUP'?1:2)
  const ordShift=id=> (id==='M'?0:id==='T'?1:id==='N'?2:3)
  const dem=[...(demand||[])].sort((x,y)=> (roleP(x.roleId)-roleP(y.roleId)) || (x.day-y.day) || (ordShift(x.shiftId)-ordShift(y.shiftId)))
  for(const need of dem){ const {day,shiftId,roleId,required}=need; if(!schedule[day]) schedule[day]={}; if(!schedule[day][shiftId]) schedule[day][shiftId]={}; if(!schedule[day][shiftId][roleId]) schedule[day][shiftId][roleId]=[];
    const cands=employees.filter(e=> (e.roles||[]).includes(roleId)).filter(e=>{ if(Array.isArray(e.allowedShifts)&&e.allowedShifts.length>0 && !e.allowedShifts.includes(shiftId)) return false; const ds=dateAt(start,day); if((vacations?.[e.id]||[]).includes(ds)) return false; if((sickLeaves?.[e.id]||[]).includes(ds)) return false; if(forbidden(stat[e.id].lastShift, shiftId)) return false; return true; }).sort(fairness);
    for(const e of cands){ if(schedule[day][shiftId][roleId].length>=required) break; schedule[day][shiftId][roleId].push(e.id); stat[e.id].weekHours += hoursOf(shiftId); stat[e.id].lastShift = shiftId; if(isWeekend(start,day)) stat[e.id].weekendCount += 1 }
  }
  return { schedule, stats: stat }
}
function dateAt(start,off){ const d=new Date(start); d.setDate(d.getDate()+off); return d.toISOString().slice(0,10) }
