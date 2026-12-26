import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {api,errorText,MODULES} from './api'
export default function Dashboard(){
 const [rows,setRows]=useState(null),[error,setError]=useState('')
 useEffect(()=>{api.get('/items/summary').then(r=>setRows(r.data)).catch(e=>setError(errorText(e)))},[])
 if(error) return <p className="error">{error}</p>
 if(!rows) return <p>Loading…</p>
 return <><h1>Dashboard</h1><div className="grid">{Object.entries(MODULES).map(([k,m])=>{
  const mine=rows.filter(r=>r.module===k)
  return <Link className="card" key={k} to={'/'+k}><h2>{m.name}</h2><strong>{mine.reduce((a,r)=>a+r.count,0)}</strong>
   {mine.map(r=><div key={r.status}>{r.status}: {r.count}</div>)}</Link>})}</div></>
}
