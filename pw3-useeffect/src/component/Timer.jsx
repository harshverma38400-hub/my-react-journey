import { useEffect, useState } from "react"

function Timer() {
const [count,setcount]=useState(10)



useEffect(()=>{
    if(count==0){
        alert("count down is over");
        
        return;
    }
     
    const timer = setInterval(() => {
        setcount(count-1)
    }, 1000)
 
    return ()=>{

        clearInterval(timer)
    }
   
    

},[count])


    return(

        <div> <h1>{count}here we go again</h1></div>

    )
    
}

export default Timer