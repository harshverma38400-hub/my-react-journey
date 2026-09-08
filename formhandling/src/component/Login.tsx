import { ChangeEvent, useState } from "react"

function Login() {
      

    const [name,setname] =useState("")
    const [password,setpassword]  = useState("")

    function handler(e:ChangeEvent <HTMLInputElement>){
e.preventDefault()

if(name == "sigma" && password =="lolugang")
{
    alert("fuck u done it man")
}
else{
    alert("nood man" )
}

    }
    return (

        <form onSubmit={handler}>
           <input type="text" 
           
           placeholder="yulu"
           value={name}
        onChange={(e)=> setname(e.target.value)}
           
           />
           <br />
            <input type="text" 
           
           placeholder="yulu"
           value={password}
        onChange={(e)=> setpassword(e.target.value)}
           
           />
           
<button type="submit" >submit</button>

        </form>

    )
    
}

export default Login