// Counter3    , main - HOOKS
 

 import { useState } from 'react';
    

// function Counter(){

//       let [x,setX]= useState(0)
//       let [y,setY]= useState(0)
//     return(
// <div>
// Count: {x}  is {(x % 2 == 0)? 'Even' : 'Odd' }
// <button onClick={() => setX(x+1)}>inc</button>
// <button  onClick={() => setX(x-1)}>dec</button>
// <br />

// Count: {y}

// <button onClick={() => setY(y+1)}>inc</button>
// <button  onClick={() => setY(y-1)}>dec</button>


// </div>
//     );
// }

// export default Counter;

// conditional rendring means condition 
 
function Counter ()
{

   //let [exit,setValue] =useState(false)           
   let [data ,setvalue] =useState(['topa1','topa2'])

    return (

        // <>
        // {
        //     (exit)?  <input/> : <p>hoho</p>                              // jabi muja condition likhni ho to {()} k ander
        // }
        // <br />

        // <button onClick={()=>setValue(!exit)}>click</button>
        // </>
        
        <ul> 
            {
                data.map((p)=> <li> {p}</li>)
            }
          
        <button onClick={()=>setvalue([...data,"hello merebacha"])}>popu</button>   
</ul>
        
  
    );
}

export default Counter