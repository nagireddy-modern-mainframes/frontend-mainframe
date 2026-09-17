import React, { useEffect, useState } from 'react'
import { getReports } from '../api'

export default function Reports(){
  const [items,setItems]=useState<any[]>([])
  useEffect(()=>{ getReports().then(d=>setItems(d)).catch(()=>{}) },[])
  return <div>
    <h3>Reports</h3>
    <div className="card">
      <ul>
        {items.map((r:any)=>(<li key={r.id}>{r.name}</li>))}
      </ul>
    </div>
  </div>
}
