import React, { useEffect, useState } from 'react'
import { getMonitoring } from '../api'

export default function Monitoring(){
  const [m,setM]=useState<any>(null)
  useEffect(()=>{ getMonitoring().then(r=>setM(r)).catch(()=>{}) },[])
  if(!m) return <div className="card">Loading...</div>
  return <div>
    <h3>Monitoring</h3>
    <div className="cards">
      <div className="card"><h4>App Health</h4><div style={{fontSize:20}}>{m.health}</div></div>
      <div className="card"><h4>CPU</h4><div style={{fontSize:20}}>{m.cpu}%</div></div>
      <div className="card"><h4>Memory</h4><div style={{fontSize:20}}>{m.memory} MB</div></div>
      <div className="card"><h4>Requests/min</h4><div style={{fontSize:20}}>{m.requestsPerMinute}</div></div>
      <div className="card"><h4>Errors</h4><div style={{fontSize:20}}>{m.errors}</div></div>
      <div className="card"><h4>Avg Response</h4><div style={{fontSize:20}}>{m.avgResponseMs} ms</div></div>
    </div>
    <div className="card" style={{marginTop:12}}>
      <h4>Service Bus Messages</h4>
      <div>{m.serviceBusMessages}</div>
    </div>
  </div>
}
