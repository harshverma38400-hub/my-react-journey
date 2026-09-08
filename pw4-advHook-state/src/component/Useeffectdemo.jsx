import { useEffect, useState } from "react";

function Useeffectdemo() {
    const [input,setinput]=useState()
    const [count,setcount]=useState(0)
    
  useEffect(()=>{
  console.log("lolu gang");
  
  },[count])
    useEffect(()=>{
      console.log("we did it",input);
      
    },[input])
    return (
     <div>
        
          <input type="text" onChange={(e)=>setinput(e.target.value)}/>
          <h1>{count}</h1>
          <button onClick={()=>setcount(count+1)}>count</button>
        
     </div>
    )
  
}
export default Useeffectdemo