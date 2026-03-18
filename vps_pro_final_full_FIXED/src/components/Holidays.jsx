
import React, { useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
export default function Holidays({ holidays, setHolidays }){
  const [form, setForm] = useState({ date:'', name:'', type:'standard' })
  const add=()=>{ if(!form.date||!form.name) return; setHolidays([...(holidays||[]), {...form}]); setForm({date:'',name:'',type:'standard'}) }
  const remove=(i)=>{ const c=[...(holidays||[])]; c.splice(i,1); setHolidays(c) }
  return (<div className="panel"><h3>Festivos</h3>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8}}>
      <Input type='date' value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
      <Input placeholder='Nombre' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
      <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option value='standard'>No especial</option><option value='special'>Especial</option></select>
    </div>
    <div style={{marginTop:8}}><Button onClick={add}>Añadir</Button></div>
    <div style={{marginTop:8,border:'1px solid #2a3354',borderRadius:8,padding:8}}>
      {(holidays||[]).length===0 ? <div style={{color:'#9aa4c7',fontSize:14}}>Aún no hay festivos</div> : (holidays||[]).map((h,i)=>(
        <div key={i} style={{display:'flex',justifyContent:'space-between',marginBottom:4,fontSize:14}}>
          <span>{h.date} — {h.name} ({h.type})</span>
          <Button variant='ghost' onClick={()=>remove(i)}>Eliminar</Button>
        </div>
      ))}
    </div>
  </div>)
}
