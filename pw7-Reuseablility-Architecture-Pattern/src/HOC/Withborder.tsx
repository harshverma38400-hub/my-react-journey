

import React from 'react'

// extends object is liya hai kyu ki ham css bhi bhj rah hai pura is liya hama usa obj retun kiya ya bhi genrick k part h

export default function Withborder <p extends object>(Component: React.ComponentType<p>) {
  return function Enhnance(props:p) 
  {

   return (

    <div   style={{border: "10px solid black" , padding:"20px"}}>
        <Component  {...props}/>
    </div>
   )


  }
    
    
  
}
