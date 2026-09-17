import React, { useEffect, useState } from 'react'
import { getPli } from '../api'

export default function PliMigration(){
  const [items,setItems]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{ getPli().then(d=>setItems(d)).catch(()=>{}).finally(()=>setLoading(false)) },[])
  if(loading) return <div className="card">Loading...</div>
  return <div>
    <h3>PL/I Migration</h3>
    <div className="card">
      <table className="table">
        <thead><tr><th>Program</th><th>Source Lines</th><th>Complexity</th><th>Dependencies</th><th>DB2 Calls</th><th>MQ Calls</th><th>Copybooks</th><th>Conversion</th><th>Review</th></tr></thead>
        <tbody>
          {items.map((p:any)=>(<tr key={p.id}><td>{p.name}</td><td>{p.sourceLines}</td><td>{p.complexity}</td><td>{p.dependencies}</td><td>{p.db2Calls}</td><td>{p.mqCalls}</td><td>{p.copybookDeps}</td><td>{p.conversionStatus}</td><td><span className={p.reviewStatus==='Review Required'? 'badge danger':'badge ok'}>{p.reviewStatus}</span></td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
