import { ChangeEvent, useState } from "react"

function Controlledform(){

    const [name,setname] = useState()
    const [email,setemail] = useState()
    const [password,setpassword] = useState()

    function handlechange(e){

        const {name ,value } = e.target  ;
        

        if(name ==="name"){
            setname(value)  
        }
        else if(name ==="email"){
            setemail(value)
        }
        else if(name ==="password"){
            setpassword(value)
        }
        
        console.log(name ,value);

    } 
function done(e){
 e.preventDefault()
 console.log(name ,email ,password);
 
}
    return(
       <form  onSubmit={done}>
        <div>
            <label htmlFor="">name</label>
          <input
          name="name"
          type="text"
        
         placeholder="yyulu"
         value={name}
        onChange={handlechange}
         />

        </div>
        <div>
            <label htmlFor="">email</label>
          <input 
          name="email"
       type="text"
        
         placeholder="yyulu"
         value={email}
       onChange={handlechange}
         />

        </div>
        <div>
            <label htmlFor="">pass</label>
          <input 
          name="password"
       
         type="text"
         placeholder="yyulu"
         value={password}
         onChange={handlechange} />

        </div>
        <button type="submit">submit</button>
    
       </form>
    )
}

export default Controlledform