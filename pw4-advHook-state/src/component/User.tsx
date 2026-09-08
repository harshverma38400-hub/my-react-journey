import { useEffect, useState } from "react"
type user ={
    id:number;
    name:string;
    email: string;
}


function User(){
    
    const [user,setuser]=useState<user[]>([]) // for user data
    const [loading,setloading]=useState(true)  
    const [error,seterror]=useState<string |null>(null) 

    useEffect(() => {
        async function userdata() {
            setloading(true) // ya dikha rha ki data load ho rha hai
            seterror(null)
          try {
            const rep = await fetch("https://jsonplaceholder.typicode.com/users/lii");
            if(!rep.ok){
                throw new Error("something went wrong ")
            }
            const info = await rep.json();
        //    console.log(info);
            
            setuser(info);
          } catch (error) {  // kyu ki isa type script unknow leta hai to try vala likha hi padta hai
           if(error instanceof Error){
            seterror(error.message); // ya mene error ko de hai value 
           }
           else{
            seterror("we stuck")
           }
          }
          finally{
            setloading(false) // "loading khatam ho gayi"
          }
        }
    
        userdata();
      }, []);
    
if(loading){
    return <h1>loading...........</h1>
}
if(error){
    return <h1 style={{color:"red"}}>{error}</h1>
}
    return(
     <div>
      {user.map((u) => (
        <div key={u.id}>
          <h2>{u.name}</h2>
          <h2>{u.email}</h2>
        </div>
      ))}
    </div>
  );
    

    
}
export default User