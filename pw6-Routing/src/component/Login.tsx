import { useState } from "react"
import { Form, useNavigate } from "react-router-dom"

 function Login() {

    const Navigate =useNavigate();

    const[name,setname]=useState("")
    const[password,setpassword]=useState()

    const handlesubmit=(p:SubmitEvent<HTMLFormElement>)=>{
        p.preventDefault()
        if(name==="a" && password==="1")
        {
          localStorage.setItem("isloggedin","true")
          Navigate("/dashboard")
        }
          

        else{
            alert("we fucked up bro  try again")
        }


    }
  return (
    <form onSubmit={handlesubmit}>
        <input type="text"  placeholder="enter ur name" onChange={(e)=>setname(e.target.value)} />
          <br/>
          <input type="password"  placeholder="enter ur password" onChange={(e)=>setpassword(e.target.value)} />
          <br />
          <button >Submit</button>



    </form>
  )
}
export default Login