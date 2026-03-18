
import React from 'react'
export default function TileMenu({ items=[], onSelect }){
  return (
    <div style={{display:'grid',gap:16,gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))'}}>
      {items.map(it=> (
        <button key={it.key} className="btn-ghost" style={{height:72,textAlign:'left'}} onClick={()=>onSelect?.(it.key)}>
          <div style={{fontWeight:700}}>{it.title}</div>
          <div style={{fontSize:12,color:'#9aa4c7'}}>{it.subtitle}</div>
        </button>
      ))}
    </div>
  )
}
