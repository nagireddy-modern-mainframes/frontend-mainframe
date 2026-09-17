import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000' });

export const getDashboard = ()=> api.get('/api/dashboard').then(r=>r.data);
export const getProjects = ()=> api.get('/api/projects').then(r=>r.data);
export const postProject = (p:any)=> api.post('/api/projects',p).then(r=>r.data);
export const getSourceInventory = ()=> api.get('/api/source-inventory').then(r=>r.data);
export const getPli = ()=> api.get('/api/pli').then(r=>r.data);
export const getCopybooks = ()=> api.get('/api/copybooks').then(r=>r.data);
export const getJcl = ()=> api.get('/api/jcl').then(r=>r.data);
export const getVsam = ()=> api.get('/api/vsam').then(r=>r.data);
export const getDb2 = ()=> api.get('/api/db2').then(r=>r.data);
export const getDb2Table = (schema:string,table:string)=> api.get(`/api/sql-generator/table/${encodeURIComponent(schema)}/${encodeURIComponent(table)}`).then(r=>r.data);
export const getIms = ()=> api.get('/api/ims').then(r=>r.data);
export const getMq = ()=> api.get('/api/mq').then(r=>r.data);
export const getDeps = ()=> api.get('/api/dependencies').then(r=>r.data);
export const getMappings = ()=> api.get('/api/data-mappings').then(r=>r.data);
export const getSqlGenerator = ()=> api.get('/api/sql-generator').then(r=>r.data);
export const getTesting = ()=> api.get('/api/testing').then(r=>r.data);
export const getReconciliation = ()=> api.get('/api/reconciliation').then(r=>r.data);
export const getAzure = ()=> api.get('/api/azure').then(r=>r.data);
export const getDevOps = ()=> api.get('/api/devops').then(r=>r.data);
export const getMonitoring = ()=> api.get('/api/monitoring').then(r=>r.data);
export const getReports = ()=> api.get('/api/reports').then(r=>r.data);

export default api;
