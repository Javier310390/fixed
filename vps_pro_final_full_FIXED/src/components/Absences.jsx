
import React from 'react'
import { Textarea } from './ui/textarea'
export default function Absences({ vacations, setVacations, sick, setSick }){
  return (<div className="panel"><h3>Ausencias</h3>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
      <div><div style={{fontWeight:600}}>Vacaciones (JSON)</div>
        <Textarea rows={12} value={JSON.stringify(vacations||{},null,2)} onChange={e=>{ try{ setVacations(JSON.parse(e.target.value)) }catch{} }} />
      </div>
      <div><div style={{fontWeight:600}}>Bajas (JSON)</div>
        <Textarea rows={12} value={JSON.stringify(sick||{},null,2)} onChange={e=>{ try{ setSick(JSON.parse(e.target.value)) }catch{} }} />
      </div>
    </div>
  </div>)
}
