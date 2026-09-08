import { useState } from "react";

interface dataform {
    name : string ;
    email :string;
    password :string;
}
function Controlledform2(){
   

  const [name ,setinfo] = useState<dataform>({
 name :"",
 email :"",
 password :""

  })

    function handlechange(e){

        const {name ,value } = e.target  ;
        setinfo({...name,[e.target.name]:e.target.value})
        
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

export default Controlledform2;