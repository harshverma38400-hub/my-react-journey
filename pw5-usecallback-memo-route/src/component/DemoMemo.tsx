import { useMemo, useState } from "react"


 function DemoMemo() {
 const[count,setcount]=useState(0)
const[name,setname] = useState("")



 const cube = useMemo(()=>{
    console.log("yuhu");
    return count*count*count    // Kisi expensive calculation ka result yaad rakhna, taaki React har render par dobara calculation na kare.      
 },[])
 

    return (
    <div>
        <h1> {count},{cube}</h1>
        <button onClick={()=>setcount(count+1)}>+</button>
    
        <input type="text" value={name} onChange={(e)=>setname(e.target.value)}/>
     
       

        
    </div>
    
  )
}//cd pw5-usecallback-memo-route

export default  DemoMemo

// use to remember the value