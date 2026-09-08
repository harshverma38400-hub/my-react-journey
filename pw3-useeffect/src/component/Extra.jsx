import { useEffect, useState } from "react"


function Extra(){
 
  const [pic,setpic] =useState([])

  useEffect(()=>{
    async function photo(){
      try{  const url = await fetch("https://jsonplaceholder.typicode.com/photos")
        const json = await url.json()

        setpic(json)
        console.log(json);}
        catch{
            console.log("we fucked up");
            
        }

         
    }

photo()
  },[])

  return (
    <div>
      {pic.slice(0, 10).map((e) => (
        <div key={e.id}>
          <img src={e.Url} alt={e.title} />
          <p>{e.title}</p>
        </div>
      ))}
    </div>
  );
}


export default Extra