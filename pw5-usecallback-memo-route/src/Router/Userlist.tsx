import { useEffect, useState } from "react"
import { Link } from "react-router-dom";
import type { Users } from "../Types/Users";


 function Userlist() {
    const [userss,setusers]= useState<Users[]>([])  // use use state inside the useeffect
    useEffect(()=>{
        async function fetchdata() {
    
            const url = await fetch("https://jsonplaceholder.typicode.com/users")

            const json = await url.json();
            setusers(json)    
        }

        fetchdata()
    },[])
      
    return (
        <div>
              <h1>USER LIST</h1>

        {
            userss.map((use)=>(
          <div>
          
        <h2 key={use.id}>{use.name} <Link to={`/users/${use.id}`}> 👁 </Link> </h2>
                
        </div>
            ))
        }
        </div>
   


  )
}

export default Userlist