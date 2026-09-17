import React, { useEffect, useState } from 'react'
import { getMappings } from '../api'

export default function DataMapping(){
  const [items,setItems]=useState<any[]>([])
  useEffect(()=>{ getMappings().then(d=>setItems(d)).catch(()=>{}) },[])
  return <div>
    <h3>Data Mapping</h3>
    <div className="card">
      <table className="table">
        <thead><tr><th>Source</th><th>Target</th><th>Rule</th><th>Confidence</th><th>Status</th></tr></thead>
        <tbody>
          {items.map((m:any)=>(<tr key={m.id}><td>{m.source}</td><td>{m.target}</td><td>{m.rule}</td><td>{m.confidence}%</td><td>{m.status}</td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
