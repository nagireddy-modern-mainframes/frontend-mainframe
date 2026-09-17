import React from 'react'

export default function AzureArchitecture(){
  return <div>
    <h3>Azure Architecture</h3>
    <div className="card">
      <div style={{display:'flex',flexDirection:'column',gap:8}}>
        <div>IBM z/OS</div>
        <div>PL/I / JCL / DB2 / VSAM / IMS / MQ</div>
        <div style={{fontWeight:700,color:'#fff'}}>Migration Workbench</div>
        <div>Java / Spring Boot</div>
        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
          <div className="badge">Azure SQL</div>
          <div className="badge">Azure Service Bus</div>
          <div className="badge">Azure Data Factory</div>
          <div className="badge">Azure Functions</div>
          <div className="badge">AKS / App Service</div>
        </div>
        <div>Azure Monitor • Application Insights • Log Analytics</div>
      </div>
    </div>
  </div>
}
