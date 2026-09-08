import { useEffect } from "react"

function Child() {
    useEffect(()=>{
    
        console.log("component mounted");
        
        // cleanup function
        return (()=>{

            console.log("component unmounted");
            } )


      },[])

    return(
        <h1>hello</h1>
    )

}
export default Child 