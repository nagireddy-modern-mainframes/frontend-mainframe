import React, { useEffect, useState } from 'react'
import { getSqlGenerator, getDb2Table } from '../api'

export default function SqlGenerator(){
  const [schemas,setSchemas]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  const [schema,setSchema]=useState<string | null>(null)
  const [table,setTable]=useState<string | null>(null)
  const [columns,setColumns]=useState<any[]>([])
  const [sql,setSql]=useState('')

  useEffect(()=>{ getSqlGenerator().then(d=>setSchemas(d)).catch(()=>{}).finally(()=>setLoading(false)) },[])

  useEffect(()=>{
    if(schema && table){
      getDb2Table(schema,table).then(cols=>setColumns(cols)).catch(()=>setColumns([]))
    }
  },[schema,table])

  function gen(kind:string){
    if(!schema || !table) return setSql('// select schema and table')
    const cols = columns.map((c:any)=>c.name)
    const colList = cols.join(', ')
    let s=''
    switch(kind){
      case 'select': s=`SELECT ${colList} FROM ${schema}.${table};`; break
      case 'insert': s=`INSERT INTO ${schema}.${table} (${colList}) VALUES (${cols.map(c=>'?').join(', ')});`; break
      case 'update': s=`UPDATE ${schema}.${table} SET ${cols.map(c=>`${c} = ?`).join(', ')} WHERE <pk> = ?;`; break
      case 'delete': s=`DELETE FROM ${schema}.${table} WHERE <pk> = ?;`; break
      case 'create': s=`CREATE TABLE ${schema}.${table} (\n${columns.map((c:any)=>`  ${c.name} ${c.dataType}`).join(',\n')}\n);`; break
      case 'create-index': s=`CREATE INDEX idx_${table}_1 ON ${schema}.${table}(${columns.slice(0,1).map((c:any)=>c.name).join(',')});`; break
      case 'view': s=`CREATE VIEW v_${table} AS SELECT ${colList} FROM ${schema}.${table};`; break
      case 'join': s=`SELECT a.${columns[0]?.name}, b.${columns[1]?.name} FROM ${schema}.${table} a JOIN ${schema}.${table} b ON a.${columns[0]?.name} = b.${columns[0]?.name};`; break
    }
    setSql(s)
  }

  if(loading) return <div className="card">Loading schemas...</div>

  return <div>
    <h3>SQL Generator</h3>
    <div className="card">
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <select onChange={e=>{setSchema(e.target.value); setTable(null); setColumns([])}} value={schema ?? ''}>
          <option value="">Select schema</option>
          {schemas.map(s=>(<option key={s.schema} value={s.schema}>{s.schema}</option>))}
        </select>
        <select onChange={e=>setTable(e.target.value)} value={table ?? ''}>
          <option value="">Select table</option>
          {schemas.find(s=>s.schema===schema)?.tables?.map((t:string)=>(<option key={t} value={t}>{t}</option>))}
        </select>
        <button onClick={()=>gen('select')}>SELECT</button>
        <button onClick={()=>gen('insert')}>INSERT</button>
        <button onClick={()=>gen('update')}>UPDATE</button>
        <button onClick={()=>gen('delete')}>DELETE</button>
      </div>

      <div style={{display:'flex',gap:8}}>
        <div style={{flex:1}}>
          <h4>Columns</h4>
          <table className="table">
            <thead><tr><th>#</th><th>Name</th><th>Type</th></tr></thead>
            <tbody>
              {columns.map((c:any,i:number)=>(<tr key={i}><td>{i+1}</td><td>{c.name}</td><td>{c.dataType}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div style={{width:420}}>
          <h4>Generated SQL</h4>
          <div className="code">
            <pre style={{whiteSpace:'pre-wrap',margin:0}}>{sql}</pre>
          </div>
          <div style={{marginTop:8}}>
            <button onClick={()=>navigator.clipboard.writeText(sql)}>Copy</button>
            <button style={{marginLeft:8}} onClick={()=>gen('create')}>CREATE TABLE</button>
            <button style={{marginLeft:8}} onClick={()=>gen('create-index')}>CREATE INDEX</button>
            <button style={{marginLeft:8}} onClick={()=>gen('view')}>CREATE VIEW</button>
          </div>
        </div>
      </div>
    </div>
  </div>
}
