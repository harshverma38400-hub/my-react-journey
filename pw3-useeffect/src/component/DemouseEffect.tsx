import { useEffect, useState } from "react";
import Login from "../../../formhandling/src/component/Login";

function DemouseEffect() {

    useEffect(()=>{

        console.log("yuhu");
        
    },[])
    
    const [count,setcount]=useState(0)
    return(
        <div>
            <h2>{count}</h2>
            <button onClick={()=>setcount(count+1)}> inc</button>
        </div>
    )
    
}

 export default DemouseEffect