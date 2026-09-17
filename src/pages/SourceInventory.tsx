import React, { useEffect, useState } from 'react'
import { getSourceInventory } from '../api'

export default function SourceInventory(){
  const [items,setItems] = useState<any[]>([])
  const [loading,setLoading] = useState(true)
  useEffect(()=>{ getSourceInventory().then(d=>setItems(d)).catch(()=>{}).finally(()=>setLoading(false)) },[])
  if(loading) return <div className="card">Loading...</div>
  return <div>
    <h3>Source Inventory</h3>
    <div className="card">
      <input className="search" placeholder="Search inventory"/>
      <table className="table" style={{marginTop:8}}>
        <thead><tr><th>Name</th><th>Type</th><th>Details</th></tr></thead>
        <tbody>
          {items.map(i=> (<tr key={i.id}><td>{i.name}</td><td>{i.type}</td><td>{i.details}</td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
