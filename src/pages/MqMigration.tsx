import React, { useEffect, useState } from 'react'
import { getMq } from '../api'

export default function MqMigration(){
  const [items,setItems]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{ getMq().then(d=>setItems(d)).catch(()=>{}).finally(()=>setLoading(false)) },[])
  if(loading) return <div className="card">Loading...</div>
  return <div>
    <h3>MQ Migration</h3>
    <div className="card">
      <table className="table">
        <thead><tr><th>Queue</th><th>Producer</th><th>Consumer</th><th>Format</th><th>DL Handling</th><th>Target</th></tr></thead>
        <tbody>
          {items.map((m:any)=>(<tr key={m.id}><td>{m.queueName}</td><td>{m.producer}</td><td>{m.consumer}</td><td>{m.messageFormat}</td><td>{m.deadLetterHandling}</td><td>{m.azureServiceBusTarget}</td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
