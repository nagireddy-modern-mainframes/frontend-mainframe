import React from 'react'

const sampleLeft = `0001   /* CUSTOMER PLI SAMPLE */\n0002   DECLARE 1 CUSTOMER RECORD;\n0003   PROCESS CUSTOMER;\n0004   MOVE CUST-ID TO CUST_KEY;`;
const sampleRight = `package com.example;\npublic class CustomerService {\n  public void process(Customer record) {\n    String custKey = record.getCustId();\n  }\n}`;

export default function CodeComparison(){
  const leftLines = sampleLeft.split('\n')
  const rightLines = sampleRight.split('\n')

  return <div>
    <h3>Code Comparison</h3>
    <div className="card" style={{overflowX:'auto'}}>
      <div style={{display:'flex',gap:8}}>
        <div style={{flex:1}}>
          <h4>PL/I Source</h4>
          <div className="code">
            {leftLines.map((l,i)=>(<div key={i} style={{display:'flex',gap:8}}><div style={{width:48,opacity:0.6}}>{i+1}</div><div>{l}</div></div>))}
          </div>
        </div>
        <div style={{flex:1}}>
          <h4>Java Target</h4>
          <div className="code">
            {rightLines.map((l,i)=>(<div key={i} style={{display:'flex',gap:8}}><div style={{width:48,opacity:0.6}}>{i+1}</div><div>{l}</div></div>))}
          </div>
        </div>
      </div>

      <div style={{marginTop:12}}>
        <h4>Mappings</h4>
        <table className="table">
          <thead><tr><th>PL/I Line</th><th>Java Line</th><th>Rule</th><th>Confidence</th><th>Review</th></tr></thead>
          <tbody>
            <tr><td>MOVE CUST-ID TO CUST_KEY;</td><td>String custKey = record.getCustId();</td><td>Field Copy</td><td>95%</td><td><span className="badge ok">OK</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
}
