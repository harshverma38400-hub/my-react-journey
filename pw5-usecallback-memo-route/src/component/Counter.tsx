//usecallback

import { useCallback, useRef, useState } from "react"

type num ={
    count :number
}
function Counter() {
    const[count,setcount]=useState<num>(0)
    
    const handleclick =useCallback(()=>{
        console.log("buttt");
        
    },[])

    const ref = useRef(handleclick)
    console.log(ref.current === handleclick);
    
    
    return(
<div>
    <h1>{count}</h1>
    <button onClick={()=>{  setcount(count+1) }}>+</button>
    <button onClick={()=>{  setcount(count-1) }}>-</button>
</div>
    )
}
export default Counter