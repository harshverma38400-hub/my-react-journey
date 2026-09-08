import { useEffect, useState } from "react"
import Card from "./Card";


type usertype ={

    id: number;
    title: string;
    body:string;
}

export default function Users() {

    const [data,setdata]=useState <usertype[]>([])  // always api sa data usestate sa lete time [] its imp to use

    useEffect(()=>{
    
       const datacollecctor =async()=>{

        const url = await fetch("https://jsonplaceholder.typicode.com/posts")
        const Json = await url.json()
        setdata(Json)

       }

       datacollecctor()

    },[])
  return (
    <div>
        <h1>Users</h1>

        <hr />
    {
        data.map((user)=>(

           <Card  title={user.title} key={user.title}>
                  
                  <p> {user.userId},{user.body}</p>   {/* user id sa pta krr sakta hai ki ya kisna post kri hai multiple log use krr sakata hai na */}
                
           </Card>

        ))
    }
     


    </div>
  )
}
