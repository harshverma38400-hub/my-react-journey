
import { useState } from 'react';
import './App.css'

function App() {

 const [title,settitle]= useState('')

  function submitform(p){

  p.preventDefault()
    console.log("submited ", title);

    settitle('')
    
    
  }
  

  return (
    <div>
    <form  onSubmit={(e)=>{submitform(e)}}>
    <input 
    type="text" 
    placeholder='yuhu'
value={title}
     
    onChange={(p)=> {
      settitle(p.target.value)
    } }

    />
   <button>submit</button>


    </form>
 

    </div>
  )
}

export default App
