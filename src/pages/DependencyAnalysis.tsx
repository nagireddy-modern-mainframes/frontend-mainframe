import React, { useEffect, useState } from 'react'
import { getDeps } from '../api'

export default function DependencyAnalysis(){
  const [items,setItems]=useState<any[]>([])
  useEffect(()=>{ getDeps().then(d=>setItems(d)).catch(()=>{}) },[])
  return <div>
    <h3>Dependency Analysis</h3>
    <div className="card">
      <table className="table">
        <thead><tr><th>Source</th><th>Target</th><th>Type</th></tr></thead>
        <tbody>
          {items.map((d:any)=>(<tr key={d.id}><td>{d.source}</td><td>{d.target}</td><td>{d.type}</td></tr>))}
        </tbody>
      </table>
      <div style={{marginTop:12}}>
        <strong>Relationship:</strong>
        <div style={{marginTop:8}}>CUSTOMER.PLI → CUSTOMER.CPY → DB2 CUSTOMER → CUSTOMER.MQ → CUSTOMER.JCL → CUSTOMER.VSAM</div>
      </div>
    </div>
  </div>
}
