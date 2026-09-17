import React, { useEffect, useState } from 'react'
import { getTesting } from '../api'

export default function Testing(){
  const [data,setData]=useState<any>(null)
  useEffect(()=>{ getTesting().then(d=>setData(d)).catch(()=>{}) },[])
  if(!data) return <div className="card">Loading...</div>
  return <div>
    <h3>Testing</h3>
    <div className="card">
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8}}>
        <div className="panel"><h4>Unit Tests</h4><div>{data.unit}</div></div>
        <div className="panel"><h4>Integration</h4><div>{data.integration}</div></div>
        <div className="panel"><h4>Functional</h4><div>{data.functional}</div></div>
      </div>
      <div style={{marginTop:12}}>
        <strong>Passed:</strong> {data.passed} <strong style={{marginLeft:12}}>Failed:</strong> {data.failed} <strong style={{marginLeft:12}}>Review:</strong> {data.review}
      </div>
    </div>
  </div>
}
