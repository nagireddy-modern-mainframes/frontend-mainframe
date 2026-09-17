import React, { useEffect, useState } from 'react'
import { getCopybooks } from '../api'

export default function Copybooks(){
  const [items,setItems]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{ getCopybooks().then(d=>setItems(d)).catch(()=>{}).finally(()=>setLoading(false)) },[])
  if(loading) return <div className="card">Loading...</div>
  return <div>
    <h3>Copybooks</h3>
    <div className="card">
      <table className="table">
        <thead><tr><th>Copybook</th><th>Level</th><th>Field</th><th>PIC</th><th>Usage</th><th>Java Type</th><th>SQL Type</th><th>Status</th></tr></thead>
        <tbody>
          {items.map((c:any)=>(<tr key={c.id}><td>{c.name}</td><td>{c.level}</td><td>{c.field}</td><td>{c.pic}</td><td>{c.usage}</td><td>{c.javaType}</td><td>{c.sqlType}</td><td><span className={c.mappingStatus==='Mapped'? 'badge ok':'badge warn'}>{c.mappingStatus}</span></td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
