import React from 'react'
import { Link, Routes, Route, useLocation } from 'react-router-dom'
import Dashboard from './Dashboard'
import Projects from './Projects'
import SourceInventory from './SourceInventory'
import PliMigration from './PliMigration'
import Copybooks from './Copybooks'
import JclMigration from './JclMigration'
import VsamMigration from './VsamMigration'
import Db2Migration from './Db2Migration'
import ImsMigration from './ImsMigration'
import MqMigration from './MqMigration'
import DependencyAnalysis from './DependencyAnalysis'
import DataMapping from './DataMapping'
import SqlGenerator from './SqlGenerator'
import CodeComparison from './CodeComparison'
import Testing from './Testing'
import DataReconciliation from './DataReconciliation'
import AzureArchitecture from './AzureArchitecture'
import DevOpsPipeline from './DevOpsPipeline'
import Monitoring from './Monitoring'
import Reports from './Reports'
import Settings from './Settings'

const nav = [
  {to:'/',label:'Dashboard'},
  {to:'/projects',label:'Projects'},
  {to:'/source-inventory',label:'Source Inventory'},
  {to:'/pli',label:'PL/I Migration'},
  {to:'/copybooks',label:'Copybooks'},
  {to:'/jcl',label:'JCL Migration'},
  {to:'/vsam',label:'VSAM Migration'},
  {to:'/db2',label:'DB2 Migration'},
  {to:'/ims',label:'IMS Migration'},
  {to:'/mq',label:'MQ Migration'},
  {to:'/dependencies',label:'Dependency Analysis'},
  {to:'/data-mapping',label:'Data Mapping'},
  {to:'/sql-generator',label:'SQL Generator'},
  {to:'/code-comparison',label:'Code Comparison'},
  {to:'/testing',label:'Testing'},
  {to:'/reconciliation',label:'Data Reconciliation'},
  {to:'/azure',label:'Azure Architecture'},
  {to:'/devops',label:'DevOps Pipeline'},
  {to:'/monitoring',label:'Monitoring'},
  {to:'/reports',label:'Reports'},
  {to:'/settings',label:'Settings'}
]

function Sidebar(){
  const loc = useLocation();
  return <div className="sidebar">
    <div className="brand">Mainframe Modern Migration</div>
    <div className="nav">
      {nav.map(n=> <Link key={n.to} to={n.to} className={loc.pathname===n.to? 'active':''}>{n.label}</Link>)}
    </div>
    <div className="footer">Demo workbench • BANKING-CUSTOMER-MIGRATION</div>
  </div>
}

export default function App(){
  return <div className="app">
    <Sidebar />
    <div className="main">
      <div className="header">
        <h2>Migration Workbench</h2>
        <div>http://localhost:5173</div>
      </div>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/projects" element={<Projects/>} />
        <Route path="/source-inventory" element={<SourceInventory/>} />
        <Route path="/pli" element={<PliMigration/>} />
        <Route path="/copybooks" element={<Copybooks/>} />
        <Route path="/jcl" element={<JclMigration/>} />
        <Route path="/vsam" element={<VsamMigration/>} />
        <Route path="/db2" element={<Db2Migration/>} />
        <Route path="/ims" element={<ImsMigration/>} />
        <Route path="/mq" element={<MqMigration/>} />
        <Route path="/dependencies" element={<DependencyAnalysis/>} />
        <Route path="/data-mapping" element={<DataMapping/>} />
        <Route path="/sql-generator" element={<SqlGenerator/>} />
        <Route path="/code-comparison" element={<CodeComparison/>} />
        <Route path="/testing" element={<Testing/>} />
        <Route path="/reconciliation" element={<DataReconciliation/>} />
        <Route path="/azure" element={<AzureArchitecture/>} />
        <Route path="/devops" element={<DevOpsPipeline/>} />
        <Route path="/monitoring" element={<Monitoring/>} />
        <Route path="/reports" element={<Reports/>} />
        <Route path="/settings" element={<Settings/>} />
      </Routes>
    </div>
  </div>
}
