import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {api,errorText} from './api'

export default function Login({onLogin}){
  const [username,setUsername]=useState(''),[password,setPassword]=useState('')
  const [error,setError]=useState(''),[busy,setBusy]=useState(false)
  const navigate=useNavigate()

  const submit=async e=>{
    e.preventDefault()
    if(!username.trim()||!password) return setError('Enter your username and password.')
    setBusy(true); setError('')
    try{
      const r=await api.post('/auth/login',{username:username.trim(),password})
      navigate('/',{replace:true})
      onLogin(r.data.username)
    }catch(x){ setError(errorText(x)); setBusy(false) }
  }

  return <div className="login"><form onSubmit={submit}>
    <h1>FactoryIQ</h1><p>Sign in to the manufacturing portal</p>
    {error&&<p className="error" role="alert">{error}</p>}
    <label>Username<input autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)}/></label>
    <label>Password<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label>
    <button disabled={busy}>{busy?'Signing in…':'Sign in'}</button>
  </form></div>
}