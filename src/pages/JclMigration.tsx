import React, { useEffect, useState } from 'react'
import { getJcl } from '../api'

export default function JclMigration(){
  const [items,setItems]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{ getJcl().then(d=>setItems(d)).catch(()=>{}).finally(()=>setLoading(false)) },[])
  if(loading) return <div className="card">Loading...</div>
  return <div>
    <h3>JCL Migration</h3>
    <div className="card">
      <table className="table">
        <thead><tr><th>Job</th><th>Step</th><th>EXEC</th><th>DD</th><th>Dataset</th><th>Dependency</th><th>Scheduler</th><th>Target</th><th>Status</th></tr></thead>
        <tbody>
          {items.map((j:any)=>(<tr key={j.id}><td>{j.name}</td><td>{j.step}</td><td>{j.exec}</td><td>{j.dd}</td><td>{j.dataset}</td><td>{j.dependency}</td><td>{j.currentScheduler}</td><td>{j.targetAzureService}</td><td>{j.status}</td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
