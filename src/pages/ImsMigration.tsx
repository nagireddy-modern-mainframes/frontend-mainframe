import React, { useEffect, useState } from 'react'
import { getIms } from '../api'

export default function ImsMigration(){
  const [items,setItems]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{ getIms().then(d=>setItems(d)).catch(()=>{}).finally(()=>setLoading(false)) },[])
  if(loading) return <div className="card">Loading...</div>
  return <div>
    <h3>IMS Migration</h3>
    <div className="card">
      <table className="table">
        <thead><tr><th>Database</th><th>DBD</th><th>Segment</th><th>Target Model</th><th>Review</th></tr></thead>
        <tbody>
          {items.map((i:any)=>(<tr key={i.id}><td>{i.name}</td><td>{i.dbd}</td><td>{i.segment}</td><td>{i.targetModel}</td><td>{i.reviewStatus}</td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
