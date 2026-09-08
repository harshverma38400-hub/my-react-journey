import { useState } from "react"

function FormComponent (){

    const [data,setvalue]=useState()

    function submittheform(p)
    {
        p.preventDefault()   // its form for disable the default behavear or submit hona prr show kra ga bina refresh hua

            console.log( {data});
    }

   

    const handelkeydown =(pop)=>{
        console.log(pop);
        

        console.log("release",pop.key);
        
    }
    const handelkeyup=(po)=>{
        console.log("done",po.key);   // key part hai po k jo data ko dene k kam karta hai 
    }

return(

    <div>
        <form  onSubmit={submittheform}>
         
         <input type="text" placeholder="yuhu" 

         value={data}
         
         onChange={(e)=>  {
                setvalue(e.target.value) }
         }
         onKeyUp={handelkeyup}
         onKeyDown={handelkeydown}
         

         />
 <button>submit</button>

        </form>

    </div>
)


}

export default FormComponent