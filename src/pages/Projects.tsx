import React, { useEffect, useState } from 'react'
import { getProjects, postProject } from '../api'

export default function Projects(){
  const [items,setItems] = useState<any[]>([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState<string | null>(null)

  useEffect(()=>{ getProjects().then(d=>setItems(d)).catch(e=>setError(e.message)).finally(()=>setLoading(false)) },[])

  const add = async ()=>{
    const p = { name: 'New Project', description: 'Created from UI' }
    const res = await postProject(p)
    setItems(s=>[...s,res])
  }

  if(loading) return <div className="card">Loading projects...</div>
  if(error) return <div className="card">Error: {error}</div>

  return <div>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
      <h3>Projects</h3>
      <button onClick={add}>New Project</button>
    </div>
    <div className="card">
      <table className="table">
        <thead><tr><th>Name</th><th>Description</th><th>Id</th></tr></thead>
        <tbody>
          {items.map(p=>(<tr key={p.id}><td>{p.name}</td><td>{p.description}</td><td style={{fontSize:12}}>{p.id}</td></tr>))}
        </tbody>
      </table>
    </div>
  </div>
}
