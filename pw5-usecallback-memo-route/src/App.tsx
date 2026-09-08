
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Router/Home'
import About from './Router/About'
import Counter from './component/Counter'
import Userlist from './Router/Userlist'
import Detail from './Router/Detail'

function App() {


  return (
 //helping u to create a proper path for BrowserRouter its is library
  <BrowserRouter> 
  <header>
  
   <Link to="/">Home</Link> | 
   <Link to="/about">About</Link> |
   <Link to="/counter">Counter</Link>|
   <Link to ="/users">User</Link>
   </header>



  <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/about' element={<About/>} />
    <Route path='/counter' element={<Counter/>} />
    <Route path='/users' element={<Userlist/>}/>
    <Route path='/users/:id' element={<Detail/>}/>

  </Routes>
  </BrowserRouter>
   
  )
}

export default App
