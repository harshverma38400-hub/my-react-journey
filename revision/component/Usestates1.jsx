import { useState } from "react"

export default function Usestates1(){

    const [data,setdata]=useState(["top1","top2"])

   function d(){

    const newdata ={...data}
     newdata.name="hee"
     newdata.age=45

     setdata(newdata)
   }
     
    return(
        <div>
            <h1>{data.name},{data.age}</h1>

        

        {/* {
            data.map((p)=> <li>{p}</li>)
        } */}
      
           <button onClick={d}>click</button>

            <button onClick={()=>setdata({...data,name:"rahul",age:66})}>click</button>
        </div>
    )
}