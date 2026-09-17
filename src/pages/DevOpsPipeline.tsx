import React from 'react'

export default function DevOpsPipeline(){
  const steps = ["GitHub","GitHub Actions","Build","Unit Test","Security Scan","Docker","Azure Deployment"]
  return <div>
    <h3>DevOps Pipeline</h3>
    <div className="card">
      <div style={{display:'flex',flexDirection:'column',gap:8}}>
        {steps.map((s,i)=>(<div key={i} style={{display:'flex',alignItems:'center',gap:8}}><div className="badge">{i+1}</div><div>{s}</div></div>))}
      </div>
    </div>
  </div>
}
