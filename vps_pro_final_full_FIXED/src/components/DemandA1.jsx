
import React, { useMemo } from 'react'
export default function DemandA1({ roles, shifts, demand, setDemand }){
  const roleOrder = useMemo(()=>{ const ids=roles.map(r=>r.id); const pref=['AGT','SPECIALIST','SUP']; const present=pref.filter(x=>ids.includes(x)); const others=ids.filter(x=>!present.includes(x)); return [...present,...others] },[roles])
  const shiftOrder = useMemo(()=>{ const ids=shifts.map(s=>s.id); const pref=['M','T','N']; const present=pref.filter(x=>ids.includes(x)); const others=ids.filter(x=>!present.includes(x)); return [...present,...others] },[shifts])
  const grid = useMemo(()=>{ const g={}; for(let d=0; d<7; d++){ g[d]={}; shiftOrder.forEach(s=>g[d][s]={}) } (demand||[]).forEach(r=>{ if(g[r.day] && g[r.day][r.shiftId]!==undefined) g[r.day][r.shiftId][r.roleId]=Number(r.required||0) }); return g },[demand,shiftOrder])
  const update=(day,sid,rid,val)=>{ const v=Math.max(0,Number(val||0)); const tmp=JSON.parse(JSON.stringify(grid)); tmp[day][sid][rid]=v; const out=[]; for(let d=0; d<7; d++){ for(const s of shiftOrder){ const map=tmp[d][s]||{}; Object.entries(map).forEach(([rid,req])=>{ const n=Number(req||0); if(n>0) out.push({ day:d, shiftId:s, roleId:rid, required:n }) }) } } setDemand(out) }
  const label=(id)=>{ const s=shifts.find(x=>x.id===id); if(!s) return id; const hh=t=> (t||'').slice(0,5); return `${s.name} (${id})
${hh(s.start)}–${hh(s.end)}` }
  return (
    <div className="panel"><h3>Demanda semanal (A1)</h3>
      <div style={{overflowX:'auto'}}>
        <table className="table"><thead><tr><th className="sticky">Día</th>{shiftOrder.map(s=>(<th key={s}>{label(s)}</th>))}</tr></thead>
          <tbody>{Array.from({length:7}).map((_,day)=>(
            <tr key={day}><td className="sticky">{['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'][day]}</td>
              {shiftOrder.map(sid=>(
                <td key={sid}>{roleOrder.map(rid=>(
                  <div key={rid} style={{display:'flex',alignItems:'center',gap:6,marginBottom:4}}>
                    <span style={{width:120}}>{roles.find(r=>r.id===rid)?.name||rid} ({rid})</span>
                    <input type='number' min='0' value={Number(grid?.[day]?.[sid]?.[rid]||0)} onChange={e=>update(day,sid,rid,e.target.value)} style={{width:70,background:'#0f1530',color:'#e6e9f5',border:'1px solid #2a3354',borderRadius:6,padding:'4px 6px'}} />
                  </div>
                ))}</td>
              ))}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  )
}
