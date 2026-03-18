import React, { useMemo, useState, useEffect } from 'react'
import TopBar from './components/TopBar'
import TileMenu from './components/TileMenu'
import Employees from './components/Employees'
import DemandA1 from './components/DemandA1'
import Holidays from './components/Holidays'
import Absences from './components/Absences'
import CalendarView from './components/CalendarView'
import { Button } from './components/ui/button'
import { generateProSchedule } from './lib/algorithm_pro'

export default function App(){
  const [tab,setTab] = useState('home')
  const [weekStart, setWeekStart] = useState(()=> new Date().toISOString().slice(0,10))
  const [roles,setRoles] = useState([{id:'AGT',name:'Agente'},{id:'SPECIALIST',name:'Specialist'},{id:'SUP',name:'Supervisor'}])
  const [shifts,setShifts] = useState([{ id:'M', name:'Mañana', start:'06:00', end:'14:00', hours:8 },{ id:'T', name:'Tarde', start:'14:00', end:'22:00', hours:8 },{ id:'N', name:'Noche', start:'22:00', end:'06:00', hours:8 }])
  const [employees,setEmployees] = useState([{ id:'E01', name:'Ana', roles:['AGT'], contractHours:40, yearHours:0 },{ id:'E02', name:'Luis', roles:['AGT'], contractHours:30, yearHours:0, allowedShifts:['M','T'] },{ id:'E03', name:'Marta', roles:['SPECIALIST','AGT'], contractHours:40, yearHours:0 },{ id:'E04', name:'Javier', roles:['AGT'], contractHours:20, yearHours:0, allowedShifts:['N'] }])
  const [newEmp, setNewEmp] = useState({ name:'', roles:[], contractHours:40, yearHours:0, allowedShifts:[] })
  const [demand,setDemand] = useState([])
  const [rules,setRules] = useState({})
  const [vacations,setVacations] = useState({})
  const [sick,setSick] = useState({})
  const [holidays,setHolidays] = useState([])
  const [result,setResult] = useState(null)

  useEffect(()=>{ const saved=localStorage.getItem('vps_pro_final_fixed'); if(saved){ const s=JSON.parse(saved); setRoles(s.roles||roles); setShifts(s.shifts||shifts); setEmployees(s.employees||employees); setDemand(s.demand||[]); setVacations(s.vacations||{}); setSick(s.sick||{}); setHolidays(s.holidays||[]); setWeekStart(s.weekStart||weekStart) } },[])
  useEffect(()=>{ const s={roles,shifts,employees,demand,vacations,sick,holidays,weekStart}; localStorage.setItem('vps_pro_final_fixed', JSON.stringify(s)) },[roles,shifts,employees,demand,vacations,sick,holidays,weekStart])

  const tiles=[{key:'setup',title:'Configuración',subtitle:'Roles • Turnos • Empleados'},{key:'demand',title:'Demanda',subtitle:'Tabla semanal A1'},{key:'absences',title:'Ausencias',subtitle:'Vacaciones • Bajas'},{key:'holidays',title:'Festivos',subtitle:'Especial / No especial'},{key:'run',title:'Generar',subtitle:'Motor PRO'},{key:'calendar',title:'Calendario',subtitle:'Drag & drop'}]

  const generate=()=>{ if(!employees?.length){ alert('No hay empleados. Añade al menos uno.'); setTab('setup'); return } if(!demand?.length){ alert('No hay demanda. Rellena la DEMANDA A1.'); setTab('demand'); return } const out=generateProSchedule({ employees, shifts, demand, vacations, sickLeaves:sick, rules, startDate:weekStart }); console.log('[PRO] Resultado:', out); setResult(out); setTab('calendar') }
  const onReassign=({ empId, roleId, shiftId, oldDay, newDay })=>{ if(!result) return; const sch=JSON.parse(JSON.stringify(result.schedule||{})); const from=(((sch[oldDay]||{})[shiftId]||{})[roleId]||[]).filter(x=>x!==empId); if(!sch[oldDay]) sch[oldDay]={}; if(!sch[oldDay][shiftId]) sch[oldDay][shiftId]={}; sch[oldDay][shiftId][roleId]=from; if(!sch[newDay]) sch[newDay]={}; if(!sch[newDay][shiftId]) sch[newDay][shiftId]={}; const to=((sch[newDay][shiftId][roleId])||[]); to.push(empId); sch[newDay][shiftId][roleId]=to; setResult(prev=>({ ...prev, schedule: sch })) }

  const ViewSetup=()=> (<div className='panel'><h3>Configuración</h3><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}><div className='panel'><div style={{fontWeight:600,marginBottom:6}}>Roles</div>{roles.map((r,i)=>(<div key={i} style={{display:'flex',gap:8,marginBottom:6}}><input value={r.name} onChange={e=>{ const v=[...roles]; v[i]={...v[i], name:e.target.value}; setRoles(v) }} /><input value={r.id} onChange={e=>{ const v=[...roles]; v[i]={...v[i], id:e.target.value.toUpperCase()}; setRoles(v) }} style={{width:80}} /></div>))}<Button className='btn-ghost' onClick={()=> setRoles([...roles, { id:'R'+(roles.length+1), name:'Nuevo' }])}>Añadir rol</Button></div><div className='panel'><div style={{fontWeight:600,marginBottom:6}}>Turnos (configurables)</div>{shifts.map((s,i)=>(<div key={i} style={{display:'grid',gridTemplateColumns:'1fr 80px 110px 110px 80px',gap:8,marginBottom:6}}><input value={s.name} onChange={e=>{ const v=[...shifts]; v[i]={...v[i], name:e.target.value}; setShifts(v) }} /><input value={s.id} onChange={e=>{ const v=[...shifts]; v[i]={...v[i], id:e.target.value.toUpperCase()}; setShifts(v) }} /><input type='time' value={s.start} onChange={e=>{ const v=[...shifts]; v[i]={...v[i], start:e.target.value}; setShifts(v) }} /><input type='time' value={s.end} onChange={e=>{ const v=[...shifts]; v[i]={...v[i], end:e.target.value}; setShifts(v) }} /><input type='number' value={s.hours} onChange={e=>{ const v=[...shifts]; v[i]={...v[i], hours:Number(e.target.value)}; setShifts(v) }} /></div>))}<div style={{display:'flex',gap:8}}><Button onClick={()=> setShifts([...shifts,{id:'X',name:'Turno',start:'09:00',end:'17:00',hours:8}])}>Añadir turno</Button><Button variant='ghost' onClick={()=> setShifts([{ id:'M', name:'Mañana', start:'06:00', end:'14:00', hours:8 },{ id:'T', name:'Tarde', start:'14:00', end:'22:00', hours:8 },{ id:'N', name:'Noche', start:'22:00', end:'06:00', hours:8 }])}>Reset</Button></div></div></div><Employees roles={roles} employees={employees} setEmployees={setEmployees} newEmp={newEmp} setNewEmp={setNewEmp} /><div style={{marginTop:8}}><div style={{fontWeight:600}}>Inicio de semana</div><input type='date' value={weekStart} onChange={e=>setWeekStart(e.target.value)} /></div></div>)
  const ViewDemand=()=> (<DemandA1 roles={roles} shifts={shifts} demand={demand} setDemand={setDemand} />)
  const ViewAbsences=()=> (<Absences vacations={vacations} setVacations={setVacations} sick={sick} setSick={setSick} />)
  const ViewHolidays=()=> (<Holidays holidays={holidays} setHolidays={setHolidays} />)
  const ViewRun=()=> (<div className='panel'><h3>Motor PRO</h3><div style={{fontSize:14,color:'#9aa4c7'}}>Evita N→M, busca fairness, prioriza roles críticos, reduce cambios bruscos y equilibra fines de semana.</div><div style={{marginTop:8,display:'flex',gap:8}}><Button onClick={generate}>Generar PRO</Button><Button variant='ghost' onClick={()=>setResult(null)}>Reset</Button></div>{result ? <div style={{marginTop:8,fontSize:14,color:'#9aa4c7'}}>Generado.</div> : <div style={{marginTop:8,fontSize:14,color:'#9aa4c7'}}>Aún sin resultado.</div>}</div>)
  const ViewCalendar=()=> (result ? <CalendarView weekStart={weekStart} shifts={shifts} employees={employees} result={result} vacations={vacations} sick={sick} holidays={holidays} onReassign={onReassign} /> : <div className='panel'>Genera primero.</div>)
  const render=()=>{ switch(tab){ case 'setup': return <ViewSetup/>; case 'demand': return <ViewDemand/>; case 'absences': return <ViewAbsences/>; case 'holidays': return <ViewHolidays/>; case 'run': return <ViewRun/>; case 'calendar': return <ViewCalendar/>; default: return <TileMenu items={[{key:'setup',title:'Configuración',subtitle:'Roles, turnos y empleados'},{key:'demand',title:'Demanda',subtitle:'Tabla semanal A1'},{key:'absences',title:'Ausencias',subtitle:'Vacaciones y bajas'},{key:'holidays',title:'Festivos',subtitle:'Especial / No especial'},{key:'run',title:'Generar',subtitle:'Motor PRO'},{key:'calendar',title:'Calendario',subtitle:'Drag & drop'}]} onSelect={setTab}/> } }
  return (<><TopBar section={ tab==='home' ? 'Launcher' : tab.toUpperCase() } /><div style={{padding:16}}>{tab!=='home' && <div style={{marginBottom:8}}><Button variant='ghost' onClick={()=>setTab('home')}>← Volver</Button></div>}{render()}</div></>)
}
