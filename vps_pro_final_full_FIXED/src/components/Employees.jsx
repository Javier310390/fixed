import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'

export default function Employees({ roles, employees, setEmployees, newEmp, setNewEmp }) {
  const onUpload = (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '').trim();
      const sep = text.includes(';') ? ';' : ',';
      const lines = text.split(/?
/).filter(l => l.trim().length > 0);
      const headers = lines.shift().split(sep).map(h => h.trim());
      const rows = lines.map(l => { const cols = l.split(sep); const o = {}; headers.forEach((h,i)=> o[h] = (cols[i] ?? '').trim()); return o; });
      const mapped = rows.map(r => ({
        id: r.id || crypto.randomUUID().slice(0,8),
        name: r.name || 'Sin nombre',
        roles: (r.roles||'').split('|').map(x=>x.trim()).filter(Boolean),
        contractHours: Number(r.contractHours||40),
        yearHours: Number(r.yearHours||0),
        allowedShifts: (r.allowedShifts||'').split('|').map(x=>x.trim()).filter(Boolean)
      }))
      setEmployees(mapped)
    };
    reader.readAsText(file)
  }

  const add = () => {
    if (!newEmp?.name || !(newEmp?.roles||[]).length) return;
    const emp = { id: crypto.randomUUID().slice(0,8), ...newEmp };
    setEmployees(prev=>[...prev, emp]);
    setNewEmp?.({ name:'', roles:[], contractHours:40, yearHours:0, allowedShifts:[] })
  }

  return (
    <div className="panel">
      <h3>Empleados</h3>
      <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:8}}>
        <label className="text-sm">CSV (id,name,roles,contractHours,yearHours,allowedShifts)</label>
        <Input type="file" accept=".csv" onChange={onUpload} />
      </div>
      <div style={{maxHeight:140,overflow:'auto',fontSize:14,border:'1px solid #2a3354',borderRadius:8,padding:8}}>
        {employees.map(e=> (
          <div key={e.id} style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
            <span>{e.name} <span style={{color:'#9aa4c7'}}>({(e.roles||[]).join(', ')})</span></span>
            <span>{e.contractHours}h · {e.yearHours}h/año</span>
          </div>
        ))}
      </div>

      <div style={{marginTop:8,display:'grid',gap:6}}>
        <Input placeholder="Nombre" value={newEmp?.name||''} onChange={e=>setNewEmp?.({ ...(newEmp||{}), name:e.target.value })} />
        <div style={{fontSize:12,color:'#9aa4c7'}}>Roles (marca los que apliquen)</div>
        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
          {roles.map(r=> (
            <label key={r.id} style={{display:'inline-flex',alignItems:'center',gap:6}}>
              <input type='checkbox' checked={!!(newEmp?.roles||[]).includes(r.id)} onChange={ev=>{
                const v=ev.target.checked; const set=new Set(newEmp?.roles||[]); if(v) set.add(r.id); else set.delete(r.id); setNewEmp?.({ ...(newEmp||{}), roles:Array.from(set) })
              }} />
              {r.name} ({r.id})
            </label>
          ))}
        </div>
        <div style={{fontSize:12,color:'#9aa4c7'}}>Turnos permitidos (M/T/N). Vacío = todos.</div>
        <div style={{display:'flex',gap:8}}>
          {['M','T','N'].map(sid=> (
            <label key={sid} style={{display:'inline-flex',alignItems:'center',gap:6}}>
              <input type='checkbox' checked={!!(newEmp?.allowedShifts||[]).includes(sid)} onChange={ev=>{
                const v=ev.target.checked; const set=new Set(newEmp?.allowedShifts||[]); if(v) set.add(sid); else set.delete(sid); setNewEmp?.({ ...(newEmp||{}), allowedShifts:Array.from(set) })
              }} />
              {sid}
            </label>
          ))}
        </div>
        <div style={{display:'flex',gap:8}}>
          <Input type="number" placeholder="Horas contrato" value={newEmp?.contractHours ?? 40} onChange={e=>setNewEmp?.({ ...(newEmp||{}), contractHours:Number(e.target.value) })} />
          <Input type="number" placeholder="Horas anuales" value={newEmp?.yearHours ?? 0} onChange={e=>setNewEmp?.({ ...(newEmp||{}), yearHours:Number(e.target.value) })} />
          <Button onClick={add}>Añadir</Button>
        </div>
      </div>
    </div>
  )
}
