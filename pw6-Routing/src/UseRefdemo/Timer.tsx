import { useRef } from "react"

// sirf ya backend m chlat hai prr ui ma nhi krr sakta hai

function Timer() {

const time = useRef<number|null>(null)

const start=()=>{

    time.current= setInterval(()=>{
        console.log("yoyo");

        
    },1000)
}

const stope=()=>{
    if(time.current){
        clearInterval(time.current)
    }
}


  return (
   <div>
    
    <button onClick={start}>start</button>
    <button onClick={stope}>stop</button>
    </div>
  )
}

export default Timer