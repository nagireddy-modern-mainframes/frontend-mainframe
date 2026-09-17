import React, { useEffect, useState } from 'react'
import { getReconciliation } from '../api'

export default function DataReconciliation(){
  const [d,setD]=useState<any>(null)
  useEffect(()=>{ getReconciliation().then(r=>setD(r)).catch(()=>{}) },[])
  if(!d) return <div className="card">Loading...</div>
  return <div>
    <h3>Data Reconciliation</h3>
    <div className="card">
      <table className="table">
        <tbody>
          <tr><td>Source record count</td><td>{d.sourceCount}</td></tr>
          <tr><td>Target record count</td><td>{d.targetCount}</td></tr>
          <tr><td>Matched</td><td>{d.matched}</td></tr>
          <tr><td>Missing</td><td>{d.missing}</td></tr>
          <tr><td>Mismatched</td><td>{d.mismatched}</td></tr>
          <tr><td>Status</td><td>{d.status}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
}
