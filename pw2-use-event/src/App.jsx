import { useState } from 'react'
import './App.css'
import FormComponent from './Form'
import Controlledform from './component/Controlledform'
import Controlledform2 from './component/Controlledform2'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    
   <Controlledform2/>
{/* 
    <h1> count:{count}</h1>

<button onClick={()=>//setCount(count +1)  setCount(count +1) // value mostly ya use hota hai
{
  

//functional update
  setCount(prev => prev+1)// function harr brr chla ga lakin vhi simple var (state usa bound krr deti hai agar dono same answer dege ) 
  setCount(prev => prev+1)  // prev jo h latest value leta hai 
}
}
  >inc</button>
<button onClick={()=>setCount(count -1)}> dec</button> */}
   </div>
    
  )
}

export default App
