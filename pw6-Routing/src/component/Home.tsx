import { useState } from "react"
import useCounter from "../Coustam-Hook/useCounter"
import Potal from "../createPortal/Potal"


 function Home() {

  const {count,increment,decrement}=useCounter()
  
  const handle =()=>{
    //if(count == 0){ return }  decrement() }

    const [data,setdata]=useState(false)


  return (
    <div>

    <h1>our score {count}</h1>
    
    <button onClick={increment} >+</button>
    <button onClick={handle}>-</button>


    <button onClick={()=>setdata(true)}>login </button>
    {data && <Potal onClose={()=>setdata(false)}/>}


   
    </div>
  )
}
export default Home