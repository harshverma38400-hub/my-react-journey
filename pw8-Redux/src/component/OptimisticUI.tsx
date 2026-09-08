import { useState } from "react"


export default function OptimisticUI() {

    const [like,setlike] =useState(false)
    const [loading,setloading] =useState()

    const handlecheck = async()=>{
         
        const prevData =like;
        // ya like k inital vo bhi hoga us time prr save krr leg chaha bad m change ho jaya like lakin ya same rhaya ga

        setlike(!like)
        setloading(true)

        try{

            await new Promise((resolve,reject)=>{

                setTimeout(() => {
                     resolve(true)
                }, 1500);
            })
            console.log("Api sucessfull");
            
        }

        catch{

            setlike(prevData)
            console.log("rejected");
            
        }
        finally{

            setloading(false)
        }


    }

  return (
    <div>
        
        <button onClick={handlecheck}>

            {like ?"❤️":"♡"}
        </button>

        <p>{loading?"saving in server" :"click for like or dislike"}</p>


    </div>
  )
}
