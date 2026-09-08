
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Dashboard from './component/Dashboard'
import Profile from './component/Profile'
import Setting from './component/Setting'
import Home from './component/Home'
import Login from './component/Login'
import ProtectedRoute from './protectRoute/ProtectedRoute'
import Refdemo from './UseRefdemo/Refdemo'
import Timer from './UseRefdemo/Timer'

function App() {
 
  return (
  <div>
    <BrowserRouter>
    <Link to="/">Home</Link>|

   {/*<Link to ='/dashboard'>dashboard</Link> */}|
   <Link to="/login">Login</Link>|
   <Link to ="/search" >search</Link>|
   <Link to="/timer">time</Link>

    <Routes>
    <Route path='/login' element={<Login/>} />
    
       <Route path='/' element={<Home/>} />
       <Route path="/search" element={<Refdemo/>} />
       <Route path='/timer' element={<Timer/>}/>
       <Route element={<ProtectedRoute/>}>
     
       <Route path='/dashboard' element={<Dashboard/>} >
        <Route path='profile' element={<Profile/>}/>
        <Route path='setting' element={<Setting/>}/>
      </Route>
      </Route>
    </Routes>
    </BrowserRouter>
  </div>
  )
}

export default App
