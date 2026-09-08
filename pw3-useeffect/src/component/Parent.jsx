import { useState } from "react"
import Child from "./Child"
function Parent() {
const [value,setvalue]=useState(true)
    return(
        <div>
           
            <button onClick={()=>setvalue(!value)}>tap</button>
            {value && <Child/>}
            {/* conditional rendring */}

        </div>
    )
    
}

export default Parent