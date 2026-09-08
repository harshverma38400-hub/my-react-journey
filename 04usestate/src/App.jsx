import { useState } from 'react'
import './App.css'

function App() {
 
  const [d,set] =useState({name:"harsh" ,age:69}) //["tota1","tota2"]

  function data (){
   
    const newData ={...d}
    newData.name="himu"
    newData.age="34"
    set(newData)

    

    // const dada =[...d]
    // dada.push(69)                // push is use to add anything in arr
    //   set(dada)

  }
 

  return ( 
    <div> 
      <h1>{d.name} ,{d.age}</h1>

      <button onClick={data}> lol</button>

       {/* {
        d.map((p)=> <li>{p}</li>)
        
      }

       <button onClick ={()=> set([...d,"hello"])}> click</button>

     /* <h1>{data}</h1> 
<button onClick={(()=>setdata(data+1))}>inc</button>
<button onClick={(()=>setdata(data-1))}>dec</button>
<button onClick={(()=>setdata(data+5))}>double</button>  */}

       </div>

    


  )
}
export default App