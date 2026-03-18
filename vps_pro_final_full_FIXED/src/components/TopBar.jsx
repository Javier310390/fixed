
import React from 'react'
export default function TopBar({ section='Launcher' }){
  const now = new Date().toLocaleString('en-GB',{hour12:false})
  return (
    <div className="topbar">
      <div style={{display:'flex',alignItems:'center',gap:10}}>
        <span style={{color:'var(--brand)',fontWeight:800}}>vueling</span>
        <span style={{width:6,height:6,background:'var(--brand)',display:'inline-block',borderRadius:3}}/>
        <span style={{color:'#ddd',fontWeight:600}}>{section}</span>
      </div>
      <div style={{fontSize:12,color:'#c9ceda'}}>{now}</div>
    </div>
  )
}
