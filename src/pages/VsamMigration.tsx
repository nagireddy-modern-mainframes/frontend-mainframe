import React, { useEffect, useState } from 'react'
import { getVsam } from '../api'

export default function VsamMigration(){
  const [items,setItems]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{ getVsam().then(d=>setItems(d)).catch(()=>{}).finally(()=>setLoading(false)) },[])
  if(loading) return <div className="card">Loading...</div>
  return <div>
    <h3>VSAM Migration</h3>
    <div className="card">
      <table className="table">
        <thead><tr><th>File</th><th>Type</th><th>Rec Length</th><th>Key Field</th><th>Key Len</th><th>Layout</th><th>Azure Target</th><th>Status</th></tr></thead>
        <tbody>
          {items.map((v:any)=>(<tr key={v.id}><td>{v.name}</td><td>{v.type}</td><td>{v.recordLength}</td><td>{v.keyField}</td><td>{v.keyLength}</td><td>{v.recordLayout}</td><td>{v.azureSqlTarget}</td><td>{v.migrationStatus}</td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
