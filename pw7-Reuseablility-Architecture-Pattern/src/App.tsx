
import { BrowserRouter, Link, Route, Router, Routes } from 'react-router-dom'
import './App.css'
import Home from './composition/Home'
import Userprofile from './composition/Userprofile'
import Users from './composition/Users'
import Withborder from './HOC/Withborder'

function App() {
 
  const Usedprofileborder= Withborder(Userprofile)  // cosnt k bad alway capital letter for compnent rendering

  return (
 
    <>

  <BrowserRouter>
  
<Link to="/">Home</Link>|
<Link to="/user">user prof</Link>|
<Link to="/Userprofile"  >users</Link>

  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route  path="user" element={<Usedprofileborder/>}/>
    <Route path="Userprofile" element={< Users/>}  />
  </Routes>
  
  </BrowserRouter>

   
  { /*<ErrorBoundary>
      
      <Payment/>
      </ErrorBoundary>*/}
    </>
  )
}

export default App
