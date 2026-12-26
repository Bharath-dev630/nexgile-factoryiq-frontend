import {useCallback,useEffect,useState} from 'react'
import {api,errorText,MODULES} from './api'
export default function ModulePage({id}){
 const {name,statuses}=MODULES[id]
 const blank={module:id,title:'',status:statuses[0],owner:'',site:'',dueDate:'',details:''}
 const [form,setForm]=useState(blank),[editing,setEditing]=useState(null),[data,setData]=useState(null)
 const [q,setQ]=useState(''),[status,setStatus]=useState(''),[page,setPage]=useState(0)
 const [note,setNote]=useState(null),[busy,setBusy]=useState(false)
 const fail=e=>setNote({bad:true,text:errorText(e)})
 const load=useCallback(()=>api.get('/items',{params:{module:id,q,status,page}}).then(r=>{
  if(page>0&&!r.data.content.length) setPage(page-1); else setData(r.data)}).catch(fail),[id,q,status,page])
 useEffect(()=>{load()},[load])
 const reset=()=>{setEditing(null);setForm(blank)}
 const save=async e=>{e.preventDefault()
  if(!form.title.trim()) return setNote({bad:true,text:'Enter a title.'})
  setBusy(true)
  try{ await (editing?api.put('/items/'+editing,form):api.post('/items',form))
   setNote({text:editing?'Changes saved':'Record added'});reset();await load() }catch(x){fail(x)}
  setBusy(false)}
 const remove=async i=>{ if(!confirm('Delete "'+i.title+'"?')) return
  try{await api.delete('/items/'+i.id);if(editing===i.id)reset();setNote({text:'Record deleted'});await load()}catch(x){fail(x)}}
 const field=(k,label,type='text')=><label>{label}<input type={type} value={form[k]||''} maxLength={k==='details'?2000:150} onChange={e=>setForm({...form,[k]:e.target.value})}/></label>
 const options=statuses.map(s=><option key={s}>{s}</option>)
 return <><h1>{name}</h1>
  {note&&<p role="status" className={note.bad?'error':'ok'}>{note.text}</p>}
  <form onSubmit={save}>{field('title','Title')}
   <label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{options}</select></label>
   {field('owner','Owner')}{field('site','Site')}{field('dueDate','Due date','date')}{field('details','Details')}
   <button disabled={busy}>{busy?'Saving…':editing?'Save changes':'Add record'}</button>
   {editing&&<button type="button" onClick={reset}>Cancel</button>}</form>
  <div className="filters"><input aria-label="Search by title" placeholder="Search by title" value={q} onChange={e=>{setQ(e.target.value);setPage(0)}}/>
   <select aria-label="Filter by status" value={status} onChange={e=>{setStatus(e.target.value);setPage(0)}}><option value="">All statuses</option>{options}</select></div>
  {!data?<p>Loading…</p>:<><div className="scroll"><table><thead><tr>{['Title','Status','Owner','Site','Due date','Details','Actions'].map(h=><th key={h}>{h}</th>)}</tr></thead>
   <tbody>{data.content.map(i=><tr key={i.id}><td>{i.title}</td><td>{i.status}</td><td>{i.owner}</td><td>{i.site}</td><td>{i.dueDate}</td><td>{i.details}</td>
    <td><button onClick={()=>{setEditing(i.id);setForm({...blank,...i})}}>Edit</button> <button onClick={()=>remove(i)}>Delete</button></td></tr>)}</tbody></table></div>
   {!data.content.length&&<p>No records match.</p>}
   <button disabled={page===0} onClick={()=>setPage(page-1)}>Previous</button> Page {page+1} of {Math.max(data.totalPages,1)} <button disabled={page+1>=data.totalPages} onClick={()=>setPage(page+1)}>Next</button></>}
 </>
}
