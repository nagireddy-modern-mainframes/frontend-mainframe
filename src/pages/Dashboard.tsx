import React, { useEffect, useState } from 'react'
import { getDashboard } from '../api'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const [data,setData] = useState<any>(null);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState<string | null>(null);

  useEffect(()=>{
    getDashboard().then(d=>setData(d)).catch(e=>setError(e.message)).finally(()=>setLoading(false));
  },[])

  if(loading) return <div className="card">Loading dashboard...</div>
  if(error) return <div className="card">Error: {error}</div>

  const stats = data.stats;

  return <div>
    <div className="cards">
      <div className="card"><h3>PL/I Programs</h3><div style={{fontSize:24}}>{stats.PliPrograms.total}</div><div className="muted">{stats.PliPrograms.analyzed} analyzed • {stats.PliPrograms.review} review</div><Link to="/pli">Open</Link></div>
      <div className="card"><h3>JCL Jobs</h3><div style={{fontSize:24}}>{stats.JclJobs.total}</div><div className="muted">{stats.JclJobs.analyzed} analyzed • {stats.JclJobs.review} review</div><Link to="/jcl">Open</Link></div>
      <div className="card"><h3>Copybooks</h3><div style={{fontSize:24}}>{stats.Copybooks.total}</div><div className="muted">{stats.Copybooks.mapped} mapped • {stats.Copybooks.review} review</div><Link to="/copybooks">Open</Link></div>
      <div className="card"><h3>VSAM Files</h3><div style={{fontSize:24}}>{stats.VsamFiles.total}</div><div className="muted">{stats.VsamFiles.analyzed} analyzed • {stats.VsamFiles.review} review</div><Link to="/vsam">Open</Link></div>
      <div className="card"><h3>DB2 Tables</h3><div style={{fontSize:24}}>{stats.Db2Tables.total}</div><div className="muted">{stats.Db2Tables.mapped} mapped • {stats.Db2Tables.review} review</div><Link to="/db2">Open</Link></div>
      <div className="card"><h3>IMS Databases</h3><div style={{fontSize:24}}>{stats.ImsDatabases.total}</div><div className="muted">{stats.ImsDatabases.analyzed} analyzed • {stats.ImsDatabases.review} review</div><Link to="/ims">Open</Link></div>
      <div className="card"><h3>MQ Interfaces</h3><div style={{fontSize:24}}>{stats.MqInterfaces.total}</div><div className="muted">{stats.MqInterfaces.analyzed} analyzed • {stats.MqInterfaces.review} review</div><Link to="/mq">Open</Link></div>
    </div>

    <div className="card" style={{marginBottom:16}}>
      <h3>Overall Migration Progress</h3>
      <div style={{fontSize:28}}>{data.overallProgress ?? data.OverallProgress}%</div>
      <div className="progress" style={{marginTop:8}}><i style={{width:`${data.overallProgress ?? data.OverallProgress}%`}}></i></div>
    </div>

    <div className="grid-2">
      <div>
        <div className="card"><h3>Progress</h3>
          {Object.entries(data.progress ?? data.Progress).map(([k,v]:any)=>(
            <div key={k} style={{marginBottom:8}}>
              <div style={{display:'flex',justifyContent:'space-between'}}><div>{k}</div><div>{v}%</div></div>
              <div className="progress"><i style={{width:`${v}%`}}></i></div>
            </div>
          ))}
        </div>

        <div className="card" style={{marginTop:12}}>
          <h3>Pipeline</h3>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {(data.pipeline ?? data.Pipeline).map((p:string,i:number)=>(<div key={i} className="badge" style={{background:'rgba(255,255,255,0.03)'}}>{p}</div>))}
          </div>
        </div>
      </div>

      <div className="panel">
        <h3>Quick Links</h3>
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          <Link to="/sql-generator">SQL Generator</Link>
          <Link to="/dependencies">Dependency Analysis</Link>
          <Link to="/code-comparison">Code Comparison</Link>
          <Link to="/monitoring">Monitoring</Link>
        </div>
      </div>
    </div>
  </div>
}
