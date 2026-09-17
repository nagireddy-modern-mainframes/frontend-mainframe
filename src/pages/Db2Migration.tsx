import React, { useEffect, useState } from 'react'
import { getDb2 } from '../api'

export default function Db2Migration(){
  const [items,setItems]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{ getDb2().then(d=>setItems(d)).catch(()=>{}).finally(()=>setLoading(false)) },[])
  if(loading) return <div className="card">Loading...</div>
  return <div>
    <h3>DB2 Migration</h3>
    <div className="card">
      <table className="table">
        <thead><tr><th>Schema</th><th>Table</th></tr></thead>
        <tbody>
          {items.map((t:any)=>(<tr key={t.id}><td>{t.schema}</td><td>{t.name}</td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
