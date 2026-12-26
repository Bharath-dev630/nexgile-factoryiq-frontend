import {useState} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,NavLink,Routes,Route} from 'react-router-dom'
import {MODULES} from './api'
import Dashboard from './Dashboard'
import ModulePage from './ModulePage'
import Login from './Login'
import './styles.css'

function App(){
  const [user,setUser]=useState(()=>sessionStorage.getItem('user'))
  const login=name=>{sessionStorage.setItem('user',name);setUser(name)}
  const logout=()=>{sessionStorage.removeItem('user');setUser(null)}
  // if(!user) return <Login onLogin={login}/>

  return <>
    {/* <header>FactoryIQ manufacturing portal<button onClick={logout}>Log out</button></header> */}
    <div className="shell">
      <nav><NavLink to="/" end>Dashboard</NavLink>
        {Object.entries(MODULES).map(([k,m])=><NavLink key={k} to={'/'+k}>{m.name}</NavLink>)}</nav>
      <main><Routes>
        <Route path="/" element={<Dashboard/>}/>
        {Object.keys(MODULES).map(k=><Route key={k} path={'/'+k} element={<ModulePage key={k} id={k}/>}/>)}
        <Route path="*" element={<p>Page not found.</p>}/>
      </Routes></main>
    </div>
    <footer>Developed by Nalamasa Bharath | © {new Date().getFullYear()} FactoryIQ Manufacturing Portal</footer>
  </>
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)